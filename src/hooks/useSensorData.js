import { useState, useEffect, useRef } from 'react';
import { MACHINES, getStatusFromHealth } from '../data/machines';

function noise(base, pct) {
  return +(base * (1 + (Math.random() - 0.5) * pct * 2)).toFixed(2);
}

function buildInitialState(machines) {
  return machines.map((m) => ({
    ...m,
    vibration: noise(m.nominalVibration, 0.05),
    temperature: noise(m.nominalTemp, 0.03),
    rpm: noise(m.nominalRpm, 0.02),
    status: getStatusFromHealth(m.healthScore),
    history: Array.from({ length: 20 }, (_, i) => ({
      t: i,
      vibration: noise(m.nominalVibration, 0.04),
      temperature: noise(m.nominalTemp, 0.03),
    })),
  }));
}

const INITIAL_ALERTS = [
  {
    id: 1,
    severity: 'info',
    machine: 'Centrifugal Pump #1',
    message: 'Scheduled maintenance completed. Health score restored to 94.',
    time: Date.now() - 1800000,
  },
  {
    id: 2,
    severity: 'info',
    machine: 'Air Compressor #2',
    message: 'Sensor calibration verified. All readings within normal range.',
    time: Date.now() - 900000,
  },
];

let alertId = 10;

export function useSensorData() {
  const [assets, setAssets] = useState(() => buildInitialState(MACHINES));
  const [alerts, setAlerts] = useState(INITIAL_ALERTS);
  const tickRef = useRef(0);
  const warnFiredRef = useRef(false);
  const criticalFiredRef = useRef(false);

  useEffect(() => {
    const interval = setInterval(() => {
      tickRef.current += 1;

      setAssets((prev) =>
        prev.map((asset) => {
          let newHealth = asset.healthScore;
          let newNominalVibration = asset.nominalVibration;

          if (asset.degrading) {
            // Degrade every 5 ticks (~15 seconds at 3s interval)
            if (tickRef.current % 5 === 0 && newHealth > 38) {
              newHealth = Math.max(38, newHealth - (Math.random() * 1.5 + 0.5));
            }
            // Vibration increases as health decreases (bearing wear)
            const degradeFactor = (72 - newHealth) / 72;
            newNominalVibration = asset.nominalVibration * (1 + degradeFactor * 3.5);
          }

          const newVibration = noise(newNominalVibration, 0.06);
          const newTemp = noise(asset.nominalTemp * (asset.degrading ? 1 + (72 - newHealth) / 200 : 1), 0.03);
          const newRpm = noise(asset.nominalRpm, 0.015);
          const newStatus = getStatusFromHealth(newHealth);

          const newHistory = [
            ...asset.history.slice(1),
            { t: asset.history[asset.history.length - 1].t + 1, vibration: newVibration, temperature: newTemp },
          ];

          return {
            ...asset,
            healthScore: +newHealth.toFixed(1),
            vibration: newVibration,
            temperature: newTemp,
            rpm: newRpm,
            status: newStatus,
            history: newHistory,
          };
        })
      );

      // Fire alerts as motor degrades
      setAssets((current) => {
        const motor = current.find((a) => a.degrading);
        if (motor) {
          if (motor.healthScore <= 60 && !warnFiredRef.current) {
            warnFiredRef.current = true;
            setAlerts((prev) => [
              {
                id: alertId++,
                severity: 'warning',
                machine: motor.name,
                message: `Health score declining to ${motor.healthScore.toFixed(0)}. Trend analysis suggests bearing wear. Schedule inspection within 7 days.`,
                time: Date.now(),
              },
              ...prev,
            ]);
          }
          if (motor.healthScore <= 45 && !criticalFiredRef.current) {
            criticalFiredRef.current = true;
            setAlerts((prev) => [
              {
                id: alertId++,
                severity: 'critical',
                machine: motor.name,
                message: `Vibration exceeds safe threshold (${motor.vibration.toFixed(1)} mm/s). Bearing failure risk detected. Immediate inspection required.`,
                time: Date.now(),
              },
              ...prev,
            ]);
          }
        }
        return current;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const overallHealth = +(assets.reduce((sum, a) => sum + a.healthScore, 0) / assets.length).toFixed(0);
  const counts = {
    healthy: assets.filter((a) => a.status === 'HEALTHY').length,
    warning: assets.filter((a) => a.status === 'WARNING').length,
    degraded: assets.filter((a) => a.status === 'DEGRADED').length,
    critical: assets.filter((a) => a.status === 'CRITICAL').length,
  };

  return { assets, alerts, overallHealth, counts };
}
