// Sidebar.jsx
// The left-hand navigation panel.
// Props:
//   activePage  — string, which view is currently shown ("dashboard", "resources", etc.)
//   onNavigate  — function, called when user clicks a nav item
//   activeCloud — string, which provider filter is active ("all", "aws", "gcp", "azure")
//   onCloud     — function, called when user picks a provider

import styles from './Sidebar.module.css';

// Nav items — each maps to a view component in /views/
const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard',  icon: '⬡' },
  { id: 'resources', label: 'Resources',  icon: '□' },
  { id: 'costs',     label: 'Costs',      icon: '◈' },
  { id: 'uptime',    label: 'Uptime',     icon: '◎' },
];

// Cloud provider filter buttons shown below the nav
const CLOUDS = [
  { id: 'all',   label: 'All clouds', dot: null },
  { id: 'aws',   label: 'AWS',        dot: 'var(--provider-aws)'   },
  { id: 'gcp',   label: 'GCP',        dot: 'var(--provider-gcp)'   },
  { id: 'azure', label: 'Azure',      dot: 'var(--provider-azure)' },
];

export default function Sidebar({ activePage, onNavigate, activeCloud, onCloud }) {
  return (
    <aside className={styles.sidebar}>
      {/* Logo / brand mark */}
      <div className={styles.brand}>
        <span className={styles.brandIcon}>◈</span>
        <span className={styles.brandName}>cloud Scanner</span>
      </div>

      {/* Primary navigation */}
      <nav className={styles.nav}>
        <p className={styles.sectionLabel}>Monitor</p>
        {NAV_ITEMS.map(item => (
          <button
            key={item.id}
            className={`${styles.navItem} ${activePage === item.id ? styles.active : ''}`}
            onClick={() => onNavigate(item.id)}
          >
            <span className={styles.navIcon}>{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      {/* Cloud provider filter — passes down to all views */}
      <div className={styles.cloudSection}>
        <p className={styles.sectionLabel}>Provider</p>
        {CLOUDS.map(c => (
          <button
            key={c.id}
            className={`${styles.cloudBtn} ${activeCloud === c.id ? styles.cloudActive : ''}`}
            onClick={() => onCloud(c.id)}
          >
            {c.dot && (
              <span className={styles.dot} style={{ background: c.dot }} />
            )}
            {c.label}
          </button>
        ))}
      </div>

      {/* Bottom status pill */}
      <div className={styles.statusPill}>
        <span className={styles.pulse} />
        Live · synced now
      </div>
    </aside>
  );
}
