import api from './api';

export const settingsService = {
  // Profile
  updateProfile: async (data) => {
    const response = await api.put('/users/profile', data);
    return response.data;
  },

  // Password
  changePassword: async (data) => {
    const response = await api.put('/users/change-password', data);
    return response.data;
  },

  // Clinic Settings (Admin only)
  getClinicSettings: async () => {
    const response = await api.get('/settings/clinic');
    return response.data;
  },

  updateClinicSettings: async (data) => {
    const response = await api.put('/settings/clinic', data);
    return response.data;
  },

  // Notification Settings
  getNotificationSettings: async () => {
    const response = await api.get('/settings/notifications');
    return response.data;
  },

  updateNotificationSettings: async (data) => {
    const response = await api.put('/settings/notifications', data);
    return response.data;
  },

  // User Management (Admin only)
  getUsers: async (params) => {
    const response = await api.get('/users', { params });
    return response.data;
  },

  updateUserRole: async (userId, role) => {
    const response = await api.put(`/users/${userId}/role`, { role });
    return response.data;
  },

  deleteUser: async (userId) => {
    const response = await api.delete(`/users/${userId}`);
    return response.data;
  },

  // Roles & Permissions (Admin only)
  getRoles: async () => {
    const response = await api.get('/settings/roles');
    return response.data;
  },

  updateRolePermissions: async (roleId, permissions) => {
    const response = await api.put(`/settings/roles/${roleId}`, { permissions });
    return response.data;
  },
};