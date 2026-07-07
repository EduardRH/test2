import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav style={styles.navbar}>
      <div style={styles.navContainer}>
        <div style={styles.logo}>
          <span style={styles.logoEmoji}>💎</span>
          <span style={styles.logoText}>Portal GraphQL</span>
        </div>
        <div style={styles.navLinks}>
          <NavLink
            to="/"
            style={({ isActive }) => ({
              ...styles.link,
              ...(isActive ? styles.activeLink : {}),
            })}
          >
            Registrar Usuario
          </NavLink>
          <NavLink
            to="/usuarios"
            style={({ isActive }) => ({
              ...styles.link,
              ...(isActive ? styles.activeLink : {}),
            })}
          >
            Base de Datos
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

const styles = {
  navbar: {
    background: 'rgba(18, 24, 38, 0.75)',
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
    position: 'sticky',
    top: 0,
    zIndex: 100,
    padding: '16px 20px',
  },
  navContainer: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  logoEmoji: {
    fontSize: '1.4rem',
  },
  logoText: {
    fontFamily: 'var(--font-heading)',
    fontSize: '1.25rem',
    fontWeight: 700,
    background: 'linear-gradient(135deg, #a5b4fc 0%, #6366f1 50%, #06b6d4 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    letterSpacing: '-0.02em',
  },
  navLinks: {
    display: 'flex',
    gap: '12px',
  },
  link: {
    color: 'var(--text-secondary)',
    textDecoration: 'none',
    fontFamily: 'var(--font-heading)',
    fontSize: '0.9rem',
    fontWeight: 600,
    padding: '8px 16px',
    borderRadius: '8px',
    transition: 'var(--transition)',
    border: '1px solid transparent',
  },
  activeLink: {
    color: 'var(--text-primary)',
    background: 'rgba(99, 102, 241, 0.12)',
    borderColor: 'rgba(99, 102, 241, 0.25)',
    boxShadow: '0 0 12px rgba(99, 102, 241, 0.1)',
  },
};
