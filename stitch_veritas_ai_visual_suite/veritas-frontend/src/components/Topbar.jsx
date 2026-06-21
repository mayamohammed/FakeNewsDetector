import { Bell, Search } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Topbar() {
  const { user } = useAuth();
  return (
    <header className="topbar">
      <span className="topbar-brand">VeritasAI</span>
      <div className="search-bar">
        <Search size={14} style={{ color: 'var(--outline)' }} />
        <input placeholder="Search analyses, sources..." />
      </div>
      <div className="topbar-actions">
        <div style={{ position: 'relative', cursor: 'pointer' }}>
          <Bell size={20} style={{ color: 'var(--on-surface-variant)' }} />
          <span style={{ position: 'absolute', top: -4, right: -4, width: 8, height: 8, background: '#ba1a1a', borderRadius: '50%', border: '1.5px solid white' }} />
        </div>
        <div className="avatar">{user?.username?.[0]?.toUpperCase()}</div>
      </div>
    </header>
  );
}
