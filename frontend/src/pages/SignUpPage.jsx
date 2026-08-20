import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, Eye, EyeOff, Heart, CheckCircle2, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

/**
 * SignUpPage Component — Warm Editorial Registration UI (Demo Layer)
 */
const SignUpPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [touched, setTouched] = useState({
    name: false,
    email: false,
    password: false,
    confirmPassword: false,
  });
  const [successBanner, setSuccessBanner] = useState(false);

  const passwordsMatch = formData.password === formData.confirmPassword;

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
    setTouched({ name: true, email: true, password: true, confirmPassword: true });

    if (
      formData.name &&
      formData.email &&
      formData.password &&
      formData.confirmPassword &&
      passwordsMatch
    ) {
      setSuccessBanner(true);

      // Trigger demo login and navigate home
      login(formData.name);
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
          maxWidth: '440px',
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
          Create an <em className="serif-italic">Account</em>
        </h1>
        <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '1.75rem' }}>
          Register to book, schedule, and track your specialist appointments
        </p>

        {/* Demo Success Banner */}
        {successBanner && (
          <div className="toast-banner" style={{ marginBottom: '1.5rem', fontSize: '0.85rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <CheckCircle2 size={16} />
              <span>Account created! Redirecting to home...</span>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ textAlign: 'left' }}>
          {/* Full Name Input */}
          <div className="form-group">
            <label className="form-label" htmlFor="name">
              Full Name *
            </label>
            <div className="input-icon-wrapper">
              <input
                type="text"
                id="name"
                name="name"
                className={`form-input ${touched.name && !formData.name ? 'invalid' : ''}`}
                placeholder="Eleanor Vance"
                value={formData.name}
                onChange={handleChange}
                onBlur={handleBlur}
                required
              />
              <User size={18} className="input-icon" />
            </div>
            {touched.name && !formData.name && (
              <span className="field-error-text">Full name is required</span>
            )}
          </div>

          {/* Email Input */}
          <div className="form-group">
            <label className="form-label" htmlFor="email">
              Email Address *
            </label>
            <div className="input-icon-wrapper">
              <input
                type="email"
                id="email"
                name="email"
                className={`form-input ${touched.email && !formData.email ? 'invalid' : ''}`}
                placeholder="eleanor@example.com"
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
                required
              />
              <Mail size={18} className="input-icon" />
            </div>
            {touched.email && !formData.email && (
              <span className="field-error-text">Valid email address is required</span>
            )}
          </div>

          {/* Password Input */}
          <div className="form-group">
            <label className="form-label" htmlFor="password">
              Password *
            </label>
            <div className="input-icon-wrapper" style={{ position: 'relative' }}>
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                name="password"
                className={`form-input ${touched.password && !formData.password ? 'invalid' : ''}`}
                placeholder="Create a password"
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

          {/* Confirm Password Input */}
          <div className="form-group">
            <label className="form-label" htmlFor="confirmPassword">
              Confirm Password *
            </label>
            <div className="input-icon-wrapper">
              <input
                type="password"
                id="confirmPassword"
                name="confirmPassword"
                className={`form-input ${touched.confirmPassword && (!formData.confirmPassword || !passwordsMatch) ? 'invalid' : ''}`}
                placeholder="Re-enter your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                onBlur={handleBlur}
                required
              />
              <Lock size={18} className="input-icon" />
            </div>
            {touched.confirmPassword && !formData.confirmPassword && (
              <span className="field-error-text">Please confirm your password</span>
            )}
            {touched.confirmPassword && formData.confirmPassword && !passwordsMatch && (
              <span className="field-error-text">Passwords do not match</span>
            )}
          </div>

          {/* Submit Button */}
          <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '1.25rem', padding: '0.9rem' }}>
            <span>Create Account</span>
            <ArrowRight size={16} />
          </button>
        </form>

        {/* Redirect Link to Sign In */}
        <div style={{ marginTop: '1.75rem', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
          Already have an account?{' '}
          <Link to="/signin" style={{ color: 'var(--primary)', fontWeight: 700, textDecoration: 'none' }}>
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;
