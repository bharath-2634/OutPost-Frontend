/**
 * Authentication Types & Interfaces
 */

export interface User {
  id: string;
  email: string;
  name: string;
  avatarUrl?: string | null;
  googleSubject?: string | null;
}

export interface AuthResponse {
  message?: string;
  accessToken: string;
  user: User;
}

export interface ApiErrorResponse {
  error: string;
  details?: Record<string, any>;
}

// Email/Password Auth Requests
export interface RegisterInput {
  email: string;
  password: string;
  name: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

// Google OAuth Request
export interface GoogleLoginRequest {
  idToken: string;
}

export interface RefreshResponse {
  accessToken: string;
  user: User;
}
