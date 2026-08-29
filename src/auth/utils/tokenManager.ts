/**
 * Token Manager - In-Memory Token Storage
 * Stores access token in memory only (not localStorage for security)
 * HttpOnly cookie is auto-managed by the browser
 */

let inMemoryAccessToken: string | null = null;

export const tokenManager = {
  /**
   * Set access token in memory
   */
  setAccessToken: (token: string | null) => {
    inMemoryAccessToken = token;
  },

  /**
   * Get access token from memory
   */
  getAccessToken: (): string | null => {
    return inMemoryAccessToken;
  },

  /**
   * Clear access token from memory
   */
  clearAccessToken: () => {
    inMemoryAccessToken = null;
  },

  /**
   * Check if token exists
   */
  hasAccessToken: (): boolean => {
    return inMemoryAccessToken !== null;
  },
};
