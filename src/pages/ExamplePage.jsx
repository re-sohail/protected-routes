import { useAuth } from "../features/auth/hooks/useAuth";
import { User, Shield, Settings } from "lucide-react";

const ExamplePage = () => {
  const { user, hasPermission, isAdmin, isModerator } = useAuth();

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Example Protected Page
        </h2>
        <p className="text-gray-600">
          This page demonstrates how easy it is to create protected routes with
          different access levels.
        </p>
      </div>

      {/* User Information */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Your Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-sm font-medium text-gray-500">Name</p>
            <p className="text-gray-900">
              {user?.firstName} {user?.lastName}
            </p>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Role</p>
            <p className="text-gray-900 capitalize">{user?.role}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Email</p>
            <p className="text-gray-900">{user?.email}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Permissions</p>
            <p className="text-gray-900">
              {user?.permissions?.length || 0} permissions
            </p>
          </div>
        </div>
      </div>

      {/* Role-Based Content */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Role-Based Content
        </h3>

        {/* Admin Content */}
        {isAdmin() && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
            <div className="flex items-center space-x-2 mb-2">
              <Shield className="h-5 w-5 text-red-600" />
              <h4 className="font-medium text-red-900">Admin Only Content</h4>
            </div>
            <p className="text-red-700">
              This content is only visible to administrators. You can see this
              because you have the admin role.
            </p>
          </div>
        )}

        {/* Moderator Content */}
        {isModerator() && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
            <div className="flex items-center space-x-2 mb-2">
              <Settings className="h-5 w-5 text-yellow-600" />
              <h4 className="font-medium text-yellow-900">Moderator Content</h4>
            </div>
            <p className="text-yellow-700">
              This content is visible to moderators and admins. You can see this
              because you have moderator privileges.
            </p>
          </div>
        )}

        {/* Regular User Content */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <User className="h-5 w-5 text-blue-600" />
            <h4 className="font-medium text-blue-900">User Content</h4>
          </div>
          <p className="text-blue-700">
            This content is visible to all authenticated users. Everyone can see
            this section.
          </p>
        </div>
      </div>

      {/* Permission-Based Content */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Permission-Based Content
        </h3>

        {/* Settings Permission */}
        {hasPermission("settings:read") && (
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
            <div className="flex items-center space-x-2 mb-2">
              <Settings className="h-5 w-5 text-green-600" />
              <h4 className="font-medium text-green-900">Settings Access</h4>
            </div>
            <p className="text-green-700">
              You can see this because you have the 'settings:read' permission.
            </p>
          </div>
        )}

        {/* User Management Permission */}
        {hasPermission("users:read") && (
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-4">
            <div className="flex items-center space-x-2 mb-2">
              <User className="h-5 w-5 text-purple-600" />
              <h4 className="font-medium text-purple-900">User Management</h4>
            </div>
            <p className="text-purple-700">
              You can see this because you have the 'users:read' permission.
            </p>
          </div>
        )}

        {/* Admin Access Permission */}
        {hasPermission("admin:access") && (
          <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Shield className="h-5 w-5 text-indigo-600" />
              <h4 className="font-medium text-indigo-900">Admin Access</h4>
            </div>
            <p className="text-indigo-700">
              You can see this because you have the 'admin:access' permission.
            </p>
          </div>
        )}
      </div>

      {/* Code Example */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          How This Page Was Created
        </h3>
        <div className="bg-gray-50 rounded-lg p-4">
          <p className="text-sm text-gray-700 mb-2">
            This page was created in just a few simple steps:
          </p>
          <ol className="text-sm text-gray-700 space-y-1 list-decimal list-inside">
            <li>Created the component file (this file)</li>
            <li>Added the route to AppRoutes.jsx</li>
            <li>Wrapped it with ProtectedRoute</li>
            <li>Used useAuth hook for conditional rendering</li>
          </ol>
        </div>
      </div>
    </div>
  );
};

export default ExamplePage;
