import { Activity, AlertCircle, CheckCircle, Clock } from 'lucide-react';
import { getStatusColor } from '../data/machines';

export default function SummaryCards({ counts, overallHealth, alertsToday }) {
  const cards = [
    { label: 'Total Assets', value: '5', icon: Activity, color: '#60a5fa' },
    {
      label: 'Asset Status',
      value: (
        <span style={{ fontSize: '14px', display: 'flex', gap: '10px', alignItems: 'center' }}>
          <span style={{ color: '#22c55e' }}>● {counts.healthy} Healthy</span>
          <span style={{ color: '#eab308' }}>● {counts.warning} Warn</span>
          {counts.degraded > 0 && <span style={{ color: '#f97316' }}>● {counts.degraded} Degraded</span>}
          {counts.critical > 0 && <span style={{ color: '#ef4444' }}>● {counts.critical} Critical</span>}
        </span>
      ),
      icon: CheckCircle,
      color: '#22c55e',
    },
    { label: 'Alerts Today', value: alertsToday, icon: AlertCircle, color: '#ef4444' },
    { label: 'Downtime Prevented', value: '~$47,200', icon: Clock, color: '#a855f7' },
  ];

  return (
    <div style={styles.grid}>
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div key={card.label} style={styles.card}>
            <div style={{ ...styles.iconWrap, background: card.color + '22' }}>
              <Icon size={18} color={card.color} />
            </div>
            <div style={styles.body}>
              <span style={styles.label}>{card.label}</span>
              <span style={styles.value}>{card.value}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

const styles = {
  grid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' },
  card: {
    background: '#111827', border: '1px solid #1f2937', borderRadius: '10px',
    padding: '16px', display: 'flex', gap: '14px', alignItems: 'center',
  },
  iconWrap: { width: '40px', height: '40px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  body: { display: 'flex', flexDirection: 'column', gap: '4px' },
  label: { fontSize: '11px', color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.5px' },
  value: { fontSize: '20px', fontWeight: '700', color: '#f1f5f9', fontFamily: 'monospace' },
};
