import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Stethoscope, Calendar, Heart, LogIn, UserPlus, LogOut, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from './ThemeToggle';

/**
 * Navbar Component — Warm Editorial Healthcare Navigation Bar with Shared Auth State
 */
const Navbar = () => {
  const location = useLocation();
  const { isLoggedIn, userName, logout } = useAuth();

  const isActive = (path) => location.pathname === path;

  // Get user initial for avatar circle
  const initial = userName ? userName.charAt(0).toUpperCase() : 'U';

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        backgroundColor: 'var(--nav-bg)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border-color)',
        transition: 'background-color 0.3s ease, border-color 0.3s ease',
      }}
    >
      <div
        style={{
          maxWidth: '1120px',
          margin: '0 auto',
          padding: '0.9rem 1.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Hospital Branding / Logo */}
        <Link
          to="/"
          style={{
            textDecoration: 'none',
            display: 'flex',
            alignItems: 'center',
            gap: '0.65rem',
          }}
        >
          <div
            style={{
              width: '38px',
              height: '38px',
              borderRadius: 'var(--radius-sm)',
              backgroundColor: 'var(--primary)',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 3px 8px rgba(63, 109, 94, 0.3)',
            }}
          >
            <Heart size={20} fill="currentColor" />
          </div>
          <span
            style={{
              fontFamily: "'Fraunces', Georgia, serif",
              fontSize: '1.35rem',
              fontWeight: 700,
              color: 'var(--text-primary)',
              letterSpacing: '-0.02em',
            }}
          >
            MedCare <span style={{ color: 'var(--primary)', fontStyle: 'italic', fontWeight: 600 }}>Plus</span>
          </span>
        </Link>

        {/* Navigation Links & Shared Auth Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <nav style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Link
              to="/"
              style={{
                textDecoration: 'none',
                padding: '0.5rem 0.8rem',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.9rem',
                fontWeight: isActive('/') ? 600 : 500,
                color: isActive('/') ? 'var(--primary)' : 'var(--text-secondary)',
                backgroundColor: isActive('/') ? 'var(--primary-light)' : 'transparent',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                transition: 'all 0.2s ease',
              }}
            >
              <Home size={16} />
              <span>Home</span>
            </Link>

            <Link
              to="/doctors"
              style={{
                textDecoration: 'none',
                padding: '0.5rem 0.8rem',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.9rem',
                fontWeight: isActive('/doctors') ? 600 : 500,
                color: isActive('/doctors') ? 'var(--primary)' : 'var(--text-secondary)',
                backgroundColor: isActive('/doctors') ? 'var(--primary-light)' : 'transparent',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                transition: 'all 0.2s ease',
              }}
            >
              <Stethoscope size={16} />
              <span>Doctors</span>
            </Link>

            <Link
              to="/booking"
              style={{
                textDecoration: 'none',
                padding: '0.5rem 0.8rem',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.9rem',
                fontWeight: isActive('/booking') ? 600 : 500,
                color: isActive('/booking') ? 'var(--primary)' : 'var(--text-secondary)',
                backgroundColor: isActive('/booking') ? 'var(--primary-light)' : 'transparent',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                transition: 'all 0.2s ease',
              }}
            >
              <Calendar size={16} />
              <span>Booking</span>
            </Link>
          </nav>

          {/* Conditional Auth Actions Container */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', paddingLeft: '0.5rem', borderLeft: '1px solid var(--border-color)' }}>
            {!isLoggedIn ? (
              // Logged-Out Actions: Sign In & Sign Up
              <>
                <Link
                  to="/signin"
                  style={{
                    textDecoration: 'none',
                    fontSize: '0.9rem',
                    fontWeight: 600,
                    color: isActive('/signin') ? 'var(--primary)' : 'var(--text-primary)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                  }}
                >
                  <LogIn size={15} />
                  <span>Sign In</span>
                </Link>

                <Link
                  to="/signup"
                  style={{
                    textDecoration: 'none',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    color: '#FFFFFF',
                    backgroundColor: 'var(--primary)',
                    padding: '0.45rem 0.9rem',
                    borderRadius: 'var(--radius-sm)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    boxShadow: '0 2px 6px rgba(63, 109, 94, 0.25)',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <UserPlus size={15} />
                  <span>Sign Up</span>
                </Link>
              </>
            ) : (
              // Logged-In User Chip & Log Out Action
              <>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    padding: '0.3rem 0.65rem',
                    borderRadius: 'var(--radius-full)',
                    backgroundColor: 'var(--primary-light)',
                    color: 'var(--primary)',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                  }}
                >
                  <div
                    style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '50%',
                      backgroundColor: 'var(--primary)',
                      color: '#FFFFFF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 700,
                      fontSize: '0.75rem',
                    }}
                  >
                    {initial}
                  </div>
                  <span>{userName}</span>
                </div>

                <button
                  onClick={logout}
                  type="button"
                  title="Log Out"
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.3rem',
                    fontSize: '0.85rem',
                    fontWeight: 500,
                    padding: '0.3rem 0.5rem',
                    borderRadius: 'var(--radius-sm)',
                    transition: 'color 0.2s ease',
                  }}
                >
                  <LogOut size={15} />
                  <span>Log Out</span>
                </button>
              </>
            )}
          </div>

          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
