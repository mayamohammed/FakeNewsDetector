import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Paperclip, Link2, ArrowRight, ExternalLink } from 'lucide-react';
import Layout from '../components/Layout';
import { analyzeText, getHeadlines } from '../api/veritasApi';
import { useAuth } from '../context/AuthContext';

function CredBadge({ score }) {
  const cls = score >= 90 ? 'badge-real' : score >= 70 ? 'badge-warning' : 'badge-high';
  const label = score >= 90 ? 'Credibility: High' : score >= 70 ? 'Credibility: Medium' : 'Credibility: Low';
  return <span className={`badge ${cls}`}>{label}</span>;
}

export default function Home() {
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [headlines, setHeadlines] = useState([]);
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    getHeadlines().then(r => setHeadlines(r.data.articles || [])).catch(() => {});
  }, []);

  const handle = async () => {
    if (!text.trim()) return;
    setLoading(true);
    try {
      const r = await analyzeText({ text });
      setResult(r.data);
    } catch { } finally { setLoading(false); }
  };

  return (
    <Layout>
      <div className="hero">
        <h1>Uncover the Truth with <span>VeritasAI</span></h1>
        <p>Advanced linguistic and contextual analysis to verify news, identify bias, and ensure information integrity in a complex digital landscape.</p>
        <button className="btn btn-primary btn-lg" onClick={() => navigate('/analyze')}>
          Start Analysis <ArrowRight size={18} />
        </button>
      </div>

      <div className="grid-2 gap-24" style={{ alignItems: 'start' }}>
        {/* Quick Analyze */}
        <div className="card">
          <div className="flex items-center gap-8 mb-16">
            <span style={{ fontSize: 18 }}>🔍</span>
            <span style={{ fontWeight: 700, fontSize: 16 }}>Quick Analyze</span>
          </div>
          <textarea className="input" style={{ minHeight: 120 }} placeholder="Paste article text, claims, or URLs here for immediate verification..."
            value={text} onChange={e => setText(e.target.value)} />
          <div className="flex justify-between items-center mt-16">
            <div className="flex gap-8">
              <Paperclip size={16} style={{ color: 'var(--outline)', cursor: 'pointer' }} />
              <Link2 size={16} style={{ color: 'var(--outline)', cursor: 'pointer' }} />
            </div>
            <button className="btn btn-primary" onClick={handle} disabled={loading || !text.trim()}>
              {loading ? <span className="spinner" style={{ width: 16, height: 16 }} /> : 'Analyze'}
            </button>
          </div>
          {result && (
            <div className={`verdict-card mt-16 ${result.verdict === 'FAKE' ? 'fake' : 'real'}`}>
              <div className="flex justify-between items-center mb-8">
                <span style={{ fontWeight: 700, fontSize: 15 }}>Analysis Complete ✓</span>
                <span style={{ fontSize: 22, fontWeight: 800, color: result.verdict === 'FAKE' ? 'var(--error)' : 'var(--success)' }}>
                  {result.confidence}%
                </span>
              </div>
              <div className="progress-bar mb-16">
                <div className={`progress-fill ${result.verdict === 'FAKE' ? 'danger' : 'success'}`} style={{ width: `${result.confidence}%` }} />
              </div>
              <div className="grid-2">
                <div className="card-flat">
                  <div className="text-sm text-muted">Factual Alignment</div>
                  <div className="font-bold mt-8">{result.verdict === 'REAL' ? 'High' : 'Low'}</div>
                </div>
                <div className="card-flat">
                  <div className="text-sm text-muted">Sentiment Bias</div>
                  <div className="font-bold mt-8">{result.sentiment?.label}</div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Monitored Headlines */}
        <div>
          <div className="section-header">
            <span className="section-title">Monitored Headlines</span>
            <span className="section-link">View All &gt;</span>
          </div>
          <div className="flex flex-col gap-16">
            {headlines.length === 0 && [1,2].map(i => (
              <div key={i} className="card-flat" style={{ height: 100 }}>
                <div className="pulse" style={{ background: 'var(--surface-container)', height: 14, borderRadius: 4, marginBottom: 8, width: '80%' }} />
                <div className="pulse" style={{ background: 'var(--surface-container)', height: 10, borderRadius: 4, width: '50%' }} />
              </div>
            ))}
            {headlines.map((a, i) => (
              <div key={i} className="card-flat">
                {a.image && <img src={a.image} alt="" style={{ width: '100%', height: 100, objectFit: 'cover', borderRadius: 8, marginBottom: 10 }} onError={e => e.target.style.display='none'} />}
                <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 8, lineHeight: 1.4 }}>{a.title}</h3>
                <div className="flex justify-between items-center">
                  <span style={{ fontSize: 12, color: 'var(--on-surface-variant)' }}>{a.source}</span>
                  <CredBadge score={a.credibility_score} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
