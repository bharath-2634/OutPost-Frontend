/**
 * Login Page Component
 * Handles user authentication via Google OAuth and Email/Password
 * Matches the provided Figma mockup design
 */

import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import { useAuth } from '../context/AuthContext';
import './LoginPage.css';

export function LoginPage() {
  const { loginWithGoogle, loginWithEmail, isLoading, error, isAuthenticated, clearError } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailLoginLoading, setEmailLoginLoading] = useState(false);

  // Redirect to dashboard if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  /**
   * Handle Google OAuth Success
   */
  const handleGoogleSuccess = async (credentialResponse: any) => {
    try {
      clearError();
      const idToken = credentialResponse.credential;
      await loginWithGoogle(idToken);
      // AuthContext will trigger redirect after state updates
      navigate('/dashboard', { replace: true });
    } catch (err) {
      console.error('Login failed:', err);
    }
  };

  /**
   * Handle Google OAuth Error
   */
  const handleGoogleError = () => {
    console.error('Google Login Prompt Failed');
  };

  /**
   * Handle Email/Password Login
   */
  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Clear previous errors
    clearError();

    // Validation
    if (!email) {
      // Note: Will be caught by required attribute, but here as fallback
      return;
    }

    if (!password) {
      // Note: Will be caught by required attribute, but here as fallback
      return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return;
    }

    try {
      setEmailLoginLoading(true);
      await loginWithEmail(email, password);
      navigate('/dashboard', { replace: true });
    } catch (err: any) {
      // Error will be caught by AuthContext and set to global error state
      console.error('Login failed:', err);
    } finally {
      setEmailLoginLoading(false);
    }
  };

  const isAuthLoading = isLoading || emailLoginLoading;

  return (
    <div className="login-page">
      <div className="login-container">
        {/* Logo/Branding */}
        <div className="login-header">
          <h1 className="login-title">Login</h1>
        </div>

        {/* Error Message - Single Error Display */}
        {error && (
          <div className="error-alert">
            <p>{error}</p>
            <button
              className="error-close"
              onClick={clearError}
              aria-label="Close error"
            >
              ×
            </button>
          </div>
        )}
          

        {/* Google OAuth Button */}
        <div className="google-button-wrapper">
          {isAuthLoading ? (
            <div className="loading-spinner">
              <p>Authenticating...</p>
            </div>
          ) : (
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={handleGoogleError}
              size="large"
              logo_alignment="center"
              text="signin_with"
            />
          )}
        </div>

        {/* Divider */}
        <div className="divider">
          <span>or sign in with email</span>
        </div>

        {/* Email/Password Form */}
        <form onSubmit={handleEmailLogin} className="login-form">
          <div className="form-group">
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                clearError();
              }}
              disabled={isAuthLoading}
              className="form-input"
              required
            />
          </div>

          <div className="form-group">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                clearError();
              }}
              disabled={isAuthLoading}
              className="form-input"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isAuthLoading}
            className="login-button"
          >
            {isAuthLoading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        {/* Register Link */}
        <div className="login-footer">
          <p className="login-info">
            Don't have an account?{' '}
            <Link to="/register" className="register-link">
              Create one here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
