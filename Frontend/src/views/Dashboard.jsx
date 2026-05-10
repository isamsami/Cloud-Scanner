// Dashboard.jsx
// The main overview page — shows summary metrics, top resources, alerts, and cost snapshot.
// Props:
//   activeCloud — "all" | "aws" | "gcp" | "azure" — filters all data

import { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import MetricCard from '../components/MetricCard';
import ResourceTable from '../components/ResourceTable';
import AlertsFeed from '../components/AlertsFeed';
import { getResources, getCosts, getAlerts, getUptime } from '../data/mockData';
import styles from './Dashboard.module.css';

// Custom Recharts tooltip so it matches our dark theme
function DarkTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: '#1b1f2b', border: '1px solid #252a38',
      borderRadius: 8, padding: '8px 12px', fontSize: 12,
    }}>
      <p style={{ color: '#7a8099', marginBottom: 4 }}>{label}</p>
      {payload.map(p => (
        <p key={p.name} style={{ color: p.fill, fontFamily: 'var(--font-mono)' }}>
          {p.name}: ${p.value.toLocaleString()}
        </p>
      ))}
    </div>
  );
}

export default function Dashboard({ activeCloud }) {
  // useMemo means we only re-compute when activeCloud changes — not on every render
  const resources = useMemo(() => {
    const all = getResources();
    return activeCloud === 'all' ? all : all.filter(r => r.provider === activeCloud);
  }, [activeCloud]);

  const costs    = useMemo(() => getCosts(),   []);
  const alerts   = useMemo(() => getAlerts(),  []);
  const uptime   = useMemo(() => getUptime(),  []);

  // Aggregate top-level stats from filtered resources
  const totalResources = resources.length;
  const unhealthy      = resources.filter(r => r.status === 'error' || r.status === 'warning').length;
  const avgUptime      = uptime.summary.reduce((s, p) => s + p.uptime, 0) / uptime.summary.length;

  // Cost chart data — filter by cloud if needed
  const costData = activeCloud === 'all'
    ? costs.byProvider
    : costs.byProvider.filter(p => p.provider === activeCloud);

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Dashboard</h1>
        <p className={styles.pageSubtitle}>
          {activeCloud === 'all' ? 'All cloud providers' : activeCloud.toUpperCase()} · Updated just now
        </p>
      </div>

      {/* Row 1 — Summary metrics */}
      <div className={styles.metricsGrid}>
        <MetricCard
          label="Total resources"
          value={totalResources}
          sub={`${unhealthy} need attention`}
          subTone={unhealthy > 0 ? 'down' : 'up'}
          icon="□"
        />
        <MetricCard
          label="Avg uptime"
          value={`${avgUptime.toFixed(1)}%`}
          sub="↑ +0.2% vs last month"
          subTone="up"
          icon="◎"
        />
        <MetricCard
          label="MTD spend"
          value={`$${costs.totalSpent.toLocaleString()}`}
          sub={`of $${costs.totalBudget.toLocaleString()} budget`}
          subTone="neutral"
          icon="◈"
        />
        <MetricCard
          label="Active alerts"
          value={alerts.filter(a => a.severity === 'error' || a.severity === 'warning').length}
          sub={`${alerts.filter(a => a.severity === 'error').length} critical`}
          subTone="down"
          icon="⚠"
        />
      </div>

      {/* Row 2 — Cost chart + Alerts */}
      <div className={styles.splitRow}>
        <div className={styles.card}>
          <h2 className={styles.cardTitle}>Cost by provider — MTD</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={costData} barSize={36}>
              <XAxis
                dataKey="label"
                tick={{ fill: '#7a8099', fontSize: 12 }}
                axisLine={false} tickLine={false}
              />
              <YAxis
                tick={{ fill: '#7a8099', fontSize: 11, fontFamily: 'JetBrains Mono' }}
                axisLine={false} tickLine={false}
                tickFormatter={v => `$${v.toLocaleString()}`}
              />
              <Tooltip content={<DarkTooltip />} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
              <Bar dataKey="spent" name="Spent" radius={[5, 5, 0, 0]}>
                {costData.map(entry => (
                  <Cell key={entry.provider} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className={styles.card}>
          <h2 className={styles.cardTitle}>Recent alerts</h2>
          <AlertsFeed alerts={alerts.slice(0, 5)} />
        </div>
      </div>

      {/* Row 3 — Resource table (first 6 rows) */}
      <div className={styles.card} style={{ marginTop: 20 }}>
        <h2 className={styles.cardTitle} style={{ padding: '0 0 14px' }}>Resource overview</h2>
        <ResourceTable resources={resources.slice(0, 6)} />
      </div>
    </div>
  );
}
