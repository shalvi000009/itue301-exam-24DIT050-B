import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

/**
 * ThemeToggle Component — Dark/Light mode theme toggle switch
 * Features smooth icon rotation and localStorage state synchronization.
 */
const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="theme-toggle-btn"
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
      title={`Current mode: ${theme}. Click to switch.`}
      type="button"
      style={{
        background: 'var(--bg-secondary)',
        border: '1px solid var(--border-color)',
        color: 'var(--text-primary)',
        padding: '0.45rem 0.85rem',
        borderRadius: 'var(--radius-full)',
        cursor: 'pointer',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.5rem',
        fontSize: '0.88rem',
        fontWeight: 600,
        boxShadow: 'var(--shadow-sm)',
        transition: 'all 0.3s ease',
      }}
    >
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: theme === 'dark' ? 'rotate(360deg)' : 'rotate(0deg)',
          transition: 'transform 0.4s ease',
          color: theme === 'light' ? 'var(--accent)' : '#F5B574',
        }}
      >
        {theme === 'light' ? <Sun size={18} /> : <Moon size={18} />}
      </span>
      <span>{theme === 'light' ? 'Light' : 'Dark'}</span>
    </button>
  );
};

export default ThemeToggle;
