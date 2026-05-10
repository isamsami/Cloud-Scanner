// Resources.jsx
// Full resource inventory page with search, sort, and provider filter.
// Props:
//   activeCloud — provider filter passed from App

import { useMemo } from 'react';
import ResourceTable from '../components/ResourceTable';
import { getResources } from '../data/mockData';
import styles from './SharedView.module.css';

export default function Resources({ activeCloud }) {
  const resources = useMemo(() => {
    const all = getResources();
    return activeCloud === 'all' ? all : all.filter(r => r.provider === activeCloud);
  }, [activeCloud]);

  // Count resources per status
  const counts = resources.reduce((acc, r) => {
    acc[r.status] = (acc[r.status] || 0) + 1;
    return acc;
  }, {});

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Resources</h1>
        <p className={styles.pageSubtitle}>All compute, storage, and managed services</p>
      </div>

      {/* Status summary pills */}
      <div className={styles.pillRow}>
        <span className={`${styles.pill} ${styles.pillTeal}`}>
          ✓ {counts.healthy || 0} healthy
        </span>
        <span className={`${styles.pill} ${styles.pillAmber}`}>
          △ {counts.warning || 0} warning
        </span>
        <span className={`${styles.pill} ${styles.pillRed}`}>
          ⚠ {counts.error || 0} error
        </span>
        <span className={`${styles.pill} ${styles.pillGray}`}>
          ○ {counts.idle || 0} idle
        </span>
      </div>

      <ResourceTable resources={resources} />
    </div>
  );
}
