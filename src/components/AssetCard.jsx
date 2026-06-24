import { Zap, Droplets, Wind, ArrowRight, Fan } from 'lucide-react';
import { getStatusColor } from '../data/machines';

const ICONS = {
  motor: Zap,
  pump: Droplets,
  compressor: Wind,
  conveyor: ArrowRight,
  fan: Fan,
};

function HealthArc({ score }) {
  const color = getStatusColor(score);
  const radius = 36;
  const circumference = Math.PI * radius; // half circle
  const progress = (score / 100) * circumference;

  return (
    <svg width="100" height="58" viewBox="0 0 100 58">
      {/* Background arc */}
      <path
        d="M 8 54 A 42 42 0 0 1 92 54"
        fill="none"
        stroke="#1f2937"
        strokeWidth="8"
        strokeLinecap="round"
      />
      {/* Progress arc */}
      <path
        d="M 8 54 A 42 42 0 0 1 92 54"
        fill="none"
        stroke={color}
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray={`${(score / 100) * 132} 132`}
        style={{ transition: 'stroke-dasharray 1s ease' }}
      />
      <text x="50" y="52" textAnchor="middle" fill={color} fontSize="18" fontWeight="700" fontFamily="monospace">
        {Math.round(score)}
      </text>
    </svg>
  );
}

export default function AssetCard({ asset }) {
  const Icon = ICONS[asset.type] || Zap;
  const statusColor = getStatusColor(asset.healthScore);
  const isPulsing = asset.status === 'CRITICAL' || asset.status === 'DEGRADED';

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <div style={styles.iconWrap}>
          <Icon size={18} color="#f97316" />
        </div>
        <div style={styles.meta}>
          <span style={styles.name}>{asset.name}</span>
          <span style={styles.location}>{asset.location}</span>
        </div>
        <span style={{
          ...styles.badge,
          background: statusColor + '22',
          color: statusColor,
          animation: isPulsing ? 'pulse 2s infinite' : 'none',
        }}>
          {asset.status}
        </span>
      </div>

      <div style={styles.center}>
        <HealthArc score={asset.healthScore} />
        <span style={styles.healthLabel}>Health Score</span>
      </div>

      <div style={styles.metrics}>
        <div style={styles.metric}>
          <span style={styles.metricLabel}>Vibration</span>
          <span style={{ ...styles.metricValue, color: asset.vibration > asset.nominalVibration * 1.5 ? '#ef4444' : '#e2e8f0' }}>
            {asset.vibration.toFixed(1)}
          </span>
          <span style={styles.metricUnit}>mm/s</span>
        </div>
        <div style={styles.divider} />
        <div style={styles.metric}>
          <span style={styles.metricLabel}>Temperature</span>
          <span style={{ ...styles.metricValue, color: asset.temperature > asset.nominalTemp * 1.15 ? '#f97316' : '#e2e8f0' }}>
            {asset.temperature.toFixed(1)}
          </span>
          <span style={styles.metricUnit}>°C</span>
        </div>
        <div style={styles.divider} />
        <div style={styles.metric}>
          <span style={styles.metricLabel}>RPM</span>
          <span style={styles.metricValue}>{Math.round(asset.rpm)}</span>
          <span style={styles.metricUnit}>rpm</span>
        </div>
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: '#111827', border: '1px solid #1f2937', borderRadius: '12px',
    padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px',
  },
  header: { display: 'flex', alignItems: 'center', gap: '12px' },
  iconWrap: {
    width: '36px', height: '36px', borderRadius: '8px', background: '#1f2937',
    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
  },
  meta: { flex: 1, display: 'flex', flexDirection: 'column', gap: '2px', minWidth: 0 },
  name: { fontSize: '14px', fontWeight: '600', color: '#f1f5f9', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' },
  location: { fontSize: '11px', color: '#6b7280' },
  badge: {
    fontSize: '10px', fontWeight: '700', padding: '3px 8px', borderRadius: '20px',
    letterSpacing: '0.5px', flexShrink: 0,
  },
  center: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' },
  healthLabel: { fontSize: '11px', color: '#6b7280', marginTop: '-4px' },
  metrics: { display: 'flex', alignItems: 'center', gap: '0' },
  metric: { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px' },
  metricLabel: { fontSize: '10px', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.5px' },
  metricValue: { fontSize: '16px', fontWeight: '700', fontFamily: 'monospace', color: '#e2e8f0' },
  metricUnit: { fontSize: '10px', color: '#4b5563' },
  divider: { width: '1px', height: '40px', background: '#1f2937', flexShrink: 0 },
};
