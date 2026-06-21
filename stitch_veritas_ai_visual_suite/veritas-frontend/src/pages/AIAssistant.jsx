import { useState } from 'react';
import { Send, Lock, ShieldAlert, Bot } from 'lucide-react';
import Layout from '../components/Layout';
import { useAuth } from '../context/AuthContext';

export default function AIAssistant() {
  const { user } = useAuth();
  const [messages, setMessages] = useState([
    { role: 'ai', content: 'Good morning. I am ready to assist with your investigation. You can provide text, URLs, images, or video for analysis. What would you like to verify today?' },
    { role: 'user', content: 'Can you analyze this claim currently trending on social media: "New legislation passed last night secretly removes all funding for public libraries."' },
    { role: 'ai', content: null, special: 'claim-rating', verdict: 'False', confidence: 98, text: 'I have analyzed the claim against current federal and state legislative databases. There is no record of legislation passing last night that removes funding for public libraries.' }
  ]);
  const [input, setInput] = useState('');

  const send = () => {
    if (!input.trim()) return;
    setMessages([...messages, { role: 'user', content: input }]);
    setInput('');
    setTimeout(() => {
      setMessages(prev => [...prev, { role: 'ai', content: 'I am analyzing that right now...' }]);
    }, 500);
  };

  return (
    <Layout>
      <div className="flex justify-between items-center mb-24">
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800 }}>Investigation Workspace</h1>
          <p className="text-sm text-muted">Session #8492 - Secure Context</p>
        </div>
        <button className="btn btn-ghost btn-sm" style={{ border: 'none' }}>View Logs</button>
      </div>

      <div className="grid-3 gap-24" style={{ height: 'calc(100vh - 160px)' }}>
        <div style={{ gridColumn: 'span 2', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
            <span className="badge badge-neutral" style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 500, fontSize: 11 }}><Lock size={12} /> End-to-end encrypted session established.</span>
          </div>
          
          <div className="chat-messages" style={{ flex: 1, overflowY: 'auto', paddingRight: 16 }}>
            {messages.map((m, i) => (
              <div key={i} className={`message ${m.role}`}>
                <div className="message-avatar">
                  {m.role === 'ai' ? <Bot size={18} color="var(--primary-bright)" /> : <span style={{ fontSize: 12, fontWeight: 700 }}>{user?.username?.[0]?.toUpperCase() || 'U'}</span>}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--on-surface-variant)', marginBottom: 4, marginLeft: m.role==='user'? 'auto' : 0, textAlign: m.role==='user'?'right':'left' }}>
                    {m.role === 'ai' ? 'VeritasAI Assistant' : 'You'}
                  </div>
                  {m.special === 'claim-rating' ? (
                    <div className="card-flat" style={{ background: 'var(--surface-low)', padding: 16 }}>
                      <div className="flex items-start gap-12 mb-16">
                        <div style={{ background: '#ffdad6', color: '#ba1a1a', padding: 8, borderRadius: '50%' }}><ShieldAlert size={20} /></div>
                        <div>
                          <div style={{ fontWeight: 700, fontSize: 16 }}>Claim Rating: {m.verdict}</div>
                          <div className="text-sm text-muted">Confidence Score: {m.confidence}% based on recent legislative records.</div>
                        </div>
                      </div>
                      <p style={{ fontSize: 14, lineHeight: 1.6, marginBottom: 16 }}>{m.text}</p>
                      <div className="grid-2 gap-12">
                        <div className="card-flat" style={{ background: 'var(--surface)', padding: 12 }}>
                          <div className="text-sm font-semibold mb-4" style={{ display: 'flex', alignItems: 'center', gap: 6 }}><CheckCircle2 size={14} color="var(--success)" /> Congressional Record</div>
                          <p style={{ fontSize: 12, color: 'var(--on-surface-variant)' }}>Review of all bills passed in the last 48 hours shows no relation to library funding.</p>
                        </div>
                        <div className="card-flat" style={{ background: 'var(--surface)', padding: 12 }}>
                          <div className="text-sm font-semibold mb-4" style={{ display: 'flex', alignItems: 'center', gap: 6 }}><AlertTriangle size={14} color="var(--primary-bright)" /> AP Fact Check</div>
                          <p style={{ fontSize: 12, color: 'var(--on-surface-variant)' }}>Similar claims debunked 2 hours ago; traced to a satirical blog post.</p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="message-bubble">{m.content}</div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 'auto', paddingTop: 16 }}>
            <div className="flex gap-8 mb-12">
              <button className="platform-chip" style={{ fontSize: 12, padding: '4px 12px' }}>Check this URL</button>
              <button className="platform-chip" style={{ fontSize: 12, padding: '4px 12px' }}>Explain bias in text</button>
              <button className="platform-chip" style={{ fontSize: 12, padding: '4px 12px' }}>Verify image origin</button>
              <button className="platform-chip" style={{ fontSize: 12, padding: '4px 12px' }}>Summarize article</button>
            </div>
            <div className="flex gap-8">
              <input className="input" placeholder="Type your query or paste text/URL here..." value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()} style={{ borderRadius: 12 }} />
              <button className="btn btn-primary" onClick={send} style={{ padding: '0 20px', borderRadius: 12 }}><Send size={18} /></button>
            </div>
            <p style={{ textAlign: 'center', fontSize: 11, color: 'var(--on-surface-variant)', marginTop: 8 }}>AI can make mistakes. Consider verifying critical information independently.</p>
          </div>
        </div>

        <div style={{ borderLeft: '1px solid var(--outline-variant)', paddingLeft: 24 }}>
          <div className="flex items-center gap-8 mb-24 font-bold" style={{ fontSize: 16 }}><Bot size={20} color="var(--primary-bright)" /> Verification Tips</div>
          
          <div style={{ borderLeft: '3px solid var(--success)', paddingLeft: 16, marginBottom: 24 }}>
            <h4 style={{ fontWeight: 600, marginBottom: 8 }}>Check the Source URL</h4>
            <p className="text-sm text-muted">Scammers often use URLs that look similar to trusted news sites (e.g., .co instead of .com). Paste the URL in the chat to verify its reputation.</p>
          </div>

          <div style={{ borderLeft: '3px solid var(--tertiary)', paddingLeft: 16, marginBottom: 24 }}>
            <h4 style={{ fontWeight: 600, marginBottom: 8 }}>Look for Emotional Language</h4>
            <p className="text-sm text-muted">Disinformation is designed to trigger strong emotional responses. If an article makes you extremely angry or fearful, pause and investigate.</p>
          </div>

          <div className="card-flat" style={{ background: 'var(--surface-low)', marginTop: 32 }}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 16 }}>Current Session Context</div>
            <div className="flex justify-between items-center mb-12">
              <span className="text-sm text-muted flex items-center gap-6"><Database size={14} /> Data Sources</span>
              <span className="text-sm font-semibold" style={{ color: 'var(--primary-bright)' }}>Global News Tier 1</span>
            </div>
            <div className="flex justify-between items-center mb-12">
              <span className="text-sm text-muted flex items-center gap-6"><Filter size={14} /> Bias Filter</span>
              <span className="text-sm font-semibold" style={{ color: 'var(--success)' }}>Strict Neutral</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-muted flex items-center gap-6"><Settings size={14} /> Engine Mode</span>
              <span className="text-sm font-semibold">Deep Analysis</span>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

// Needed imports that I missed
import { Database, Filter, Settings, CheckCircle2, AlertTriangle } from 'lucide-react';
