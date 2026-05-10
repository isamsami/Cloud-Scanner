// Costs.jsx
// Full cost tracking page — budget progress, top services, daily trend chart.
// Props:
//   activeCloud — provider filter from App

import { useMemo } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, Tooltip,
  ResponsiveContainer, Legend
} from 'recharts';
import MetricCard from '../components/MetricCard';
import { getCosts } from '../data/mockData';
import styles from './Costs.module.css';
import sharedStyles from './SharedView.module.css';

function DarkTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: '#1b1f2b', border: '1px solid #252a38',
      borderRadius: 8, padding: '8px 12px', fontSize: 12
    }}>
      <p style={{ color: '#7a8099', marginBottom: 4 }}>{label}</p>
      {payload.map(p => (
        <p key={p.name} style={{ color: p.stroke, fontFamily: 'JetBrains Mono' }}>
          {p.name}: ${p.value}
        </p>
      ))}
    </div>
  );
}

const PROVIDER_COLORS = {
  aws:   '#E89300',
  gcp:   '#4285F4',
  azure: '#0078D4',
};

export default function Costs({ activeCloud }) {
  const costs = useMemo(() => getCosts(), []);

  const filteredProviders = activeCloud === 'all'
    ? costs.byProvider
    : costs.byProvider.filter(p => p.provider === activeCloud);

  const filteredServices = activeCloud === 'all'
    ? costs.topServices
    : costs.topServices.filter(s => s.provider === activeCloud);

  const totalSpent  = filteredProviders.reduce((s, p) => s + p.spent, 0);
  const totalBudget = filteredProviders.reduce((s, p) => s + p.budget, 0);
  const pct         = Math.round((totalSpent / totalBudget) * 100);

  return (
    <div>
      <div className={sharedStyles.pageHeader}>
        <h1 className={sharedStyles.pageTitle}>Costs</h1>
        <p className={sharedStyles.pageSubtitle}>Month-to-date spend and budget tracking</p>
      </div>

      {/* Top metrics */}
      <div className={styles.metricsGrid}>
        <MetricCard label="MTD spend"       value={`$${totalSpent.toLocaleString()}`}  sub={`${pct}% of budget used`} subTone={pct > 90 ? 'down' : 'neutral'} icon="◈" />
        <MetricCard label="Monthly budget"  value={`$${totalBudget.toLocaleString()}`} sub="across all providers"                                               icon="□" />
        <MetricCard label="Remaining"       value={`$${(totalBudget - totalSpent).toLocaleString()}`} sub="until end of month" subTone="up"                     icon="◎" />
        <MetricCard label="Projected total" value={`$${Math.round(totalSpent * 1.35).toLocaleString()}`} sub="at current pace" subTone={pct > 80 ? 'down' : 'neutral'} icon="⚠" />
      </div>

      {/* Budget bars per provider */}
      <div className={styles.card} style={{ marginBottom: 16 }}>
        <h2 className={styles.cardTitle}>Budget by provider</h2>
        {filteredProviders.map(p => {
          const pPct = Math.round((p.spent / p.budget) * 100);
          return (
            <div key={p.provider} className={styles.budgetRow}>
              <div className={styles.budgetLabel}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: p.color, display: 'inline-block' }} />
                  {p.label}
                </span>
                <span className={styles.budgetMeta}>
                  ${p.spent.toLocaleString()} / ${p.budget.toLocaleString()}
                  <span className={styles.pct} style={{ color: pPct > 90 ? 'var(--accent-red)' : 'var(--text-tertiary)' }}>
                    {pPct}%
                  </span>
                </span>
              </div>
              <div className={styles.track}>
                <div
                  className={styles.fill}
                  style={{
                    width: `${pPct}%`,
                    background: pPct > 90 ? 'var(--accent-red)' : p.color
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className={styles.splitRow}>
        {/* Daily spend trend chart */}
        <div className={styles.card}>
          <h2 className={styles.cardTitle}>Daily spend — last 14 days</h2>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={costs.dailyTrend}>
              <defs>
                {Object.entries(PROVIDER_COLORS).map(([key, color]) => (
                  <linearGradient key={key} id={`grad-${key}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%"  stopColor={color} stopOpacity={0.25} />
                    <stop offset="95%" stopColor={color} stopOpacity={0}    />
                  </linearGradient>
                ))}
              </defs>
              <XAxis dataKey="date" tick={{ fill: '#7a8099', fontSize: 11 }} axisLine={false} tickLine={false} interval={3} />
              <YAxis tick={{ fill: '#7a8099', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${v}`} />
              <Tooltip content={<DarkTooltip />} cursor={{ stroke: '#333a50', strokeWidth: 1 }} />
              {(activeCloud === 'all' ? ['aws', 'gcp', 'azure'] : [activeCloud]).map(key => (
                <Area
                  key={key}
                  type="monotone"
                  dataKey={key}
                  name={key.toUpperCase()}
                  stroke={PROVIDER_COLORS[key]}
                  fill={`url(#grad-${key})`}
                  strokeWidth={2}
                  dot={false}
                />
              ))}
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Top services table */}
        <div className={styles.card}>
          <h2 className={styles.cardTitle}>Top cost drivers</h2>
          <div className={styles.serviceList}>
            {filteredServices.map((s, i) => (
              <div key={i} className={styles.serviceRow}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span
                    style={{
                      width: 7, height: 7, borderRadius: '50%',
                      background: PROVIDER_COLORS[s.provider],
                      flexShrink: 0
                    }}
                  />
                  <span style={{ fontSize: 13, color: 'var(--text-primary)' }}>{s.name}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div className={styles.serviceBar}>
                    <div
                      className={styles.serviceBarFill}
                      style={{
                        width: `${(s.amount / filteredServices[0].amount) * 100}%`,
                        background: PROVIDER_COLORS[s.provider]
                      }}
                    />
                  </div>
                  <span style={{ fontSize: 12, fontFamily: 'JetBrains Mono', color: 'var(--text-primary)', minWidth: 40, textAlign: 'right' }}>
                    ${s.amount}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
