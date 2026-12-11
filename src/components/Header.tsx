import {
  IconLogout,
  IconMenu2,
  IconMoon,
  IconSearch,
  IconSun,
  IconUser,
  IconX,
} from "@tabler/icons-react";
import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useTheme } from "@/context/ThemeContext";
import { useToast } from "@/context/ToastContext";
import CommandSearchModal from "./CommandSearchModal";

const NAV_ITEMS = [
  { to: "/", label: "Discover", end: true },
  { to: "/internships", label: "Internships" },
  { to: "/jobs", label: "Fresher Jobs" },
  { to: "/courses", label: "Courses" },
  { to: "/big-courses", label: "Placement Tracks" },
];

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const { user, isAuthenticated, logoutSession } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(prev => !prev);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function handleLogout() {
    logoutSession();
    showToast("Signed out successfully", "success");
    setMobileOpen(false);
    navigate("/login");
  }

  return (
    <>
      {/* Tier 1: Executive Utility Strip */}
      <div className="em-utility-bar em-desktop-only">
        <div className="em-container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span>300K+ Hiring Partners · 21M+ Students · Verified Opportunities</span>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              style={{
                background: "transparent",
                border: 0,
                color: "inherit",
                fontSize: "inherit",
                fontWeight: 700,
                cursor: "pointer",
                display: "inline-flex",
                alignItems: "center",
                gap: 5,
              }}>
              <IconSearch size={13} /> Quick Search (⌘K)
            </button>
            <span>Theme: {theme === "light" ? "Light" : "Dark"}</span>
          </div>
        </div>
      </div>

      {/* Tier 2: Main Structured Navigation */}
      <header className="em-header">
        <div className="em-container em-header-inner">
          <Link to="/" className="em-wordmark" aria-label="Internships Home">
            <span className="em-wordmark-badge" aria-hidden="true">IN</span>
            <span>
              INTERNSHIPS<span style={{ color: "var(--em-accent)" }}>.</span>
            </span>
          </Link>

          <nav className="em-nav em-desktop-only" aria-label="Primary navigation">
            {NAV_ITEMS.map(item => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `em-nav-link${isActive ? " active" : ""}`
                }>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <button
              type="button"
              className="em-icon-btn em-mobile-only"
              onClick={() => setSearchOpen(true)}
              aria-label="Search">
              <IconSearch size={17} />
            </button>

            <button
              type="button"
              className="em-icon-btn"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
              title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}>
              {theme === "light" ? <IconMoon size={17} /> : <IconSun size={17} />}
            </button>

            <div className="em-desktop-only" style={{ display: "flex", alignItems: "center", gap: 8 }}>
              {isAuthenticated ? (
                <>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 7,
                      padding: "6px 12px",
                      borderRadius: 6,
                      border: "1px solid var(--em-border)",
                      background: "var(--em-surface-alt)",
                      fontSize: 13,
                      fontWeight: 600,
                    }}>
                    <IconUser size={15} style={{ color: "var(--em-accent)" }} />
                    {user?.username}
                  </span>
                  <button
                    type="button"
                    className="em-icon-btn"
                    onClick={handleLogout}
                    aria-label="Sign out"
                    title="Sign out">
                    <IconLogout size={17} />
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="em-btn em-btn-outline">
                    Sign In
                  </Link>
                  <Link to="/register" className="em-btn em-btn-accent">
                    Register
                  </Link>
                </>
              )}
            </div>

            <button
              type="button"
              className="em-icon-btn em-mobile-only"
              onClick={() => setMobileOpen(v => !v)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}>
              {mobileOpen ? <IconX size={19} /> : <IconMenu2 size={19} />}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div
          className="em-mobile-only"
          style={{
            background: "var(--em-surface)",
            borderBottom: "1px solid var(--em-border)",
            padding: 16,
          }}>
          <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 10 }}>
            {NAV_ITEMS.map(item => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                style={({ isActive }) => ({
                  padding: "8px 10px",
                  borderRadius: 6,
                  fontWeight: 600,
                  background: isActive ? "var(--em-accent-soft)" : "transparent",
                  color: isActive ? "var(--em-accent)" : "var(--em-text)",
                })}>
                {item.label}
              </NavLink>
            ))}
            <div style={{ borderTop: "1px solid var(--em-border)", paddingTop: 12, display: "flex", gap: 10 }}>
              {isAuthenticated ? (
                <button type="button" className="em-btn em-btn-outline" onClick={handleLogout} style={{ width: "100%" }}>
                  <IconLogout size={16} /> Sign Out ({user?.username})
                </button>
              ) : (
                <>
                  <Link to="/login" className="em-btn em-btn-outline" onClick={() => setMobileOpen(false)} style={{ flex: 1 }}>
                    Sign In
                  </Link>
                  <Link to="/register" className="em-btn em-btn-accent" onClick={() => setMobileOpen(false)} style={{ flex: 1 }}>
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      <CommandSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
