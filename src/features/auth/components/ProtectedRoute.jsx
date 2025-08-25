import { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { Loader2, Shield } from "lucide-react";

const ProtectedRoute = ({
  children,
  requiredPermissions = [],
  requiredRoles = [],
  fallbackPath = "/login",
  showUnauthorizedMessage = true,
}) => {
  const {
    isAuthenticated,
    isLoading,
    user,
    hasPermission,
    hasAnyPermission,
    hasRole,
    isSessionExpired,
  } = useAuth();

  const location = useLocation();
  const [isChecking, setIsChecking] = useState(true);
  const [accessDenied, setAccessDenied] = useState(false);
  const [denialReason, setDenialReason] = useState("");

  useEffect(() => {
    const checkAccess = () => {
      if (isLoading) return;

      // Check if user is authenticated
      if (!isAuthenticated) {
        setAccessDenied(true);
        setDenialReason("Please login to access this page");
        setIsChecking(false);
        return;
      }

      // Check if session is expired
      if (isSessionExpired()) {
        setAccessDenied(true);
        setDenialReason("Your session has expired. Please login again");
        setIsChecking(false);
        return;
      }

      // Check role requirements
      if (requiredRoles.length > 0) {
        const hasRequiredRole = requiredRoles.some((role) => hasRole(role));
        if (!hasRequiredRole) {
          setAccessDenied(true);
          setDenialReason(
            `Access denied. Required role: ${requiredRoles.join(" or ")}`
          );
          setIsChecking(false);
          return;
        }
      }

      // Check permission requirements
      if (requiredPermissions.length > 0) {
        const hasRequiredPermissions = hasAnyPermission(requiredPermissions);
        if (!hasRequiredPermissions) {
          setAccessDenied(true);
          setDenialReason(
            `Access denied. Required permissions: ${requiredPermissions.join(
              ", "
            )}`
          );
          setIsChecking(false);
          return;
        }
      }

      setIsChecking(false);
    };

    checkAccess();
  }, [
    isAuthenticated,
    isLoading,
    user,
    hasPermission,
    hasAnyPermission,
    hasRole,
    isSessionExpired,
    requiredPermissions,
    requiredRoles,
  ]);

  // Show loading state
  if (isLoading || isChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600">Checking access...</p>
        </div>
      </div>
    );
  }

  // Redirect if access is denied
  if (accessDenied) {
    if (fallbackPath && fallbackPath !== location.pathname) {
      return <Navigate to={fallbackPath} state={{ from: location }} replace />;
    }

    // Show unauthorized message if no redirect
    if (showUnauthorizedMessage) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="max-w-md w-full bg-white rounded-lg shadow-md p-6">
            <div className="text-center">
              <Shield className="h-12 w-12 text-red-500 mx-auto mb-4" />
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                Access Denied
              </h2>
              <p className="text-gray-600 mb-4">{denialReason}</p>
              <div className="flex space-x-3">
                <button
                  onClick={() => window.history.back()}
                  className="flex-1 bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600 transition-colors"
                >
                  Go Back
                </button>
                <button
                  onClick={() => (window.location.href = "/login")}
                  className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
                >
                  Login
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return null;
  }

  // Render children if access is granted
  return children;
};

// Simple Higher-Order Components for common use cases
export const withAuth = (Component) => {
  return (props) => (
    <ProtectedRoute>
      <Component {...props} />
    </ProtectedRoute>
  );
};

export const withRole = (Component, requiredRoles) => {
  return (props) => (
    <ProtectedRoute requiredRoles={requiredRoles}>
      <Component {...props} />
    </ProtectedRoute>
  );
};

export const withPermission = (Component, requiredPermissions) => {
  return (props) => (
    <ProtectedRoute requiredPermissions={requiredPermissions}>
      <Component {...props} />
    </ProtectedRoute>
  );
};

export const withAdmin = (Component) => {
  return (props) => (
    <ProtectedRoute requiredRoles={["admin"]}>
      <Component {...props} />
    </ProtectedRoute>
  );
};

export default ProtectedRoute;
