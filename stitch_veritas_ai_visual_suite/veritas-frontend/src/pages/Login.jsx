import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { login } from '../api/veritasApi';

export default function Login() {
  const [form, setForm] = useState({ username: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const handle = async (e) => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      const r = await login(form);
      loginUser(r.data.token, r.data.username);
      navigate('/home');
    } catch (err) {
      setError(err.response?.data?.detail || 'Invalid credentials');
    } finally { setLoading(false); }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-left">
          <div className="auth-logo">
            <div className="auth-logo-icon"><Shield size={20} color="var(--primary-bright)" /></div>
            <span className="auth-logo-name">VeritasAI</span>
          </div>
          <div className="auth-illustration">
            <div style={{ width: 180, height: 180, background: 'var(--surface-container)', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Shield size={80} color="var(--outline-variant)" strokeWidth={1} />
            </div>
          </div>
          <div className="auth-chip"><Shield size={12} /> Systematic Integrity</div>
          <div className="auth-tagline">
            <h2>Definitive truth in a chaotic landscape.</h2>
            <p>Secure access to the analysis engine. Authenticate to manage verifications, analyze text, and review reports.</p>
          </div>
        </div>
        <div className="auth-right">
          <div className="system-status">
            <div className="status-dot" /> System Online
          </div>
          <h1 className="auth-title">Sign In</h1>
          <p className="auth-subtitle">Access your verification dashboard.</p>
          <form onSubmit={handle}>
            <div className="input-group">
              <label className="input-label">Work Email / Username</label>
              <div className="input-icon">
                <Mail className="icon" size={16} />
                <input className="input" placeholder="analyst@organization.com"
                  value={form.username} onChange={e => setForm({ ...form, username: e.target.value })} required />
              </div>
            </div>
            <div className="input-group">
              <div className="flex justify-between items-center mb-8">
                <label className="input-label" style={{ margin: 0 }}>Password</label>
                <span style={{ fontSize: 12, color: 'var(--primary-bright)', cursor: 'pointer' }}>Forgot password?</span>
              </div>
              <div className="input-icon">
                <Lock className="icon" size={16} />
                <input className="input" type={showPw ? 'text' : 'password'} placeholder="••••••••"
                  style={{ paddingRight: 40 }} value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })} required />
                <span onClick={() => setShowPw(!showPw)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', cursor: 'pointer', color: 'var(--outline)' }}>
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </span>
              </div>
            </div>
            {error && <div style={{ color: 'var(--error)', fontSize: 13, marginBottom: 12 }}>{error}</div>}
            <button className="btn btn-primary w-full btn-lg" type="submit" disabled={loading}>
              {loading ? 'Authenticating...' : 'Authenticate →'}
            </button>
            <p style={{ textAlign: 'center', fontSize: 13, marginTop: 16, color: 'var(--on-surface-variant)' }}>
              Don't have access?{' '}
              <Link to="/signup" style={{ color: 'var(--primary-bright)', fontWeight: 600, textDecoration: 'none' }}>Request Account</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
