import { useState, useEffect } from 'react';
import { useSensorData } from './hooks/useSensorData';
import AssetCard from './components/AssetCard';
import AlertFeed from './components/AlertFeed';
import VibrationChart from './components/VibrationChart';
import SummaryCards from './components/SummaryCards';
import { getStatusColor } from './data/machines';

function LiveClock() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return (
    <span style={{ fontFamily: 'monospace', fontSize: '13px', color: '#6b7280' }}>
      {time.toLocaleTimeString()}
    </span>
  );
}

export default function App() {
  const { assets, alerts, overallHealth, counts } = useSensorData();
  const degradingAsset = assets.find((a) => a.degrading);

  return (
    <div style={styles.page}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerInner}>
          <div style={styles.logoGroup}>
            <span style={styles.logoText}>AssetSense</span>
            <span style={styles.logoSub}>Condition Monitor</span>
          </div>
          <div style={styles.facility}>
            <span style={styles.facilityName}>Bosch Manufacturing — São Paulo Plant</span>
            <LiveClock />
          </div>
          <div style={styles.statusGroup}>
            <div style={{
              ...styles.overallScore,
              color: getStatusColor(overallHealth),
              borderColor: getStatusColor(overallHealth) + '44',
              background: getStatusColor(overallHealth) + '11',
            }}>
              <span style={styles.scoreNum}>{overallHealth}</span>
              <span style={styles.scoreLabel}>Facility Health</span>
            </div>
            <span style={styles.liveTag}>● Live · 5 sensors</span>
          </div>
        </div>
      </header>

      <main style={styles.main}>
        <SummaryCards counts={counts} overallHealth={overallHealth} alertsToday={alerts.filter(a => a.severity !== 'info').length} />

        {/* Asset grid */}
        <div style={styles.assetGrid}>
          {assets.map((asset) => (
            <AssetCard key={asset.id} asset={asset} />
          ))}
        </div>

        {/* Bottom row */}
        <div style={styles.bottomRow}>
          <div style={styles.chartWrap}>
            <VibrationChart asset={degradingAsset} />
          </div>
          <div style={styles.alertWrap}>
            <AlertFeed alerts={alerts} />
          </div>
        </div>
      </main>
    </div>
  );
}

const styles = {
  page: { minHeight: '100vh', background: '#0a0f1e', display: 'flex', flexDirection: 'column' },
  header: { background: '#060b16', borderBottom: '1px solid #1f2937' },
  headerInner: {
    maxWidth: '1280px', margin: '0 auto', padding: '14px 24px',
    display: 'flex', alignItems: 'center', gap: '24px',
  },
  logoGroup: { display: 'flex', flexDirection: 'column', gap: '1px', marginRight: '8px' },
  logoText: { fontSize: '16px', fontWeight: '900', color: '#f97316', letterSpacing: '1.5px' },
  logoSub: { fontSize: '10px', color: '#4b5563', letterSpacing: '0.5px', textTransform: 'uppercase' },
  facility: { flex: 1, display: 'flex', flexDirection: 'column', gap: '2px' },
  facilityName: { fontSize: '13px', fontWeight: '600', color: '#d1d5db' },
  statusGroup: { display: 'flex', alignItems: 'center', gap: '14px' },
  overallScore: {
    display: 'flex', flexDirection: 'column', alignItems: 'center',
    padding: '6px 14px', borderRadius: '8px', border: '1px solid',
  },
  scoreNum: { fontSize: '20px', fontWeight: '800', fontFamily: 'monospace', lineHeight: 1 },
  scoreLabel: { fontSize: '9px', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.5px' },
  liveTag: { fontSize: '11px', color: '#22c55e', fontWeight: '600', letterSpacing: '0.5px' },
  main: { flex: 1, maxWidth: '1280px', width: '100%', margin: '0 auto', padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '16px' },
  assetGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '12px' },
  bottomRow: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' },
  chartWrap: { minWidth: 0 },
  alertWrap: { minWidth: 0 },
};
