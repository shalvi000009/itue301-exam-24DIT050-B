import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, Heart, CheckCircle2, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

/**
 * SignInPage Component — Warm Editorial Authentication UI (Demo Layer)
 */
const SignInPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [touched, setTouched] = useState({ email: false, password: false });
  const [successBanner, setSuccessBanner] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({ email: true, password: true });

    if (formData.email && formData.password) {
      // Derive a friendly user name from email string (e.g. "eleanor" from "eleanor@example.com")
      const rawName = formData.email.split('@')[0];
      const derivedName = rawName.charAt(0).toUpperCase() + rawName.slice(1);

      setSuccessBanner(true);

      // Trigger demo login and navigate to home after 1 second
      login(derivedName);
      setTimeout(() => {
        navigate('/');
      }, 800);
    }
  };

  return (
    <div
      className="page-entrance"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem 1rem',
        minHeight: 'calc(100vh - 160px)',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '420px',
          backgroundColor: 'var(--bg-card)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-lg)',
          padding: '2.5rem 2rem',
          boxShadow: 'var(--shadow-md)',
          textAlign: 'center',
        }}
      >
        {/* Hospital Logo Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
          <div
            style={{
              width: '36px',
              height: '36px',
              borderRadius: 'var(--radius-sm)',
              backgroundColor: 'var(--primary)',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Heart size={20} fill="currentColor" />
          </div>
          <span style={{ fontFamily: "'Fraunces', serif", fontSize: '1.35rem', fontWeight: 700, color: 'var(--text-primary)' }}>
            MedCare <span style={{ color: 'var(--primary)', fontStyle: 'italic' }}>Plus</span>
          </span>
        </div>

        <h1 style={{ fontSize: '1.75rem', color: 'var(--text-primary)', marginBottom: '0.4rem' }}>
          Welcome <em className="serif-italic">Back</em>
        </h1>
        <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '1.75rem' }}>
          Sign in to manage your medical appointments and prescriptions
        </p>

        {/* Demo Success Banner */}
        {successBanner && (
          <div className="toast-banner" style={{ marginBottom: '1.5rem', fontSize: '0.85rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CheckCircle2 size={16} />
              <span>Signed in! Redirecting to home...</span>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ textAlign: 'left' }}>
          {/* Email Input */}
          <div className="form-group">
            <label className="form-label" htmlFor="email">
              Email Address
            </label>
            <div className="input-icon-wrapper">
              <input
                type="email"
                id="email"
                name="email"
                className={`form-input ${touched.email && !formData.email ? 'invalid' : ''}`}
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
                required
              />
              <Mail size={18} className="input-icon" />
            </div>
            {touched.email && !formData.email && (
              <span className="field-error-text">Email address is required</span>
            )}
          </div>

          {/* Password Input */}
          <div className="form-group">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label className="form-label" htmlFor="password">
                Password
              </label>
              <a
                href="#forgot"
                onClick={(e) => e.preventDefault()}
                style={{ fontSize: '0.78rem', color: 'var(--primary)', textDecoration: 'none', fontWeight: 600 }}
              >
                Forgot password?
              </a>
            </div>
            <div className="input-icon-wrapper" style={{ position: 'relative' }}>
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                name="password"
                className={`form-input ${touched.password && !formData.password ? 'invalid' : ''}`}
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                onBlur={handleBlur}
                required
                style={{ paddingRight: '2.5rem' }}
              />
              <Lock size={18} className="input-icon" />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '0.85rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  color: 'var(--text-muted)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                }}
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {touched.password && !formData.password && (
              <span className="field-error-text">Password is required</span>
            )}
          </div>

          {/* Submit Button */}
          <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '1.25rem', padding: '0.9rem' }}>
            <span>Sign In</span>
            <ArrowRight size={16} />
          </button>
        </form>

        {/* Divider */}
        <div style={{ display: 'flex', alignItems: 'center', margin: '1.5rem 0', gap: '0.75rem' }}>
          <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--border-color)' }} />
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>or</span>
          <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--border-color)' }} />
        </div>

        {/* Placeholder Social Sign In Button */}
        <button
          type="button"
          disabled
          style={{
            width: '100%',
            padding: '0.75rem',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-color)',
            backgroundColor: 'var(--bg-primary)',
            color: 'var(--text-muted)',
            fontSize: '0.88rem',
            fontWeight: 500,
            cursor: 'not-allowed',
            opacity: 0.7,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
            marginBottom: '1.5rem',
          }}
        >
          <span>Continue with Google (Demo)</span>
        </button>

        {/* Redirect Link to Sign Up */}
        <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
          Don't have an account?{' '}
          <Link to="/signup" style={{ color: 'var(--primary)', fontWeight: 700, textDecoration: 'none' }}>
            Sign Up
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SignInPage;
