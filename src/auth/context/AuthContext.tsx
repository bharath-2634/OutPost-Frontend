/**
 * Auth Context & useAuth Hook
 * Global authentication state management
 */

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
  useCallback,
} from 'react';
import { User, RegisterInput, LoginInput } from '../types/auth.types';
import { authService } from '../services/authService';
import { tokenManager } from '../utils/tokenManager';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  accessToken: string | null;
  error: string | null;
  loginWithGoogle: (idToken: string) => Promise<void>;
  loginWithEmail: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  logout: () => Promise<void>;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

/**
 * AuthProvider Component
 * Wraps the app to provide authentication state
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  /**
   * Initialize Auth on App Load
   * Attempts to refresh token using HttpOnly cookie
   */
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        setIsLoading(true);
        const response = await authService.refreshAccessToken();
        setAccessToken(response.accessToken);
        setUser(response.user);
      } catch (err: any) {
        // No valid session - user needs to login
        console.log('No active session, user needs to login');
        setAccessToken(null);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();
  }, []);

  /**
   * Login with Google OAuth Handler
   * Exchanges Google ID Token for access token
   */
  const loginWithGoogle = useCallback(async (idToken: string) => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await authService.loginWithGoogle(idToken);
      setAccessToken(response.accessToken);
      setUser(response.user);
    } catch (err: any) {
      const errorMessage =
        err.response?.data?.error || 'Google login failed. Please try again.';
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Login with Email & Password Handler
   * Authenticates user with email and password
   */
  const loginWithEmail = useCallback(async (email: string, password: string) => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await authService.login({ email, password });
      setAccessToken(response.accessToken);
      setUser(response.user);
    } catch (err: any) {
      const errorMessage =
        err.response?.data?.error || 'Login failed. Please try again.';
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Register Handler
   * Creates a new account with email, password, and name
   */
  const register = useCallback(async (email: string, password: string, name: string) => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await authService.register({ email, password, name });
      setAccessToken(response.accessToken);
      setUser(response.user);
    } catch (err: any) {
      const errorMessage =
        err.response?.data?.error || 'Registration failed. Please try again.';
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Logout Handler
   * Revokes session and clears local state
   */
  const logout = useCallback(async () => {
    try {
      setIsLoading(true);
      await authService.logout();
      setAccessToken(null);
      setUser(null);
      setError(null);
    } catch (err: any) {
      const errorMessage = 'Logout failed. Please try again.';
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  /**
   * Clear Error Message
   */
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated: !!accessToken && !!user,
    accessToken,
    error,
    loginWithGoogle,
    loginWithEmail,
    register,
    logout,
    clearError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/**
 * useAuth Hook
 * Use this in any component to access auth state and methods
 */
export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
