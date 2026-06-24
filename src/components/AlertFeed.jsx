import { AlertTriangle, AlertCircle, Info } from 'lucide-react';

const SEVERITY_CONFIG = {
  critical: { icon: AlertCircle, color: '#ef4444', bg: '#ef444422', label: 'CRITICAL' },
  warning: { icon: AlertTriangle, color: '#eab308', bg: '#eab30822', label: 'WARNING' },
  info: { icon: Info, color: '#60a5fa', bg: '#60a5fa22', label: 'INFO' },
};

function timeAgo(ts) {
  const diff = Math.floor((Date.now() - ts) / 1000);
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  return `${Math.floor(diff / 3600)}h ago`;
}

export default function AlertFeed({ alerts }) {
  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <span style={styles.title}>Active Alerts</span>
        <span style={styles.count}>{alerts.length}</span>
      </div>
      <div style={styles.feed}>
        {alerts.map((alert) => {
          const cfg = SEVERITY_CONFIG[alert.severity];
          const Icon = cfg.icon;
          return (
            <div key={alert.id} style={{ ...styles.alert, borderLeft: `3px solid ${cfg.color}` }}>
              <div style={styles.alertHeader}>
                <div style={{ ...styles.iconWrap, background: cfg.bg }}>
                  <Icon size={13} color={cfg.color} />
                </div>
                <span style={{ ...styles.severityBadge, color: cfg.color }}>{cfg.label}</span>
                <span style={styles.machine}>{alert.machine}</span>
                <span style={styles.time}>{timeAgo(alert.time)}</span>
              </div>
              <p style={styles.message}>{alert.message}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

const styles = {
  container: {
    background: '#111827', border: '1px solid #1f2937', borderRadius: '12px',
    display: 'flex', flexDirection: 'column', overflow: 'hidden',
  },
  header: {
    padding: '16px 20px', borderBottom: '1px solid #1f2937',
    display: 'flex', alignItems: 'center', gap: '10px',
  },
  title: { fontSize: '14px', fontWeight: '600', color: '#f1f5f9', flex: 1 },
  count: {
    background: '#ef444422', color: '#ef4444', fontSize: '11px',
    fontWeight: '700', padding: '2px 8px', borderRadius: '20px',
  },
  feed: { overflowY: 'auto', maxHeight: '320px', display: 'flex', flexDirection: 'column', gap: '0' },
  alert: {
    padding: '12px 16px', borderBottom: '1px solid #1f293740',
    display: 'flex', flexDirection: 'column', gap: '6px',
  },
  alertHeader: { display: 'flex', alignItems: 'center', gap: '8px' },
  iconWrap: { width: '22px', height: '22px', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' },
  severityBadge: { fontSize: '10px', fontWeight: '700', letterSpacing: '0.5px' },
  machine: { fontSize: '12px', color: '#9ca3af', flex: 1 },
  time: { fontSize: '11px', color: '#4b5563' },
  message: { fontSize: '12px', color: '#9ca3af', lineHeight: '1.5', margin: 0 },
};
