import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Eye, EyeOff, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { signup } from '../api/veritasApi';

export default function SignUp() {
  const [form, setForm] = useState({ username: '', email: '', password: '', confirm: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const strength = form.password.length === 0 ? 0 : form.password.length < 6 ? 33 : form.password.length < 10 ? 66 : 100;
  const strengthColor = strength < 40 ? '#ba1a1a' : strength < 70 ? '#a03100' : '#006b5c';

  const handle = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) { setError('Passwords do not match'); return; }
    setLoading(true); setError('');
    try {
      const r = await signup({ username: form.username, email: form.email, password: form.password });
      loginUser(r.data.token, r.data.username);
      navigate('/home');
    } catch (err) {
      setError(err.response?.data?.detail || 'Signup failed');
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
            <div style={{ width: 220, height: 180, background: 'linear-gradient(135deg, #65fade22, #004dcd22)', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Shield size={80} color="var(--primary-bright)" strokeWidth={1} opacity={0.5} />
            </div>
          </div>
          <div className="auth-tagline">
            <h2>Establish Absolute Truth.</h2>
            <p>Join VeritasAI to access systematic, impartial analysis tools designed to cut through information noise with clinical precision.</p>
          </div>
        </div>
        <div className="auth-right">
          <div className="auth-logo-icon" style={{ marginBottom: 20 }}><Shield size={18} color="var(--primary-bright)" /></div>
          <h1 className="auth-title">Create an Account</h1>
          <p className="auth-subtitle">Start your journey towards verified intelligence.</p>
          <form onSubmit={handle}>
            <div className="input-group">
              <label className="input-label">Username</label>
              <div className="input-icon">
                <User className="icon" size={16} />
                <input className="input" placeholder="johndoe_analyst"
                  value={form.username} onChange={e => setForm({ ...form, username: e.target.value })} required />
              </div>
            </div>
            <div className="input-group">
              <label className="input-label">Email Address</label>
              <div className="input-icon">
                <Mail className="icon" size={16} />
                <input className="input" type="email" placeholder="name@organization.com"
                  value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
              </div>
            </div>
            <div className="input-group">
              <label className="input-label">Password</label>
              <div className="input-icon">
                <Lock className="icon" size={16} />
                <input className="input" type={showPw ? 'text' : 'password'} placeholder="••••••••"
                  style={{ paddingRight: 40 }} value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })} required />
                <span onClick={() => setShowPw(!showPw)} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', cursor: 'pointer', color: 'var(--outline)' }}>
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </span>
              </div>
              <div className="password-strength mt-8">
                <div className="password-strength-fill" style={{ width: `${strength}%`, background: strengthColor }} />
              </div>
              <div style={{ fontSize: 11, color: strengthColor, marginTop: 4 }}>
                {strength === 0 ? '' : strength < 40 ? 'Weak' : strength < 70 ? 'Medium' : 'Strong'}
              </div>
            </div>
            <div className="input-group">
              <label className="input-label">Confirm Password</label>
              <div className="input-icon">
                <Lock className="icon" size={16} />
                <input className="input" type="password" placeholder="••••••••"
                  value={form.confirm} onChange={e => setForm({ ...form, confirm: e.target.value })} required />
              </div>
            </div>
            {error && <div style={{ color: 'var(--error)', fontSize: 13, marginBottom: 12 }}>{error}</div>}
            <button className="btn btn-primary w-full btn-lg" type="submit" disabled={loading}>
              {loading ? 'Creating...' : 'Create Account →'}
            </button>
            <p style={{ textAlign: 'center', fontSize: 13, marginTop: 16, color: 'var(--on-surface-variant)' }}>
              Already have an account?{' '}
              <Link to="/login" style={{ color: 'var(--primary-bright)', fontWeight: 600, textDecoration: 'none' }}>Sign in here</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
