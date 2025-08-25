# Simple Routing Guide

This guide shows you how to easily add protected routes to your application.

## 🚀 Quick Start

### 1. Basic Protected Route

```jsx
// Any authenticated user can access
<ProtectedRoute>
  <MyComponent />
</ProtectedRoute>
```

### 2. Role-Based Protection

```jsx
// Only admin users can access
<ProtectedRoute requiredRoles={['admin']}>
  <AdminComponent />
</ProtectedRoute>

// Admin OR moderator can access
<ProtectedRoute requiredRoles={['admin', 'moderator']}>
  <ModeratorComponent />
</ProtectedRoute>
```

### 3. Permission-Based Protection

```jsx
// User needs ANY of these permissions
<ProtectedRoute requiredPermissions={["users:read", "users:write"]}>
  <UserManagementComponent />
</ProtectedRoute>
```

## 📝 How to Add New Routes

### Step 1: Create Your Component

```jsx
// src/pages/MyNewPage.jsx
const MyNewPage = () => {
  return <div>My New Page Content</div>;
};

export default MyNewPage;
```

### Step 2: Add Route to AppRoutes.jsx

```jsx
// Import your component
const MyNewPage = lazy(() => import("../pages/MyNewPage"));

// Add the route
<Route
  path="/my-new-page"
  element={
    <ProtectedRoute requiredRoles={["admin"]}>
      <Layout title="My New Page">
        <MyNewPage />
      </Layout>
    </ProtectedRoute>
  }
/>;
```

## 🎯 Common Patterns

### Public Route (No Protection)

```jsx
<Route path="/public-page" element={<PublicComponent />} />
```

### Authenticated Users Only

```jsx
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
```

### Admin Only

```jsx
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
```

### Specific Permissions

```jsx
<Route
  path="/settings"
  element={
    <ProtectedRoute requiredPermissions={["settings:read", "settings:write"]}>
      <Layout title="Settings">
        <Settings />
      </Layout>
    </ProtectedRoute>
  }
/>
```

## 🔧 Using Higher-Order Components

### For Components That Need Protection

```jsx
import {
  withAuth,
  withAdmin,
  withPermission,
} from "../features/auth/components/ProtectedRoute";

// Wrap your component
const ProtectedMyComponent = withAuth(MyComponent);
const AdminOnlyComponent = withAdmin(MyComponent);
const PermissionComponent = withPermission(MyComponent, ["users:read"]);
```

## 🎨 Using the useAuth Hook

```jsx
import { useAuth } from "../features/auth/hooks/useAuth";

const MyComponent = () => {
  const { user, isAuthenticated, hasPermission, isAdmin, login, logout } =
    useAuth();

  // Check if user is authenticated
  if (!isAuthenticated) {
    return <div>Please login</div>;
  }

  // Check permissions
  if (hasPermission("users:write")) {
    return <div>You can edit users</div>;
  }

  // Check roles
  if (isAdmin()) {
    return <div>Admin dashboard</div>;
  }

  return <div>Regular user content</div>;
};
```

## 📋 Route Structure

```
/                   → Redirects to /dashboard
/login              → Public login page
/dashboard          → Protected (all users)
/profile            → Protected (all users)
/settings           → Protected (specific permissions)
/admin              → Protected (admin only)
/404                → Public 404 page
/*                  → Redirects to /404
```

## 🛡️ Security Features

- **Automatic Session Expiration**: Users are logged out after 30 minutes of inactivity
- **Token Refresh**: Access tokens are automatically refreshed every 14 minutes
- **Activity Tracking**: Mouse, keyboard, and scroll events keep the session alive
- **Redirect Handling**: Users are redirected back to their intended page after login

## 🎯 Best Practices

1. **Always wrap protected routes** with `<ProtectedRoute>`
2. **Use specific permissions** instead of roles when possible
3. **Provide clear error messages** when access is denied
4. **Test with different user roles** to ensure proper access control
5. **Keep routes simple** - avoid complex nested protection logic

## 🚨 Common Issues

### Route not working?

- Check if the route is properly wrapped with `<ProtectedRoute>`
- Verify the user has the required permissions/roles
- Check the browser console for errors

### User can't access a page?

- Verify the user's role and permissions in the auth store
- Check if the session has expired
- Ensure the route is correctly configured

### Login redirect not working?

- Make sure the `fallbackPath` is set correctly
- Check if the user is properly authenticated
- Verify the route exists in the router
