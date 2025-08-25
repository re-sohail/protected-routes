import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { authApi } from '../api/authApi';
import { authValidation } from '../validation/authValidation';

const initialState = {
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
  refreshToken: null,
  lastActivity: null,
};

export const useAuthStore = create(
  persist(
    (set, get) => ({
      ...initialState,

      // Login action with proper error handling
      login: async (credentials) => {
        try {
          set({ isLoading: true, error: null });
          
          // Validate credentials
          const validatedCredentials = authValidation.loginSchema.parse(credentials);
          
          const response = await authApi.login(validatedCredentials);
          
          set({
            user: response.user,
            token: response.token,
            refreshToken: response.refreshToken,
            isAuthenticated: true,
            isLoading: false,
            lastActivity: Date.now(),
          });
          
          return { success: true };
        } catch (error) {
          const errorMessage = error?.response?.data?.message || error.message || 'Login failed';
          set({ 
            error: errorMessage, 
            isLoading: false,
            isAuthenticated: false 
          });
          return { success: false, error: errorMessage };
        }
      },

      // Logout action
      logout: async () => {
        try {
          const { token } = get();
          if (token) {
            await authApi.logout(token);
          }
        } catch (error) {
          console.error('Logout error:', error);
        } finally {
          set(initialState);
        }
      },

      // Refresh token action
      refreshAuth: async () => {
        try {
          const { refreshToken } = get();
          if (!refreshToken) {
            throw new Error('No refresh token available');
          }

          const response = await authApi.refreshToken(refreshToken);
          
          set({
            token: response.token,
            refreshToken: response.refreshToken,
            lastActivity: Date.now(),
          });
          
          return { success: true };
        } catch (error) {
          set(initialState);
          return { success: false, error: error.message };
        }
      },

      // Update user profile
      updateProfile: async (userData) => {
        try {
          set({ isLoading: true, error: null });
          
          const validatedData = authValidation.profileUpdateSchema.parse(userData);
          const response = await authApi.updateProfile(validatedData);
          
          set({
            user: response.user,
            isLoading: false,
          });
          
          return { success: true };
        } catch (error) {
          const errorMessage = error?.response?.data?.message || error.message || 'Profile update failed';
          set({ error: errorMessage, isLoading: false });
          return { success: false, error: errorMessage };
        }
      },

      // Clear error
      clearError: () => set({ error: null }),

      // Update last activity
      updateActivity: () => set({ lastActivity: Date.now() }),

      // Check if session is expired (30 minutes)
      isSessionExpired: () => {
        const { lastActivity } = get();
        if (!lastActivity) return true;
        
        const thirtyMinutes = 30 * 60 * 1000;
        return Date.now() - lastActivity > thirtyMinutes;
      },

      // Get user permissions
      getUserPermissions: () => {
        const { user } = get();
        return user?.permissions || [];
      },

      // Check if user has specific permission
      hasPermission: (permission) => {
        const { user } = get();
        return user?.permissions?.includes(permission) || false;
      },

      // Check if user has any of the specified permissions
      hasAnyPermission: (permissions) => {
        const { user } = get();
        const userPermissions = user?.permissions || [];
        return permissions.some(permission => userPermissions.includes(permission));
      },

      // Check if user has all specified permissions
      hasAllPermissions: (permissions) => {
        const { user } = get();
        const userPermissions = user?.permissions || [];
        return permissions.every(permission => userPermissions.includes(permission));
      },
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        refreshToken: state.refreshToken,
        isAuthenticated: state.isAuthenticated,
        lastActivity: state.lastActivity,
      }),
    }
  )
);
