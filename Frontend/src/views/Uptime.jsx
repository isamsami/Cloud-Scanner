// Uptime.jsx
// Health & uptime monitoring page — 90-day history chart + incident summary.
// Props:
//   activeCloud — provider filter from App

import { useMemo } from 'react';
import {
  LineChart, Line, XAxis, YAxis, Tooltip,
  ResponsiveContainer, ReferenceLine
} from 'recharts';
import MetricCard from '../components/MetricCard';
import AlertsFeed from '../components/AlertsFeed';
import { getUptime, getAlerts } from '../data/mockData';
import styles from './Uptime.module.css';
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
          {p.name}: {p.value}%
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

export default function Uptime({ activeCloud }) {
  const uptime = useMemo(() => getUptime(), []);
  const alerts = useMemo(() => getAlerts(), []);

  const filteredSummary = activeCloud === 'all'
    ? uptime.summary
    : uptime.summary.filter(p => p.provider === activeCloud);

  const providers = activeCloud === 'all'
    ? ['aws', 'gcp', 'azure']
    : [activeCloud];

  // Show last 30 days for cleaner chart
  const chartData = uptime.history.slice(-30);

  const avgUptime = filteredSummary.reduce((s, p) => s + p.uptime, 0) / filteredSummary.length;
  const totalIncidents = filteredSummary.reduce((s, p) => s + p.incidents, 0);

  return (
    <div>
      <div className={sharedStyles.pageHeader}>
        <h1 className={sharedStyles.pageTitle}>Uptime</h1>
        <p className={sharedStyles.pageSubtitle}>90-day health history and incident tracking</p>
      </div>

      {/* Top metrics */}
      <div className={styles.metricsGrid}>
        <MetricCard label="Avg uptime"    value={`${avgUptime.toFixed(2)}%`}  sub="30-day rolling"           subTone="up"      icon="◎" />
        <MetricCard label="Total incidents" value={totalIncidents}             sub="this month"               subTone={totalIncidents > 3 ? 'down' : 'neutral'} icon="⚠" />
        <MetricCard label="Best provider"  value={filteredSummary.reduce((a, b) => a.uptime > b.uptime ? a : b).label} sub="highest uptime" subTone="up" icon="✓" />
        <MetricCard label="SLA target"     value="99.9%"                       sub="industry standard"        subTone="neutral" icon="□" />
      </div>

      {/* Per-provider uptime summary cards */}
      <div className={styles.providerGrid}>
        {filteredSummary.map(p => {
          const statusOk = p.uptime >= 99.5;
          return (
            <div key={p.provider} className={styles.providerCard}>
              <div className={styles.providerHeader}>
                <span className={styles.providerDot} style={{ background: p.color }} />
                <span className={styles.providerName}>{p.label}</span>
                <span
                  className={styles.statusTag}
                  style={{
                    color:      statusOk ? 'var(--accent-teal)' : 'var(--accent-amber)',
                    background: statusOk ? 'rgba(45,212,191,0.1)' : 'rgba(245,158,11,0.1)',
                  }}
                >
                  {statusOk ? '● Operational' : '△ Degraded'}
                </span>
              </div>
              <div className={styles.providerUptime}>{p.uptime}%</div>
              <div className={styles.providerMeta}>{p.incidents} incident{p.incidents !== 1 ? 's' : ''} this month</div>
            </div>
          );
        })}
      </div>

      {/* 30-day uptime chart */}
      <div className={styles.card} style={{ marginBottom: 16 }}>
        <h2 className={styles.cardTitle}>Uptime — last 30 days</h2>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={chartData}>
            <XAxis
              dataKey="date"
              tick={{ fill: '#7a8099', fontSize: 11 }}
              axisLine={false} tickLine={false}
              interval={6}
            />
            <YAxis
              domain={[96, 100]}
              tick={{ fill: '#7a8099', fontSize: 11, fontFamily: 'JetBrains Mono' }}
              axisLine={false} tickLine={false}
              tickFormatter={v => `${v}%`}
            />
            <Tooltip content={<DarkTooltip />} cursor={{ stroke: '#333a50', strokeWidth: 1 }} />
            {/* SLA target reference line */}
            <ReferenceLine y={99.9} stroke="#4f8ef7" strokeDasharray="4 4" strokeOpacity={0.4} label={{ value: 'SLA', fill: '#4f8ef7', fontSize: 10, position: 'insideTopRight' }} />
            {providers.map(key => (
              <Line
                key={key}
                type="monotone"
                dataKey={key}
                name={key.toUpperCase()}
                stroke={PROVIDER_COLORS[key]}
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4 }}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Recent incidents */}
      <div className={styles.card}>
        <h2 className={styles.cardTitle}>Recent incidents & alerts</h2>
        <AlertsFeed alerts={alerts} />
      </div>
    </div>
  );
}
