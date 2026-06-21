import { useState } from 'react';
import { Share2, AlertTriangle, MessageSquare, Target, CheckCircle2, ChevronRight, XCircle, AlertCircle } from 'lucide-react';
import Layout from '../components/Layout';
import { analyzeSocial } from '../api/veritasApi';

export default function SocialAnalysis() {
  const [text, setText] = useState('');
  const [platform, setPlatform] = useState('X (Twitter)');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handle = async () => {
    if (!text.trim()) return;
    setLoading(true);
    try {
      const r = await analyzeSocial({ text, platform });
      setResult(r.data);
    } catch { } finally { setLoading(false); }
  };

  const platforms = ['X (Twitter)', 'Facebook', 'TikTok', 'Other/Unknown'];

  return (
    <Layout>
      <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 6 }}>Social Analysis</h1>
      <p className="text-muted mb-24">Evaluate social media posts for virality risk, bot manipulation, and factual accuracy.</p>

      <div className="card mb-24">
        <h3 style={{ fontWeight: 600, marginBottom: 12 }}>Post Content or URL</h3>
        <textarea className="input" style={{ minHeight: 120, marginBottom: 24 }} placeholder="Paste link or text here..."
          value={text} onChange={e => setText(e.target.value)} />
        
        <h3 style={{ fontWeight: 600, marginBottom: 12 }}>Platform Context</h3>
        <div className="platform-chips">
          {platforms.map(p => (
            <button key={p} className={`platform-chip ${platform === p ? 'active' : ''}`} onClick={() => setPlatform(p)}>
              {p}
            </button>
          ))}
        </div>
        
        <div className="flex justify-end mt-24">
          <button className="btn btn-primary" onClick={handle} disabled={loading || !text.trim()}>
            {loading ? <span className="spinner" style={{ width: 16, height: 16 }} /> : <><Share2 size={16} /> Analyze Post</>}
          </button>
        </div>
      </div>

      {result && (
        <div className="fade-in">
          <h2 style={{ fontSize: 20, fontWeight: 700, marginBottom: 16 }}>Analysis Results</h2>
          <div className="grid-2 gap-16 mb-16">
            <div className="card-flat" style={{ borderLeft: `4px solid ${result.virality_score > 70 ? 'var(--error)' : 'var(--tertiary)'}` }}>
              <div className="flex justify-between items-center mb-16">
                <div className="flex items-center gap-8 font-semibold"><Target size={18} color="var(--tertiary)" /> Virality Risk</div>
                <span className={`badge ${result.virality_score > 70 ? 'badge-fake' : 'badge-warning'}`}>{result.virality_risk}</span>
              </div>
              <div className="flex items-baseline gap-8 mb-8">
                <span style={{ fontSize: 32, fontWeight: 800, lineHeight: 1 }}>{result.virality_score}</span>
                <span className="text-muted text-sm">/ 100</span>
              </div>
              <p className="text-sm text-muted mb-16">Growth curve indicates coordinated amplification. Projected reach: 2.4M within 48h.</p>
              <div className="progress-bar"><div className="progress-fill danger" style={{ width: `${result.virality_score}%` }} /></div>
            </div>
            
            <div className="card-flat" style={{ borderLeft: `4px solid ${result.bot_likelihood > 70 ? 'var(--error)' : 'var(--tertiary)'}` }}>
              <div className="flex justify-between items-center mb-16">
                <div className="flex items-center gap-8 font-semibold"><MessageSquare size={18} color="var(--error)" /> Bot Likelihood</div>
                <span className="badge badge-fake">Critical</span>
              </div>
              <div className="flex items-baseline gap-8 mb-8">
                <span style={{ fontSize: 32, fontWeight: 800, lineHeight: 1 }}>{result.bot_likelihood}%</span>
              </div>
              <p className="text-sm text-muted mb-16">Initial engagement driven primarily by accounts created within the last 30 days exhibiting automated posting patterns.</p>
              <div className="progress-bar"><div className="progress-fill danger" style={{ width: `${result.bot_likelihood}%` }} /></div>
            </div>
          </div>

          <div className="card-flat" style={{ background: 'var(--surface-low)', padding: 0 }}>
            <div className="flex justify-between items-center" style={{ padding: '16px 24px', borderBottom: '1px solid var(--outline-variant)' }}>
              <div className="flex items-center gap-8 font-semibold"><CheckCircle2 size={18} color="var(--primary-bright)" /> Related Fact-Checks</div>
              <span className="badge badge-real">3 Matches Found</span>
            </div>
            
            {result.related_fact_checks?.map((fc, i) => (
              <div key={i} className="flex justify-between items-center" style={{ padding: '20px 24px', borderBottom: i < result.related_fact_checks.length - 1 ? '1px solid var(--outline-variant)' : 'none', background: 'var(--surface)' }}>
                <div className="flex gap-16">
                  <div style={{ width: 32, height: 32, borderRadius: '50%', background: fc.verdict === 'Debunked' ? '#ffdad6' : '#e1e1ee', color: fc.verdict === 'Debunked' ? '#ba1a1a' : '#424656', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    {fc.verdict === 'Debunked' ? <XCircle size={16} /> : <AlertCircle size={16} />}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 4 }}>{fc.verdict}: {fc.title}</div>
                    <div className="text-sm text-muted mb-8">Source: {fc.source}</div>
                    <div className="flex gap-8">
                      <span className="badge badge-neutral" style={{ fontWeight: 500, fontSize: 10 }}>{fc.verdict === 'Debunked' ? 'Political Context' : 'Video Manipulation'}</span>
                      <span className="badge badge-neutral" style={{ fontWeight: 500, fontSize: 10 }}>{fc.match}</span>
                    </div>
                  </div>
                </div>
                <ChevronRight size={20} color="var(--outline)" />
              </div>
            ))}
          </div>
        </div>
      )}
    </Layout>
  );
}
