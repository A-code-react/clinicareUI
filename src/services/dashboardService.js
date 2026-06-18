import api from './api';

export const dashboardService = {
  // Get dashboard statistics
  getDashboardStats: async () => {
    const response = await api.get('/reports/dashboard');
    return response.data;
  },

  // Get revenue trend data
  getRevenueTrend: async (groupBy = 'week', startDate, endDate) => {
    const params = { groupBy };
    if (startDate) params.startDate = startDate;
    if (endDate) params.endDate = endDate;
    const response = await api.get('/reports/revenue', { params });
    return response.data;
  },

  // Get recent activities (combine recent patients, appointments, payments)
  getRecentActivities: async () => {
    // Fetch recent patients
    const patientsRes = await api.get('/patients', { params: { limit: 5, sortBy: 'createdAt', sortOrder: 'desc' } });
    // Fetch recent appointments
    const appointmentsRes = await api.get('/appointments', { params: { limit: 5, sortBy: 'createdAt', sortOrder: 'desc' } });
    // Fetch recent invoices
    const invoicesRes = await api.get('/billing/invoices', { params: { limit: 5, sortBy: 'createdAt', sortOrder: 'desc' } });
    
    return {
      success: true,
      data: {
        patients: patientsRes.data.data || [],
        appointments: appointmentsRes.data.data || [],
        invoices: invoicesRes.data.data || []
      }
    };
  },

  // Get recent appointments
  getRecentAppointments: async (limit = 5) => {
    const response = await api.get('/appointments', { 
      params: { limit, sortBy: 'date', sortOrder: 'asc' } 
    });
    return response.data;
  },

  // Get appointment status statistics
  getAppointmentStats: async () => {
    const response = await api.get('/appointments/stats/summary');
    return response.data;
  },

  // Get top performing doctors
  getTopDoctors: async (limit = 5) => {
    const response = await api.get('/reports/doctors', { params: { limit } });
    return response.data;
  },

  // Get room statistics
  getRoomStats: async () => {
    const response = await api.get('/rooms/stats');
    return response.data;
  }
};