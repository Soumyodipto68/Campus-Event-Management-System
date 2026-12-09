import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { Icon } from './Icon'

const studentLinks = [
  { to: '/', label: 'Overview', icon: 'home' as const, end: true },
  { to: '/events', label: 'Explore events', icon: 'calendar' as const },
  { to: '/registrations', label: 'My registrations', icon: 'ticket' as const },
]

const adminLinks = [
  { to: '/admin', label: 'Manage events', icon: 'grid' as const },
]

function pageTitle(pathname: string) {
  if (pathname === '/') return 'Overview'
  if (pathname === '/events') return 'Explore events'
  if (pathname === '/registrations') return 'My registrations'
  if (pathname.startsWith('/admin')) return 'Manage events'
  if (pathname.startsWith('/register')) return 'Event registration'
  return 'Event details'
}

export function AppLayout() {
  const location = useLocation()
  const title = pageTitle(location.pathname)

  return (
    <div className="app-shell min-h-screen bg-[#f7f8f6]">
      <aside className="sidebar">
        <NavLink to="/" className="brand">
          <span className="brand-mark"><Icon name="spark" size={21} /></span>
          <span>campus<span className="brand-light">ly</span></span>
        </NavLink>
        <div className="sidebar-section-label">MENU</div>
        <nav className="side-nav" aria-label="Student navigation">
          {studentLinks.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              <Icon name={item.icon} size={19} /><span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-section-label admin-label">ADMIN</div>
        <nav className="side-nav" aria-label="Administrator navigation">
          {adminLinks.map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              <Icon name={item.icon} size={19} /><span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-spacer" />
        <div className="sidebar-help">
          <div className="help-spark"><Icon name="spark" size={18} /></div>
          <strong>Make campus<br />memorable.</strong>
          <p>Find your people. Try something new.</p>
          <NavLink to="/events">Explore events <Icon name="arrow" size={14} /></NavLink>
        </div>
        <div className="profile-card">
          <div className="avatar">JD</div>
          <div><strong>Jamie Davis</strong><span>Student account</span></div>
          <button type="button" className="icon-button profile-menu" aria-label="Account options"><span>···</span></button>
        </div>
      </aside>

      <div className="main-column">
        <header className="topbar">
          <div className="mobile-brand"><span className="brand-mark"><Icon name="spark" size={19} /></span>campus<span className="brand-light">ly</span></div>
          <div className="breadcrumb"><span>Workspace</span><Icon name="chevron" size={14} /><strong>{title}</strong></div>
          <div className="topbar-right">
            <span className="term-badge"><span /> Fall semester</span>
            <button type="button" className="icon-button notification-button" aria-label="Notifications"><Icon name="bell" size={18} /><i /></button>
            <div className="avatar top-avatar">JD</div>
          </div>
        </header>
        <main className="page-content"><Outlet /></main>
        <footer className="site-footer"><span>© 2026 Campusly</span><span>Made for campus life <span className="footer-heart">♥</span></span></footer>
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {[...studentLinks, { to: '/admin', label: 'Admin', icon: 'grid' as const }].map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => `mobile-nav-link${isActive ? ' active' : ''}`}>
              <Icon name={item.icon} size={19} /><span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  )
}
