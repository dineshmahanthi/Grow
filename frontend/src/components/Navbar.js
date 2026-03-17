import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navLinks = [
  { path: '/', label: '🏠 Dashboard' },
  { path: '/job-analysis', label: '🔍 Job Analysis' },
  { path: '/skill-gap', label: '📊 Skill Gap' },
  { path: '/roadmap', label: '🗺️ Roadmap' },
  { path: '/resources', label: '📚 Resources' },
  { path: '/tips', label: '💡 Tips' },
  { path: '/career-assistant', label: '🤖 Career Assistant' },
  { path: '/placement', label: '📅 Placement' },
];

const styles = {
  nav: {
    background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
    boxShadow: '0 2px 12px rgba(99,102,241,0.3)',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
  },
  inner: {
    maxWidth: 1200,
    margin: '0 auto',
    padding: '0 20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 64,
  },
  logo: {
    fontSize: 20,
    fontWeight: 700,
    color: '#fff',
    letterSpacing: '-0.3px',
  },
  desktopLinks: {
    display: 'flex',
    gap: 4,
    alignItems: 'center',
  },
  link: (active) => ({
    color: active ? '#fff' : 'rgba(255,255,255,0.75)',
    fontWeight: active ? 600 : 400,
    fontSize: 13,
    padding: '6px 10px',
    borderRadius: 8,
    background: active ? 'rgba(255,255,255,0.2)' : 'transparent',
    transition: 'all 0.2s',
    whiteSpace: 'nowrap',
  }),
  right: {
    display: 'flex',
    alignItems: 'center',
    gap: 12,
  },
  userBadge: {
    background: 'rgba(255,255,255,0.15)',
    color: '#fff',
    padding: '6px 12px',
    borderRadius: 20,
    fontSize: 13,
    fontWeight: 500,
  },
  logoutBtn: {
    background: 'rgba(255,255,255,0.2)',
    color: '#fff',
    border: '1px solid rgba(255,255,255,0.3)',
    borderRadius: 8,
    padding: '6px 14px',
    fontSize: 13,
    fontWeight: 500,
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  hamburger: {
    display: 'none',
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
    padding: 4,
    color: '#fff',
    fontSize: 24,
  },
  mobileMenu: {
    background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
    borderTop: '1px solid rgba(255,255,255,0.15)',
    padding: '12px 20px',
  },
  mobileLink: (active) => ({
    display: 'block',
    color: active ? '#fff' : 'rgba(255,255,255,0.8)',
    fontWeight: active ? 600 : 400,
    fontSize: 14,
    padding: '10px 12px',
    borderRadius: 8,
    background: active ? 'rgba(255,255,255,0.2)' : 'transparent',
    marginBottom: 4,
  }),
};

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.inner}>
        <Link to="/" style={styles.logo}>🎓 Learn &amp; Grow AI</Link>

        {/* Desktop links */}
        <div style={styles.desktopLinks} className="desktop-nav">
          {navLinks.map(({ path, label }) => (
            <Link
              key={path}
              to={path}
              style={styles.link(location.pathname === path)}
            >
              {label}
            </Link>
          ))}
        </div>

        <div style={styles.right}>
          {user && (
            <span style={styles.userBadge}>👤 {user.name?.split(' ')[0]}</span>
          )}
          <button style={styles.logoutBtn} onClick={handleLogout}>
            Logout
          </button>
          <button
            style={{ ...styles.hamburger, display: 'flex' }}
            className="hamburger-btn"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div style={styles.mobileMenu}>
          {navLinks.map(({ path, label }) => (
            <Link
              key={path}
              to={path}
              style={styles.mobileLink(location.pathname === path)}
              onClick={() => setMobileOpen(false)}
            >
              {label}
            </Link>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
        }
        @media (min-width: 901px) {
          .hamburger-btn { display: none !important; }
        }
      `}</style>
    </nav>
  );
}
