import { useEffect, useCallback } from "react";
import { useAuthStore } from "../store/authStore";
import { authApi } from "../api/authApi";

export const useAuth = () => {
  const {
    user,
    token,
    isAuthenticated,
    isLoading,
    error,
    login,
    logout,
    refreshAuth,
    updateProfile,
    clearError,
    updateActivity,
    isSessionExpired,
    hasPermission,
    hasAnyPermission,
    hasAllPermissions,
    getUserPermissions,
  } = useAuthStore();

  // Check authentication status on mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        if (token && !user) {
          const userData = await authApi.getCurrentUser();
          useAuthStore.setState({ user: userData });
        }
      } catch (error) {
        console.error("Auth check failed:", error);
        await logout();
      }
    };

    checkAuth();
  }, [token, user, logout]);

  // Session activity tracking
  useEffect(() => {
    const handleActivity = () => {
      updateActivity();
    };

    const events = [
      "mousedown",
      "mousemove",
      "keypress",
      "scroll",
      "touchstart",
    ];

    events.forEach((event) => {
      document.addEventListener(event, handleActivity, true);
    });

    return () => {
      events.forEach((event) => {
        document.removeEventListener(event, handleActivity, true);
      });
    };
  }, [updateActivity]);

  // Session expiration check
  useEffect(() => {
    const checkSessionExpiration = () => {
      if (isAuthenticated && isSessionExpired()) {
        logout();
      }
    };

    const interval = setInterval(checkSessionExpiration, 60000); // Check every minute
    return () => clearInterval(interval);
  }, [isAuthenticated, isSessionExpired, logout]);

  // Auto refresh token
  useEffect(() => {
    const refreshTokenInterval = setInterval(async () => {
      if (isAuthenticated && !isSessionExpired()) {
        try {
          await refreshAuth();
        } catch (error) {
          console.error("Token refresh failed:", error);
        }
      }
    }, 14 * 60 * 1000); // Refresh every 14 minutes

    return () => clearInterval(refreshTokenInterval);
  }, [isAuthenticated, isSessionExpired, refreshAuth]);

  // Login handler
  const handleLogin = useCallback(
    async (credentials) => {
      clearError();
      const result = await login(credentials);

      if (result.success) {
        updateActivity();
      }

      return result;
    },
    [login, clearError, updateActivity]
  );

  // Logout handler
  const handleLogout = useCallback(async () => {
    try {
      await logout();
      window.location.href = "/login";
    } catch (error) {
      console.error("Logout error:", error);
    }
  }, [logout]);

  // Profile update handler
  const handleProfileUpdate = useCallback(
    async (userData) => {
      clearError();
      const result = await updateProfile(userData);

      if (result.success) {
        updateActivity();
      }

      return result;
    },
    [updateProfile, clearError, updateActivity]
  );

  // Simple permission check
  const checkPermission = useCallback(
    (permission) => {
      return hasPermission(permission);
    },
    [hasPermission]
  );

  // Simple role check
  const checkRole = useCallback(
    (role) => {
      return user?.role === role;
    },
    [user]
  );

  // Role helpers
  const isAdmin = useCallback(() => {
    return user?.role === "admin";
  }, [user]);

  const isModerator = useCallback(() => {
    return user?.role === "moderator";
  }, [user]);

  const isUser = useCallback(() => {
    return user?.role === "user";
  }, [user]);

  return {
    // State
    user,
    token,
    isAuthenticated,
    isLoading,
    error,

    // Actions
    login: handleLogin,
    logout: handleLogout,
    refreshAuth,
    updateProfile: handleProfileUpdate,
    clearError,

    // Permission checks
    hasPermission: checkPermission,
    hasAnyPermission,
    hasAllPermissions,
    getPermissions: getUserPermissions,

    // Role checks
    hasRole: checkRole,
    isAdmin,
    isModerator,
    isUser,

    // Session management
    isSessionExpired,
    updateActivity,
  };
};
