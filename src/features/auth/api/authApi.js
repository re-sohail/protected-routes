import Cookies from 'js-cookie';
import { mockAuthApi } from './mockAuthApi';

// For demonstration purposes, we'll use the mock API
// In production, replace this with real API calls
export const authApi = {
  // Login
  login: async (credentials) => {
    try {
      const response = await mockAuthApi.login(credentials);
      const { token, refreshToken, user } = response;
      
      // Store tokens
      Cookies.set('auth-token', token, { expires: 7 });
      Cookies.set('refresh-token', refreshToken, { expires: 30 });
      localStorage.setItem('auth-token', token);
      localStorage.setItem('refresh-token', refreshToken);
      
      return { user, token, refreshToken };
    } catch (error) {
      throw new Error(error.message || 'Login failed');
    }
  },

  // Register
  register: async (userData) => {
    try {
      const response = await mockAuthApi.register(userData);
      return response;
    } catch (error) {
      throw new Error(error.message || 'Registration failed');
    }
  },

  // Logout
  logout: async (token) => {
    try {
      await mockAuthApi.logout(token);
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      // Clear tokens regardless of API response
      Cookies.remove('auth-token');
      Cookies.remove('refresh-token');
      localStorage.removeItem('auth-token');
      localStorage.removeItem('refresh-token');
    }
  },

  // Refresh token
  refreshToken: async (refreshToken) => {
    try {
      const response = await mockAuthApi.refreshToken(refreshToken);
      const { token, refreshToken: newRefreshToken } = response;
      
      // Update tokens
      Cookies.set('auth-token', token, { expires: 7 });
      Cookies.set('refresh-token', newRefreshToken, { expires: 30 });
      localStorage.setItem('auth-token', token);
      localStorage.setItem('refresh-token', newRefreshToken);
      
      return { token, refreshToken: newRefreshToken };
    } catch (error) {
      throw new Error(error.message || 'Token refresh failed');
    }
  },

  // Get current user
  getCurrentUser: async () => {
    try {
      const response = await mockAuthApi.getCurrentUser();
      return response;
    } catch (error) {
      throw new Error(error.message || 'Failed to get user data');
    }
  },

  // Update profile
  updateProfile: async (userData) => {
    try {
      const response = await mockAuthApi.updateProfile(userData);
      return response;
    } catch (error) {
      throw new Error(error.message || 'Profile update failed');
    }
  },

  // Change password
  changePassword: async (passwordData) => {
    try {
      const response = await mockAuthApi.changePassword(passwordData);
      return response;
    } catch (error) {
      throw new Error(error.message || 'Password change failed');
    }
  },

  // Request password reset
  requestPasswordReset: async (email) => {
    try {
      const response = await mockAuthApi.requestPasswordReset(email);
      return response;
    } catch (error) {
      throw new Error(error.message || 'Password reset request failed');
    }
  },

  // Reset password
  resetPassword: async (resetData) => {
    try {
      const response = await mockAuthApi.resetPassword(resetData);
      return response;
    } catch (error) {
      throw new Error(error.message || 'Password reset failed');
    }
  },

  // Verify email
  verifyEmail: async (token) => {
    try {
      const response = await mockAuthApi.verifyEmail(token);
      return response;
    } catch (error) {
      throw new Error(error.message || 'Email verification failed');
    }
  },

  // Resend verification email
  resendVerification: async (email) => {
    try {
      const response = await mockAuthApi.resendVerification(email);
      return response;
    } catch (error) {
      throw new Error(error.message || 'Failed to resend verification email');
    }
  },

  // Enable two-factor authentication
  enableTwoFactor: async () => {
    try {
      const response = await mockAuthApi.enableTwoFactor();
      return response;
    } catch (error) {
      throw new Error(error.message || 'Failed to enable 2FA');
    }
  },

  // Verify two-factor authentication
  verifyTwoFactor: async (code) => {
    try {
      const response = await mockAuthApi.verifyTwoFactor(code);
      return response;
    } catch (error) {
      throw new Error(error.message || '2FA verification failed');
    }
  },

  // Disable two-factor authentication
  disableTwoFactor: async (code) => {
    try {
      const response = await mockAuthApi.disableTwoFactor(code);
      return response;
    } catch (error) {
      throw new Error(error.message || 'Failed to disable 2FA');
    }
  },

  // Get user sessions
  getUserSessions: async () => {
    try {
      const response = await mockAuthApi.getUserSessions();
      return response;
    } catch (error) {
      throw new Error(error.message || 'Failed to get user sessions');
    }
  },

  // Revoke session
  revokeSession: async (sessionId) => {
    try {
      const response = await mockAuthApi.revokeSession(sessionId);
      return response;
    } catch (error) {
      throw new Error(error.message || 'Failed to revoke session');
    }
  },

  // Revoke all sessions
  revokeAllSessions: async () => {
    try {
      const response = await mockAuthApi.revokeAllSessions();
      return response;
    } catch (error) {
      throw new Error(error.message || 'Failed to revoke all sessions');
    }
  },
};

export default authApi;
