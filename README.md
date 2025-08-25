# Protected Routes - Senior Level Implementation

A production-ready React application demonstrating advanced protected routes with role-based access control (RBAC), permission-based authorization, and comprehensive security features.

## 🚀 Features

### 🔐 Authentication & Authorization

- **JWT Token Management** with automatic refresh
- **Role-Based Access Control (RBAC)** - Admin, Moderator, User roles
- **Permission-Based Authorization** - Granular permission system
- **Session Management** with automatic expiration
- **Two-Factor Authentication** support
- **Email Verification** workflow

### 🛡️ Security Features

- **Protected Routes** with multiple protection levels
- **Session Activity Tracking** with auto-logout
- **Token Refresh** with automatic retry
- **CSRF Protection** ready
- **Input Validation** with Zod schemas
- **Error Handling** with user-friendly messages

### 🏗️ Architecture

- **Feature-Based Folder Structure** for maintainability
- **Custom Hooks** for authentication logic
- **Higher-Order Components** for route protection
- **State Management** with Zustand
- **Type Safety** with Zod validation
- **Modern UI** with Tailwind CSS and shadcn/ui

## 📁 Project Structure

```
src/
├── features/
│   └── auth/
│       ├── api/
│       │   ├── authApi.js          # API service layer
│       │   └── mockAuthApi.js      # Mock API for demo
│       ├── components/
│       │   ├── AuthProvider.jsx    # Auth context provider
│       │   ├── LoginForm.jsx       # Login form component
│       │   └── ProtectedRoute.jsx  # Route protection component
│       ├── hooks/
│       │   └── useAuth.js          # Custom auth hook
│       ├── store/
│       │   └── authStore.js        # Zustand auth store
│       └── validation/
│           └── authValidation.js   # Zod validation schemas
├── components/
│   ├── Layout.jsx                  # Main layout component
│   └── LoadingSpinner.jsx          # Loading component
├── pages/
│   ├── Dashboard.jsx               # Dashboard page
│   ├── AdminPanel.jsx              # Admin panel (admin only)
│   ├── UserProfile.jsx             # User profile page
│   ├── Settings.jsx                # Settings page
│   └── NotFound.jsx                # 404 page
└── routes/
    └── AppRoutes.jsx               # Route configuration
```

## 🛠️ Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd protected_routes
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 🔑 Demo Credentials

### Admin User

- **Email:** `admin@example.com`
- **Password:** `Admin123!`
- **Permissions:** Full access to all features

### Regular User

- **Email:** `user@example.com`
- **Password:** `User123!`
- **Permissions:** Limited access to content and basic settings

### Moderator User

- **Email:** `moderator@example.com`
- **Password:** `Moderator123!`
- **Permissions:** User management and content moderation

## 🎯 Simple Usage Examples

### 1. Basic Protected Route

```jsx
// Any authenticated user can access
<ProtectedRoute>
  <Dashboard />
</ProtectedRoute>
```

### 2. Role-Based Protection

```jsx
// Only admin users can access
<ProtectedRoute requiredRoles={['admin']}>
  <AdminPanel />
</ProtectedRoute>

// Admin OR moderator can access
<ProtectedRoute requiredRoles={['admin', 'moderator']}>
  <ModeratorPanel />
</ProtectedRoute>
```

### 3. Permission-Based Protection

```jsx
// User needs ANY of these permissions
<ProtectedRoute requiredPermissions={["settings:read", "settings:write"]}>
  <Settings />
</ProtectedRoute>
```

### 4. Using Higher-Order Components

```jsx
import {
  withAuth,
  withAdmin,
  withPermission,
} from "./features/auth/components/ProtectedRoute";

// Wrap your component
const ProtectedComponent = withAuth(MyComponent);
const AdminOnlyComponent = withAdmin(MyComponent);
const PermissionComponent = withPermission(MyComponent, ["users:read"]);
```

### 5. Using the useAuth Hook

```jsx
import { useAuth } from "./features/auth/hooks/useAuth";

const MyComponent = () => {
  const { user, isAuthenticated, hasPermission, isAdmin, login, logout } =
    useAuth();

  if (!isAuthenticated) {
    return <div>Please login</div>;
  }

  if (hasPermission("users:write")) {
    return <div>You can edit users</div>;
  }

  if (isAdmin()) {
    return <div>Admin dashboard</div>;
  }

  return <div>Regular user content</div>;
};
```

## 📝 Adding New Routes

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

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_BASE_URL=http://localhost:3000/api
VITE_APP_NAME=Protected Routes Demo
```

### Customizing Permissions

Edit the permission system in `src/features/auth/api/mockAuthApi.js`:

```javascript
const mockUsers = {
  "admin@example.com": {
    // ... other user data
    permissions: [
      "users:read",
      "users:write",
      "admin:access",
      "settings:read",
      "settings:write",
      // Add more permissions as needed
    ],
  },
};
```

### Customizing Validation

Modify validation schemas in `src/features/auth/validation/authValidation.js`:

```javascript
export const loginSchema = z.object({
  email: z.string().email("Invalid email format"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  // Add more validation rules
});
```

## 🚀 Production Deployment

### 1. Build the Application

```bash
npm run build
```

### 2. Replace Mock API

Replace `mockAuthApi.js` with real API calls in `authApi.js`:

```javascript
// Replace mockAuthApi with real API calls
import axios from "axios";

const api = axios.create({
  baseURL: process.env.VITE_API_BASE_URL,
  timeout: 10000,
});

export const authApi = {
  login: async (credentials) => {
    const response = await api.post("/auth/login", credentials);
    return response.data;
  },
  // ... other API methods
};
```

### 3. Environment Configuration

Set up production environment variables:

```env
VITE_API_BASE_URL=https://your-api-domain.com/api
VITE_APP_NAME=Your App Name
```

### 4. Security Considerations

- Enable HTTPS in production
- Implement proper CORS policies
- Set up rate limiting
- Configure secure cookie settings
- Implement proper error logging

## 🧪 Testing

### Running Tests

```bash
npm test
```

### Test Coverage

```bash
npm run test:coverage
```

## 📚 API Documentation

### Authentication Endpoints

| Method | Endpoint                | Description            |
| ------ | ----------------------- | ---------------------- |
| POST   | `/auth/login`           | User login             |
| POST   | `/auth/register`        | User registration      |
| POST   | `/auth/logout`          | User logout            |
| POST   | `/auth/refresh`         | Refresh access token   |
| GET    | `/auth/me`              | Get current user       |
| PUT    | `/auth/profile`         | Update user profile    |
| PUT    | `/auth/change-password` | Change password        |
| POST   | `/auth/forgot-password` | Request password reset |
| POST   | `/auth/reset-password`  | Reset password         |
| POST   | `/auth/verify-email`    | Verify email address   |
| POST   | `/auth/2fa/enable`      | Enable 2FA             |
| POST   | `/auth/2fa/verify`      | Verify 2FA code        |

### Response Format

```javascript
// Success Response
{
  "success": true,
  "data": {
    // Response data
  },
  "message": "Operation successful"
}

// Error Response
{
  "success": false,
  "error": {
    "code": "AUTH_ERROR",
    "message": "Invalid credentials",
    "details": {}
  }
}
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the [Issues](../../issues) page
2. Create a new issue with detailed information
3. Contact the maintainers

## 🔄 Changelog

### v1.0.0

- Initial release
- Complete authentication system
- Role-based access control
- Permission-based authorization
- Protected routes implementation
- Modern UI with Tailwind CSS
- Comprehensive documentation

---

**Built with ❤️ using React, Zustand, Zod, and Tailwind CSS**
