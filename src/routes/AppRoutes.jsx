import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { Suspense, lazy } from "react";
import ProtectedRoute from "../features/auth/components/ProtectedRoute";
import AuthProvider from "../features/auth/components/AuthProvider";
import Layout from "../components/Layout";
import LoadingSpinner from "../components/LoadingSpinner";

// Lazy load components for better performance
const LoginForm = lazy(() => import("../features/auth/components/LoginForm"));
const Dashboard = lazy(() => import("../pages/Dashboard"));
const AdminPanel = lazy(() => import("../pages/AdminPanel"));
const UserProfile = lazy(() => import("../pages/UserProfile"));
const Settings = lazy(() => import("../pages/Settings"));
const ExamplePage = lazy(() => import("../pages/ExamplePage"));
const NotFound = lazy(() => import("../pages/NotFound"));

const AppRoutes = () => {
  return (
    <Router>
      <AuthProvider>
        <Suspense fallback={<LoadingSpinner />}>
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<LoginForm />} />
            <Route path="/404" element={<NotFound />} />

            {/* Protected Routes */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Layout title="Dashboard">
                    <Dashboard />
                  </Layout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Layout title="User Profile">
                    <UserProfile />
                  </Layout>
                </ProtectedRoute>
              }
            />

            <Route
              path="/settings"
              element={
                <ProtectedRoute
                  requiredPermissions={["settings:read", "settings:write"]}
                >
                  <Layout title="Settings">
                    <Settings />
                  </Layout>
                </ProtectedRoute>
              }
            />

            {/* Admin Only Routes */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute requiredRoles={["admin"]}>
                  <Layout title="Admin Panel">
                    <AdminPanel />
                  </Layout>
                </ProtectedRoute>
              }
            />

            {/* Example Route - Shows different access levels */}
            <Route
              path="/example"
              element={
                <ProtectedRoute>
                  <Layout title="Example Page">
                    <ExamplePage />
                  </Layout>
                </ProtectedRoute>
              }
            />

            {/* Default Routes */}
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="*" element={<Navigate to="/404" replace />} />
          </Routes>
        </Suspense>
      </AuthProvider>
    </Router>
  );
};

export default AppRoutes;
