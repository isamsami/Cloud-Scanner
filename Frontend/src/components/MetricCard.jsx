// MetricCard.jsx
// A single summary number card — used all over the dashboard.
// Props:
//   label     — string, the muted label above the number ("Total resources")
//   value     — string | number, the big number to display
//   sub       — string, a small note below ("↑ 8 added this week")
//   subTone   — "up" | "down" | "neutral", controls the sub text color
//   icon      — string, a single character or emoji icon

import styles from './MetricCard.module.css';

export default function MetricCard({ label, value, sub, subTone = 'neutral', icon }) {
  return (
    <div className={styles.card}>
      <div className={styles.labelRow}>
        {icon && <span className={styles.icon}>{icon}</span>}
        <span className={styles.label}>{label}</span>
      </div>
      <div className={styles.value}>{value}</div>
      {sub && (
        <div className={`${styles.sub} ${styles[subTone]}`}>{sub}</div>
      )}
    </div>
  );
}
