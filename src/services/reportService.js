import api from './api';

export const reportService = {
  getDashboardStats: async () => {
    const response = await api.get('/reports/dashboard');
    return response.data;
  },

  getRevenueAnalytics: async (params) => {
    const response = await api.get('/reports/revenue', { params });
    return response.data;
  },

  getPatientAnalytics: async (params) => {
    const response = await api.get('/reports/patients', { params });
    return response.data;
  },

  getAppointmentAnalytics: async (params) => {
    const response = await api.get('/reports/appointments', { params });
    return response.data;
  },

  getDoctorPerformance: async (params) => {
    const response = await api.get('/reports/doctors', { params });
    return response.data;
  },

  getTopServices: async (params) => {
    const response = await api.get('/reports/services', { params });
    return response.data;
  },

  exportReport: async (params) => {
    const response = await api.get('/reports/export', { params });
    return response.data;
  }
};