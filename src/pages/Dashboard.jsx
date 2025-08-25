import { useAuth } from "../features/auth/hooks/useAuth";
import {
  User,
  Shield,
  Settings,
  Activity,
  Calendar,
  CheckCircle,
  XCircle,
  AlertTriangle,
} from "lucide-react";

const Dashboard = () => {
  const { user, getPermissions, hasPermission, isAdmin, isModerator } =
    useAuth();

  const permissions = getPermissions();
  const userRole = user?.role || "user";

  const stats = [
    {
      name: "Total Users",
      value: "1,234",
      change: "+12%",
      changeType: "positive",
      icon: User,
    },
    {
      name: "Active Sessions",
      value: "89",
      change: "+5%",
      changeType: "positive",
      icon: Activity,
    },
    {
      name: "System Health",
      value: "98%",
      change: "+2%",
      changeType: "positive",
      icon: CheckCircle,
    },
    {
      name: "Pending Tasks",
      value: "12",
      change: "-3",
      changeType: "negative",
      icon: AlertTriangle,
    },
  ];

  const recentActivity = [
    {
      id: 1,
      action: "User login",
      user: "john.doe@example.com",
      time: "2 minutes ago",
      status: "success",
    },
    {
      id: 2,
      action: "Settings updated",
      user: "admin@example.com",
      time: "5 minutes ago",
      status: "success",
    },
    {
      id: 3,
      action: "Failed login attempt",
      user: "unknown@example.com",
      time: "10 minutes ago",
      status: "error",
    },
    {
      id: 4,
      action: "Profile updated",
      user: "jane.smith@example.com",
      time: "15 minutes ago",
      status: "success",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center space-x-4">
          <div className="h-16 w-16 rounded-full bg-blue-600 flex items-center justify-center">
            <span className="text-white text-xl font-bold">
              {user?.firstName?.charAt(0) || user?.email?.charAt(0) || "U"}
            </span>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Welcome back, {user?.firstName || "User"}!
            </h2>
            <p className="text-gray-600">
              Here's what's happening with your account today.
            </p>
          </div>
        </div>
      </div>

      {/* User Info Card */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Account Information
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-sm font-medium text-gray-500">Name</p>
            <p className="text-gray-900">
              {user?.firstName} {user?.lastName}
            </p>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Email</p>
            <p className="text-gray-900">{user?.email}</p>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Role</p>
            <div className="flex items-center space-x-2">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 capitalize">
                {userRole}
              </span>
              {isAdmin() && <Shield className="h-4 w-4 text-blue-600" />}
            </div>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Email Verified</p>
            <div className="flex items-center space-x-2">
              {user?.emailVerified ? (
                <CheckCircle className="h-4 w-4 text-green-600" />
              ) : (
                <XCircle className="h-4 w-4 text-red-600" />
              )}
              <span
                className={
                  user?.emailVerified ? "text-green-600" : "text-red-600"
                }
              >
                {user?.emailVerified ? "Verified" : "Not Verified"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Permissions Card */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Your Permissions
        </h3>
        {permissions.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {permissions.map((permission) => (
              <div
                key={permission}
                className="flex items-center space-x-2 p-3 bg-gray-50 rounded-md"
              >
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span className="text-sm text-gray-700">{permission}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No specific permissions assigned.</p>
        )}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.name} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <Icon className="h-8 w-8 text-gray-400" />
                </div>
                <div className="ml-4 w-0 flex-1">
                  <p className="text-sm font-medium text-gray-500 truncate">
                    {stat.name}
                  </p>
                  <p className="text-lg font-semibold text-gray-900">
                    {stat.value}
                  </p>
                </div>
              </div>
              <div className="mt-4">
                <span
                  className={`inline-flex items-baseline px-2.5 py-0.5 rounded-full text-sm font-medium ${
                    stat.changeType === "positive"
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {stat.change}
                </span>
                <span className="ml-2 text-sm text-gray-500">
                  from last month
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">
            Recent Activity
          </h3>
        </div>
        <div className="divide-y divide-gray-200">
          {recentActivity.map((activity) => (
            <div key={activity.id} className="px-6 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div
                    className={`h-2 w-2 rounded-full ${
                      activity.status === "success"
                        ? "bg-green-400"
                        : "bg-red-400"
                    }`}
                  />
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {activity.action}
                    </p>
                    <p className="text-sm text-gray-500">{activity.user}</p>
                  </div>
                </div>
                <div className="text-sm text-gray-500">{activity.time}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Quick Actions
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="flex items-center justify-center space-x-2 p-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            <User className="h-5 w-5 text-gray-400" />
            <span className="text-sm font-medium text-gray-700">
              View Profile
            </span>
          </button>
          <button className="flex items-center justify-center space-x-2 p-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            <Settings className="h-5 w-5 text-gray-400" />
            <span className="text-sm font-medium text-gray-700">Settings</span>
          </button>
          {isAdmin() && (
            <button className="flex items-center justify-center space-x-2 p-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <Shield className="h-5 w-5 text-gray-400" />
              <span className="text-sm font-medium text-gray-700">
                Admin Panel
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
