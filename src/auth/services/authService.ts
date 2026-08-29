/**
 * Auth Service - API Calls for Authentication
 */

import axios from 'axios';
import api from './api';
import { AuthResponse, RefreshResponse, RegisterInput, LoginInput, GoogleLoginRequest } from '../types/auth.types';
import { tokenManager } from '../utils/tokenManager';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000/api';

export const authService = {
  /**
   * Login with Google OAuth
   * Exchanges Google ID Token for application access token
   */
  loginWithGoogle: async (idToken: string): Promise<AuthResponse> => {
    try {
      const response = await axios.post<AuthResponse>(
        `${API_BASE_URL}/auth/google`,
        { idToken },
        { withCredentials: true } // Include HttpOnly cookie
      );

      // Store token in memory
      tokenManager.setAccessToken(response.data.accessToken);

      return response.data;
    } catch (error) {
      console.error('Login with Google failed:', error);
      throw error;
    }
  },

  /**
   * Silent Token Refresh
   * Uses HttpOnly refreshToken cookie to get new access token
   * Called on app initialization and when token expires
   */
  refreshAccessToken: async (): Promise<RefreshResponse> => {
    try {
      const response = await axios.post<AuthResponse>(
        `${API_BASE_URL}/auth/refresh`,
        {},
        { withCredentials: true } // Include HttpOnly cookie
      );

      // Store new token in memory
      tokenManager.setAccessToken(response.data.accessToken);

      return response.data;
    } catch (error) {
      console.error('Token refresh failed:', error);
      tokenManager.clearAccessToken();
      throw error;
    }
  },

  /**
   * Logout
   * Revokes the refresh session on the backend
   * Clears HttpOnly cookie and in-memory token
   */
  logout: async (): Promise<void> => {
    try {
      await axios.post(
        `${API_BASE_URL}/auth/logout`,
        {},
        { withCredentials: true }
      );
    } catch (error) {
      console.error('Logout failed:', error);
    } finally {
      // Always clear token on logout attempt
      tokenManager.clearAccessToken();
    }
  },

  /**
   * Register with Email & Password
   * Creates a new account
   */
  register: async (input: RegisterInput): Promise<AuthResponse> => {
    try {
      const response = await axios.post<AuthResponse>(
        `${API_BASE_URL}/auth/register`,
        input,
        { withCredentials: true } // Include HttpOnly cookie
      );

      // Store token in memory
      tokenManager.setAccessToken(response.data.accessToken);

      return response.data;
    } catch (error) {
      console.error('Registration failed:', error);
      throw error;
    }
  },

  /**
   * Login with Email & Password
   * Authenticates an existing user
   */
  login: async (input: LoginInput): Promise<AuthResponse> => {
    try {
      const response = await axios.post<AuthResponse>(
        `${API_BASE_URL}/auth/login`,
        input,
        { withCredentials: true } // Include HttpOnly cookie
      );

      // Store token in memory
      tokenManager.setAccessToken(response.data.accessToken);

      return response.data;
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  },

  /**
   * Get Current User
   * Validates access token and returns user profile
   * Uses the api instance with interceptors
   */
  getCurrentUser: async () => {
    try {
      const response = await api.get('/auth/me');
      return response.data;
    } catch (error) {
      console.error('Failed to get current user:', error);
      tokenManager.clearAccessToken();
      throw error;
    }
  },
};
