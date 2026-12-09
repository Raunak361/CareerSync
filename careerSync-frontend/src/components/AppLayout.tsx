import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { BriefcaseBusiness, Building2, UserRound, LogOut } from 'lucide-react';
import { useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

const links = [
  { to: '/companies', label: 'Companies', icon: Building2 },
  { to: '/opportunities', label: 'Opportunities', icon: BriefcaseBusiness },
  { to: '/profile', label: 'Profile', icon: UserRound },
];

export default function AppLayout() {
  const { logout, userName } = useAuth();
  const location = useLocation();
  const current = links.find((l) => location.pathname.startsWith(l.to)) ?? links[1];
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'auto' }); }, [location.pathname]);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark"><BriefcaseBusiness size={18} /></span>
          <span>Career<span className="brand-accent">Sync</span></span>
        </div>
        <nav aria-label="Main">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <Icon size={18} /><span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          {userName && <div className="sidebar-user"><span className="sidebar-user-avatar">{userName[0].toUpperCase()}</span><span className="truncate">{userName}</span></div>}
          <button className="nav-link" onClick={logout}><LogOut size={18} /><span>Sign out</span></button>
        </div>
      </aside>
      <main className="main-area">
        <header className="topbar">
          <div className="topbar-brand">
            <span className="brand-mark"><BriefcaseBusiness size={17} /></span>
            <span>Career<span className="brand-accent">Sync</span></span>
          </div>
          <h1>{current.label}</h1>
          <span className="topbar-user">{userName || 'Your workspace'}</span>
        </header>
        <section className="page-content"><Outlet /></section>
      </main>
      <nav className="mobile-tabbar" aria-label="Primary navigation">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} className={({ isActive }) => `mobile-tab ${isActive ? 'active' : ''}`}>
            <Icon size={21} strokeWidth={2.1} /><span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
