import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../auth/useAuth";
import { Icon } from "./Icon";

const studentLinks = [
  { to: "/", label: "Overview", icon: "home" as const, end: true },
  { to: "/events", label: "Explore events", icon: "calendar" as const },
  { to: "/registrations", label: "My registrations", icon: "ticket" as const },
];

function pageTitle(pathname: string) {
  if (pathname === "/") return "Overview";
  if (pathname === "/events") return "Explore events";
  if (pathname === "/registrations") return "My registrations";
  if (pathname.startsWith("/admin")) return "Manage events";
  if (pathname.startsWith("/register")) return "Event registration";
  return "Event details";
}

export function AppLayout() {
  const location = useLocation();
  const { user, signOut } = useAuth();
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    const savedTheme = window.localStorage.getItem("campusly-theme");
    if (savedTheme === "light" || savedTheme === "dark") return savedTheme;
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  });
  const title = pageTitle(location.pathname);
  const initials =
    user?.name
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? "")
      .join("") ?? "";
  const navigationLinks =
    user?.role === "admin"
      ? [
          ...studentLinks,
          { to: "/admin", label: "Manage events", icon: "grid" as const },
        ]
      : studentLinks;

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("campusly-theme", theme);
  }, [theme]);

  const toggleTheme = () =>
    setTheme((currentTheme) =>
      currentTheme === "light" ? "dark" : "light",
    );

  return (
    <div className="app-shell min-h-screen bg-[#f7f8f6]">
      <aside className="sidebar">
        <NavLink to="/" className="brand">
          <span className="brand-mark">
            <Icon name="spark" size={21} />
          </span>
          <span>
            campus<span className="brand-light">ly</span>
          </span>
        </NavLink>
        <div className="sidebar-section-label">MENU</div>
        <nav className="side-nav" aria-label="Student navigation">
          {studentLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `nav-link${isActive ? " active" : ""}`
              }
            >
              <Icon name={item.icon} size={19} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
        {user?.role === "admin" && (
          <>
            <div className="sidebar-section-label admin-label">ADMIN</div>
            <nav className="side-nav" aria-label="Administrator navigation">
              <NavLink
                to="/admin"
                className={({ isActive }) =>
                  `nav-link${isActive ? " active" : ""}`
                }
              >
                <Icon name="grid" size={19} />
                <span>Manage events</span>
              </NavLink>
            </nav>
          </>
        )}
        <div className="sidebar-spacer" />
        <div className="sidebar-help">
          <div className="help-spark">
            <Icon name="spark" size={18} />
          </div>
          <strong>
            Make campus
            <br />
            memorable.
          </strong>
          <p>Find your people. Try something new.</p>
          <NavLink to="/events">
            Explore events <Icon name="arrow" size={14} />
          </NavLink>
        </div>
        <div className="profile-card">
          <div className="avatar">{initials}</div>
          <div>
            <strong>{user?.name}</strong>
            <span>
              {user?.role === "admin" ? "Administrator" : "Student account"}
            </span>
          </div>
          <button type="button" className="profile-signout" onClick={signOut}>
            Sign out
          </button>
        </div>
      </aside>

      <div className="main-column">
        <header className="topbar">
          <div className="mobile-brand">
            <span className="brand-mark">
              <Icon name="spark" size={19} />
            </span>
            campus<span className="brand-light">ly</span>
          </div>
          <div className="breadcrumb">
            <span>Workspace</span>
            <Icon name="chevron" size={14} />
            <strong>{title}</strong>
          </div>
          <div className="topbar-right">
            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
              aria-pressed={theme === "dark"}
              title={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
            >
              <Icon name={theme === "light" ? "moon" : "sun"} size={17} />
            </button>
            <span className="term-badge">
              <span /> Fall semester
            </span>
            <button
              type="button"
              className="top-signout"
              onClick={signOut}
              aria-label="Sign out"
              title="Sign out"
            >
              <Icon name="logout" size={17} />
            </button>
            <div className="avatar top-avatar">{initials}</div>
          </div>
        </header>
        <main className="page-content">
          <Outlet />
        </main>
        <footer className="site-footer">
          <span>© 2026 Campusly</span>
          <span>
            Made for campus life <span className="footer-heart">♥</span>
          </span>
        </footer>
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {navigationLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `mobile-nav-link${isActive ? " active" : ""}`
              }
            >
              <Icon name={item.icon} size={19} />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  );
}
