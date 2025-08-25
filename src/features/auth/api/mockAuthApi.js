// Mock API service for demonstration purposes
// In production, this would be replaced with real API calls

const mockUsers = {
  'admin@example.com': {
    id: 1,
    firstName: 'Admin',
    lastName: 'User',
    email: 'admin@example.com',
    role: 'admin',
    permissions: [
      'users:read',
      'users:write',
      'admin:access',
      'settings:read',
      'settings:write',
      'settings:security',
      'settings:privacy',
      'settings:notifications',
    ],
    emailVerified: true,
    twoFactorEnabled: false,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-15T10:30:00Z',
  },
  'user@example.com': {
    id: 2,
    firstName: 'Regular',
    lastName: 'User',
    email: 'user@example.com',
    role: 'user',
    permissions: [
      'content:read',
      'content:write',
      'settings:read',
    ],
    emailVerified: true,
    twoFactorEnabled: false,
    createdAt: '2024-01-05T00:00:00Z',
    updatedAt: '2024-01-14T16:45:00Z',
  },
  'moderator@example.com': {
    id: 3,
    firstName: 'Moderator',
    lastName: 'User',
    email: 'moderator@example.com',
    role: 'moderator',
    permissions: [
      'users:read',
      'content:moderate',
      'settings:read',
      'settings:privacy',
    ],
    emailVerified: true,
    twoFactorEnabled: true,
    createdAt: '2024-01-10T00:00:00Z',
    updatedAt: '2024-01-15T09:15:00Z',
  },
};

const mockTokens = {
  'admin@example.com': {
    token: 'mock-admin-token-123',
    refreshToken: 'mock-admin-refresh-token-123',
  },
  'user@example.com': {
    token: 'mock-user-token-456',
    refreshToken: 'mock-user-refresh-token-456',
  },
  'moderator@example.com': {
    token: 'mock-moderator-token-789',
    refreshToken: 'mock-moderator-refresh-token-789',
  },
};

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const mockAuthApi = {
  login: async (credentials) => {
    await delay(1000); // Simulate network delay
    
    const user = mockUsers[credentials.email];
    const tokens = mockTokens[credentials.email];
    
    if (!user || credentials.password !== 'Admin123!' && credentials.password !== 'User123!') {
      throw new Error('Invalid email or password');
    }
    
    return {
      user,
      token: tokens.token,
      refreshToken: tokens.refreshToken,
    };
  },

  register: async (userData) => {
    await delay(1500);
    
    // Simulate registration success
    return {
      message: 'User registered successfully',
      user: {
        id: Date.now(),
        ...userData,
        role: 'user',
        permissions: ['content:read'],
        emailVerified: false,
        twoFactorEnabled: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    };
  },

  logout: async (token) => {
    await delay(500);
    return { message: 'Logged out successfully' };
  },

  refreshToken: async (refreshToken) => {
    await delay(800);
    
    // Find user by refresh token
    const userEmail = Object.keys(mockTokens).find(
      email => mockTokens[email].refreshToken === refreshToken
    );
    
    if (!userEmail) {
      throw new Error('Invalid refresh token');
    }
    
    const tokens = mockTokens[userEmail];
    
    return {
      token: tokens.token,
      refreshToken: tokens.refreshToken,
    };
  },

  getCurrentUser: async () => {
    await delay(600);
    
    // In a real app, this would extract user info from the token
    // For demo purposes, return admin user
    return mockUsers['admin@example.com'];
  },

  updateProfile: async (userData) => {
    await delay(1000);
    
    return {
      message: 'Profile updated successfully',
      user: {
        ...mockUsers['admin@example.com'],
        ...userData,
        updatedAt: new Date().toISOString(),
      },
    };
  },

  changePassword: async (passwordData) => {
    await delay(1000);
    
    if (passwordData.currentPassword !== 'Admin123!') {
      throw new Error('Current password is incorrect');
    }
    
    return { message: 'Password changed successfully' };
  },

  requestPasswordReset: async (email) => {
    await delay(800);
    
    if (!mockUsers[email]) {
      throw new Error('User not found');
    }
    
    return { message: 'Password reset email sent' };
  },

  resetPassword: async (resetData) => {
    await delay(1000);
    
    return { message: 'Password reset successfully' };
  },

  verifyEmail: async (token) => {
    await delay(800);
    
    return { message: 'Email verified successfully' };
  },

  resendVerification: async (email) => {
    await delay(600);
    
    return { message: 'Verification email sent' };
  },

  enableTwoFactor: async () => {
    await delay(1000);
    
    return { 
      message: 'Two-factor authentication enabled',
      qrCode: 'data:image/png;base64,mock-qr-code-data',
      secret: 'mock-secret-key',
    };
  },

  verifyTwoFactor: async (code) => {
    await delay(800);
    
    if (code !== '123456') {
      throw new Error('Invalid verification code');
    }
    
    return { message: 'Two-factor authentication verified' };
  },

  disableTwoFactor: async (code) => {
    await delay(800);
    
    if (code !== '123456') {
      throw new Error('Invalid verification code');
    }
    
    return { message: 'Two-factor authentication disabled' };
  },

  getUserSessions: async () => {
    await delay(600);
    
    return [
      {
        id: 1,
        device: 'Chrome on Windows',
        location: 'New York, US',
        lastActive: '2024-01-15T10:30:00Z',
        isCurrent: true,
      },
      {
        id: 2,
        device: 'Safari on iPhone',
        location: 'New York, US',
        lastActive: '2024-01-14T16:45:00Z',
        isCurrent: false,
      },
    ];
  },

  revokeSession: async (sessionId) => {
    await delay(500);
    
    return { message: 'Session revoked successfully' };
  },

  revokeAllSessions: async () => {
    await delay(800);
    
    return { message: 'All sessions revoked successfully' };
  },
};
