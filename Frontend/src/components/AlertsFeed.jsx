// AlertsFeed.jsx
// Displays a list of recent alerts sorted by severity.
// Props:
//   alerts — array from getAlerts()

import styles from './AlertsFeed.module.css';

const SEVERITY = {
  error:   { label: 'Critical', color: 'var(--accent-red)',   icon: '⚠' },
  warning: { label: 'Warning',  color: 'var(--accent-amber)', icon: '△' },
  info:    { label: 'Info',     color: 'var(--accent-blue)',  icon: '◎' },
  success: { label: 'OK',       color: 'var(--accent-teal)',  icon: '✓' },
};

const PROVIDER_COLORS = {
  aws:   'var(--provider-aws)',
  gcp:   'var(--provider-gcp)',
  azure: 'var(--provider-azure)',
};

export default function AlertsFeed({ alerts }) {
  return (
    <div className={styles.feed}>
      {alerts.map(alert => {
        const sev = SEVERITY[alert.severity] || SEVERITY.info;
        return (
          <div key={alert.id} className={styles.item}>
            <span className={styles.icon} style={{ color: sev.color }}>{sev.icon}</span>
            <div className={styles.body}>
              <div className={styles.title}>{alert.title}</div>
              <div className={styles.detail}>{alert.detail}</div>
            </div>
            <div className={styles.meta}>
              <span className={styles.time}>{alert.time}</span>
              <span
                className={styles.providerDot}
                style={{ background: PROVIDER_COLORS[alert.provider] }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
