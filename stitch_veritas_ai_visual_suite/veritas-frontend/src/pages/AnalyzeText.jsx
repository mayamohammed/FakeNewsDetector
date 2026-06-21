import { useState } from 'react';
import { Bold, Italic, List, Link2, Paperclip, ScanSearch } from 'lucide-react';
import Layout from '../components/Layout';
import { analyzeText } from '../api/veritasApi';

function KeyFinding({ type, text, detail }) {
  const isWarning = type === 'FALSE CLAIM' || type === 'HIGH BIAS';
  return (
    <div style={{ border: `1px solid ${isWarning ? '#ffdad6' : 'var(--outline-variant)'}`, borderRadius: 8, padding: 14, marginBottom: 10 }}>
      <span className={`badge ${isWarning ? 'badge-fake' : 'badge-real'}`} style={{ marginBottom: 8 }}>{type}</span>
      <p style={{ fontSize: 13, fontStyle: 'italic', marginBottom: 4 }}>"{text}"</p>
      <p style={{ fontSize: 12, color: 'var(--on-surface-variant)' }}>{detail}</p>
    </div>
  );
}

export default function AnalyzeText() {
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handle = async () => {
    if (!text.trim()) return;
    setLoading(true); setResult(null); setError('');
    try {
      const r = await analyzeText({ text });
      setResult(r.data);
    } catch (e) {
      setError(e.response?.data?.detail || 'Analysis failed. Please try again.');
    } finally { setLoading(false); }
  };

  const verdictColor = result?.verdict === 'FAKE' ? 'var(--error)' : 'var(--success)';

  return (
    <Layout>
      <div style={{ background: 'linear-gradient(135deg, #004dcd15, #65fade10)', borderRadius: 16, padding: '28px 32px', marginBottom: 28 }}>
        <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 6 }}>Deep Text Analysis</h1>
        <p style={{ color: 'var(--on-surface-variant)', fontSize: 14 }}>Paste text below to verify claims, detect bias, and analyze sentiment against authoritative sources.</p>
      </div>

      <div className="grid-2 gap-24" style={{ alignItems: 'start' }}>
        {/* Editor */}
        <div className="card">
          <div className="flex gap-8 mb-16" style={{ borderBottom: '1px solid var(--outline-variant)', paddingBottom: 12 }}>
            {[Bold, Italic, List].map((Icon, i) => (
              <button key={i} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px 6px', borderRadius: 4, color: 'var(--on-surface-variant)' }}>
                <Icon size={16} />
              </button>
            ))}
            <span style={{ borderLeft: '1px solid var(--outline-variant)', margin: '0 4px' }} />
            {[Link2, Paperclip].map((Icon, i) => (
              <button key={i} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px 6px', borderRadius: 4, color: 'var(--on-surface-variant)' }}>
                <Icon size={16} />
              </button>
            ))}
          </div>
          <textarea className="input" style={{ minHeight: 320, border: 'none', padding: 0, resize: 'none', fontSize: 14, lineHeight: 1.7 }}
            placeholder="Paste article text, speech transcript, or claims here..."
            value={text} onChange={e => setText(e.target.value)} />
          <div className="flex justify-between items-center mt-16" style={{ borderTop: '1px solid var(--outline-variant)', paddingTop: 12 }}>
            <span style={{ fontSize: 12, color: 'var(--on-surface-variant)' }}>
              {text.split(/\s+/).filter(Boolean).length} words | {text.length} characters
            </span>
            <div className="flex gap-8">
              <button className="btn btn-ghost btn-sm" onClick={() => { setText(''); setResult(null); }}>Clear</button>
              <button className="btn btn-primary" onClick={handle} disabled={loading || !text.trim()}>
                {loading ? <><span className="spinner" style={{ width: 14, height: 14 }} /> Analyzing...</> : <><ScanSearch size={16} /> Analyze Content</>}
              </button>
            </div>
          </div>
          {error && <div style={{ color: 'var(--error)', fontSize: 13, marginTop: 8 }}>{error}</div>}
        </div>

        {/* Results Panel */}
        <div>
          {!result && !loading && (
            <div className="card" style={{ textAlign: 'center', padding: '48px 24px' }}>
              <ScanSearch size={48} style={{ color: 'var(--outline-variant)', marginBottom: 16 }} />
              <h3 style={{ fontWeight: 600, marginBottom: 8 }}>Ready for Analysis</h3>
              <p className="text-muted text-sm">Enter text on the left and click "Analyze Content"</p>
            </div>
          )}
          {loading && (
            <div className="card" style={{ textAlign: 'center', padding: '48px 24px' }}>
              <div className="spinner" style={{ margin: '0 auto 16px' }} />
              <p className="text-muted">Running AI analysis...</p>
            </div>
          )}
          {result && (
            <div className="flex flex-col gap-16 fade-in">
              {/* Overall Verdict */}
              <div className={`verdict-card ${result.verdict === 'FAKE' ? 'fake' : 'real'}`}>
                <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--on-surface-variant)', marginBottom: 4 }}>OVERALL VERDICT</div>
                <div style={{ fontSize: 22, fontWeight: 800, color: verdictColor, display: 'flex', alignItems: 'center', gap: 8 }}>
                  {result.overall} {result.verdict === 'FAKE' ? '⚠' : '✓'}
                </div>
                <p style={{ fontSize: 13, color: 'var(--on-surface-variant)', marginTop: 8 }}>
                  {result.verdict === 'FAKE'
                    ? `Analysis indicates ${result.indicators.fake_keyword_count} suspicious indicator(s), strong emotional bias, and logical fallacies.`
                    : 'Analysis indicates credible language patterns with trusted source references.'}
                </p>
              </div>

              {/* Confidence */}
              <div className="card-flat">
                <div style={{ fontWeight: 700, marginBottom: 16 }}>Detection Confidence</div>
                <div style={{ textAlign: 'center', padding: '16px 0' }}>
                  <div style={{ fontSize: 48, fontWeight: 800, lineHeight: 1 }}>{result.confidence}<span style={{ fontSize: 20 }}>%</span></div>
                  <div style={{ fontSize: 12, color: 'var(--on-surface-variant)', marginTop: 4 }}>Certainty</div>
                </div>
                <div className="progress-bar" style={{ marginBottom: 8 }}>
                  <div className={`progress-fill ${result.verdict === 'FAKE' ? 'danger' : 'success'}`} style={{ width: `${result.confidence}%` }} />
                </div>
                <div className="flex gap-16 mt-8">
                  <div className="flex items-center gap-4">
                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: result.verdict === 'FAKE' ? 'var(--error)' : 'var(--success)' }} />
                    <span style={{ fontSize: 12 }}>{result.verdict === 'FAKE' ? 'Suspicious Content' : 'Verified Content'}</span>
                  </div>
                </div>
              </div>

              {/* Key Findings */}
              <div className="card-flat">
                <div style={{ fontWeight: 700, marginBottom: 12 }}>Key Findings</div>
                {result.key_findings?.map((f, i) => <KeyFinding key={i} {...f} />)}
              </div>

              {/* Sentiment */}
              <div className="card-flat">
                <div style={{ fontWeight: 700, marginBottom: 12 }}>Sentiment Analysis</div>
                <div className="grid-2">
                  <div>
                    <div className="text-sm text-muted mb-8">Polarity</div>
                    <div className="font-bold">{result.sentiment?.label}</div>
                    <div style={{ fontSize: 12, color: 'var(--on-surface-variant)' }}>{result.sentiment?.polarity}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted mb-8">Bias Level</div>
                    <div className="font-bold">{result.sentiment?.bias}</div>
                    <div style={{ fontSize: 12, color: 'var(--on-surface-variant)' }}>Subjectivity: {result.sentiment?.subjectivity}</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
