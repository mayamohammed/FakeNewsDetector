import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Home, BarChart2, FileText, Image, Video,
  Share2, Bot, Info, Plus, LogOut
} from 'lucide-react';

const links = [
  { to: '/home', label: 'Home', icon: Home },
  { to: '/dashboard', label: 'Dashboard', icon: BarChart2 },
  { to: '/analyze', label: 'Analyze Text', icon: FileText },
  { to: '/image', label: 'Image Verification', icon: Image },
  { to: '/video', label: 'Video Analysis', icon: Video },
  { to: '/social', label: 'Social Analysis', icon: Share2 },
  { to: '/assistant', label: 'AI Assistant', icon: Bot },
  { to: '/about', label: 'About', icon: Info },
];

export default function Sidebar() {
  const { user, logoutUser } = useAuth();
  const navigate = useNavigate();

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">VeritasAI</div>
      <div className="sidebar-engine">
        <div className="sidebar-engine-title">Analysis Engine</div>
        <div className="sidebar-engine-sub">v2.4.0 Active</div>
      </div>
      <button className="btn-new" onClick={() => navigate('/analyze')}>
        <Plus size={16} /> New Analysis
      </button>
      <nav style={{ flex: 1 }}>
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to} to={to}
            className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
          >
            <Icon className="nav-icon" size={16} />
            {label}
          </NavLink>
        ))}
      </nav>
      <div style={{ borderTop: '1px solid var(--outline-variant)', paddingTop: 16, marginTop: 16 }}>
        <div className="nav-item" style={{ justifyContent: 'space-between' }}>
          <div className="flex items-center gap-8">
            <div className="avatar" style={{ width: 28, height: 28, fontSize: 11 }}>
              {user?.username?.[0]?.toUpperCase()}
            </div>
            <span style={{ fontSize: 12 }}>{user?.username}</span>
          </div>
          <LogOut size={14} style={{ cursor: 'pointer', color: 'var(--outline)' }} onClick={logoutUser} />
        </div>
        <div className="flex items-center gap-4" style={{ padding: '8px 12px' }}>
          <div className="status-dot" />
          <span style={{ fontSize: 11, color: 'var(--on-surface-variant)' }}>Online & Encrypted</span>
        </div>
      </div>
    </aside>
  );
}
