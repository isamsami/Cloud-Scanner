// ResourceTable.jsx
// Shows all cloud resources in a sortable, filterable table.
// Props:
//   resources — array from getResources(), already filtered by provider if needed
//
// Status badges use a lookup map so adding a new status (e.g. "maintenance")
// is just one line in STATUS_CONFIG — no conditional chains anywhere.

import { useState } from 'react';
import styles from './ResourceTable.module.css';

const STATUS_CONFIG = {
  healthy: { label: 'Healthy',     color: 'var(--accent-teal)',  bg: 'rgba(45,212,191,0.1)'  },
  warning: { label: 'High CPU',    color: 'var(--accent-amber)', bg: 'rgba(245,158,11,0.1)'  },
  error:   { label: 'Unreachable', color: 'var(--accent-red)',   bg: 'rgba(248,113,113,0.1)' },
  idle:    { label: 'Idle',        color: 'var(--accent-gray)',  bg: 'rgba(107,114,128,0.1)' },
};

const PROVIDER_COLORS = {
  aws:   'var(--provider-aws)',
  gcp:   'var(--provider-gcp)',
  azure: 'var(--provider-azure)',
};

// A small bar showing a 0-100 utilization percentage
function UsageBar({ value, warn = 75, crit = 90 }) {
  const color = value >= crit ? 'var(--accent-red)'
              : value >= warn ? 'var(--accent-amber)'
              : 'var(--accent-blue)';
  return (
    <div className={styles.usageWrap}>
      <div className={styles.usageTrack}>
        <div
          className={styles.usageFill}
          style={{ width: `${value}%`, background: color }}
        />
      </div>
      <span className={styles.usageVal}>{value}%</span>
    </div>
  );
}

export default function ResourceTable({ resources }) {
  // Local sort state — column name + direction
  const [sort, setSort] = useState({ col: 'name', dir: 'asc' });
  const [search, setSearch] = useState('');

  // Toggle sort: if same column, flip direction; otherwise sort asc by new column
  function handleSort(col) {
    setSort(prev => ({
      col,
      dir: prev.col === col && prev.dir === 'asc' ? 'desc' : 'asc'
    }));
  }

  // Filter by search, then sort
  const filtered = [...resources]
    .filter(r =>
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.type.toLowerCase().includes(search.toLowerCase()) ||
      r.region.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      const mul = sort.dir === 'asc' ? 1 : -1;
      if (a[sort.col] < b[sort.col]) return -1 * mul;
      if (a[sort.col] > b[sort.col]) return  1 * mul;
      return 0;
    });

  function SortIcon({ col }) {
    if (sort.col !== col) return <span className={styles.sortIdle}>↕</span>;
    return <span className={styles.sortActive}>{sort.dir === 'asc' ? '↑' : '↓'}</span>;
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.toolbar}>
        <input
          className={styles.search}
          placeholder="Search resources…"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <span className={styles.count}>{filtered.length} resources</span>
      </div>

      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <thead>
            <tr>
              {[
                { col: 'name',     label: 'Name'     },
                { col: 'provider', label: 'Provider' },
                { col: 'type',     label: 'Type'     },
                { col: 'region',   label: 'Region'   },
                { col: 'status',   label: 'Status'   },
                { col: 'cpu',      label: 'CPU'      },
                { col: 'mem',      label: 'Memory'   },
                { col: 'cost',     label: '$/mo'     },
              ].map(({ col, label }) => (
                <th key={col} onClick={() => handleSort(col)} className={styles.th}>
                  {label} <SortIcon col={col} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(r => {
              const status = STATUS_CONFIG[r.status] || STATUS_CONFIG.idle;
              return (
                <tr key={r.id} className={styles.row}>
                  <td className={styles.nameCell}>
                    <span className={styles.resourceName}>{r.name}</span>
                  </td>
                  <td>
                    <span className={styles.providerDot}
                      style={{ background: PROVIDER_COLORS[r.provider] }} />
                    {r.provider.toUpperCase()}
                  </td>
                  <td className={styles.typeCell}>{r.type}</td>
                  <td className={styles.regionCell}>{r.region}</td>
                  <td>
                    <span className={styles.badge}
                      style={{ color: status.color, background: status.bg }}>
                      {status.label}
                    </span>
                  </td>
                  <td><UsageBar value={r.cpu} /></td>
                  <td><UsageBar value={r.mem} /></td>
                  <td className={styles.costCell}>${r.cost}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
