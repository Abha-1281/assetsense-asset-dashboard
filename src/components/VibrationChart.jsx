import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine, ResponsiveContainer, Legend } from 'recharts';

export default function VibrationChart({ asset }) {
  if (!asset) return null;

  const data = asset.history.map((h, i) => ({
    t: `-${(asset.history.length - 1 - i) * 3}s`,
    Vibration: h.vibration,
    Temperature: +(h.temperature / 10).toFixed(2), // scaled for dual-axis readability
  }));

  const warnThreshold = +(asset.nominalVibration * 1.5).toFixed(1);

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <span style={styles.title}>Vibration Trend — {asset.name}</span>
        <span style={styles.live}>● LIVE</span>
      </div>
      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={data} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
          <XAxis
            dataKey="t"
            tick={{ fontSize: 10, fill: '#4b5563' }}
            interval={4}
          />
          <YAxis tick={{ fontSize: 10, fill: '#4b5563' }} />
          <Tooltip
            contentStyle={{ background: '#111827', border: '1px solid #374151', borderRadius: '8px', fontSize: '12px' }}
            labelStyle={{ color: '#9ca3af' }}
          />
          <Legend wrapperStyle={{ fontSize: '11px', color: '#9ca3af' }} />
          <ReferenceLine y={warnThreshold} stroke="#eab308" strokeDasharray="4 4" label={{ value: 'Warn', fill: '#eab308', fontSize: 10 }} />
          <Line type="monotone" dataKey="Vibration" stroke="#f97316" strokeWidth={2} dot={false} name="Vibration (mm/s)" isAnimationActive={false} />
          <Line type="monotone" dataKey="Temperature" stroke="#60a5fa" strokeWidth={2} dot={false} name="Temp ÷10 (°C)" isAnimationActive={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

const styles = {
  container: {
    background: '#111827', border: '1px solid #1f2937', borderRadius: '12px', padding: '20px',
  },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' },
  title: { fontSize: '14px', fontWeight: '600', color: '#f1f5f9' },
  live: { fontSize: '11px', color: '#22c55e', fontWeight: '700', letterSpacing: '0.5px' },
};
