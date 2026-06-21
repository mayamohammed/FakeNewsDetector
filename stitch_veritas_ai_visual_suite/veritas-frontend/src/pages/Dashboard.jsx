import { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { getDashboardStats } from '../api/veritasApi';
import { BarChart2, ShieldCheck, AlertTriangle, Activity, Eye, Download } from 'lucide-react';
import { PieChart, Pie, Cell, AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const AREA_DATA = [
  { m: 'Jan', v: 1200 }, { m: 'Feb', v: 1900 }, { m: 'Mar', v: 1600 },
  { m: 'Apr', v: 2800 }, { m: 'May', v: 2200 }, { m: 'Jun', v: 3400 },
  { m: 'Jul', v: 4100 }, { m: 'Aug', v: 3800 }, { m: 'Sep', v: 5200 },
  { m: 'Oct', v: 6800 }, { m: 'Nov', v: 8200 }, { m: 'Dec', v: 9600 },
];

function MetricCard({ label, value, change, icon: Icon, color }) {
  return (
    <div className="metric-card">
      <div className="flex justify-between items-center mb-8">
        <span className="metric-label">{label}</span>
        <div className="metric-icon" style={{ background: `${color}15` }}>
          <Icon size={18} style={{ color }} />
        </div>
      </div>
      <div className="metric-value">{value}</div>
      <div className="metric-change" style={{ color: change?.includes('+') ? 'var(--success)' : 'var(--error)' }}>{change}</div>
    </div>
  );
}

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboardStats().then(r => setStats(r.data)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  if (loading) return <Layout><div className="flex items-center justify-between" style={{ marginTop: 80, justifyContent: 'center' }}><div className="spinner" /></div></Layout>;

  const metrics = [
    { label: 'Total Analyses', value: stats?.total_analyses?.toLocaleString(), change: stats?.trends?.total_analyses_change + ' vs last month', icon: BarChart2, color: '#004dcd' },
    { label: 'Avg. Confidence', value: stats?.avg_confidence + '%', change: stats?.trends?.avg_confidence_change + ' accuracy', icon: ShieldCheck, color: '#006b5c' },
    { label: 'Flagged Content', value: stats?.flagged_content?.toLocaleString(), change: stats?.trends?.flagged_change + ' false positives', icon: AlertTriangle, color: '#ba1a1a' },
    { label: 'Active Monitors', value: stats?.active_monitors, change: '⚡ Running smoothly', icon: Activity, color: '#a03100' },
  ];

  return (
    <Layout>
      <div style={{ background: 'linear-gradient(135deg, #004dcd20, #65fade10)', borderRadius: 16, padding: '28px 32px', marginBottom: 28, position: 'relative', overflow: 'hidden' }}>
        <div className="flex justify-between items-center">
          <div>
            <h1 style={{ fontSize: 28, fontWeight: 800 }}>Dashboard Overview</h1>
            <p style={{ color: 'var(--on-surface-variant)', fontSize: 14, marginTop: 4 }}>System performance and analysis metrics for the last 30 days.</p>
          </div>
          <div className="flex gap-8">
            <button className="btn btn-ghost btn-sm"><Download size={14} /> Export</button>
          </div>
        </div>
      </div>

      <div className="grid-4 gap-16 mb-24">
        {metrics.map((m, i) => <MetricCard key={i} {...m} />)}
      </div>

      <div className="grid-2 gap-24 mb-24">
        <div className="card">
          <div className="section-header">
            <span className="section-title">Analysis Volume</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={AREA_DATA}>
              <defs>
                <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0b63ff" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#0b63ff" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="m" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip />
              <Area type="monotone" dataKey="v" stroke="#0b63ff" fill="url(#areaGrad)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <div className="section-header"><span className="section-title">Verdict Distribution</span></div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            <PieChart width={180} height={180}>
              <Pie data={stats?.verdict_distribution} cx={85} cy={85} innerRadius={55} outerRadius={80} dataKey="value" strokeWidth={0}>
                {stats?.verdict_distribution?.map((d, i) => <Cell key={i} fill={d.color} />)}
              </Pie>
            </PieChart>
            <div style={{ flex: 1 }}>
              <div style={{ textAlign: 'center', marginBottom: 12 }}>
                <span style={{ fontSize: 28, fontWeight: 800 }}>14k</span>
                <div style={{ fontSize: 12, color: 'var(--on-surface-variant)' }}>Total</div>
              </div>
              {stats?.verdict_distribution?.map((d, i) => (
                <div key={i} className="flex justify-between items-center" style={{ marginBottom: 8 }}>
                  <div className="flex items-center gap-8">
                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: d.color }} />
                    <span style={{ fontSize: 13 }}>{d.label}</span>
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>{d.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="section-header">
          <span className="section-title">Recent Analyses</span>
          <span className="section-link">View All</span>
        </div>
        <table className="table">
          <thead>
            <tr>
              <th>Date</th><th>Type</th><th>Result</th><th>Confidence</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {stats?.recent_analyses?.map((a, i) => (
              <tr key={i}>
                <td style={{ fontSize: 13 }}>{a.date}</td>
                <td><span className="badge badge-neutral">{a.type}</span></td>
                <td><span className={`badge ${a.verdict === 'FAKE' ? 'badge-fake' : 'badge-real'}`}>{a.result}</span></td>
                <td>
                  <div className="flex items-center gap-8">
                    <div className="progress-bar" style={{ width: 80 }}>
                      <div className={`progress-fill ${a.verdict === 'FAKE' ? 'danger' : 'success'}`} style={{ width: `${a.confidence}%` }} />
                    </div>
                    <span style={{ fontSize: 12 }}>{a.confidence}%</span>
                  </div>
                </td>
                <td><Eye size={16} style={{ cursor: 'pointer', color: 'var(--outline)' }} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}
