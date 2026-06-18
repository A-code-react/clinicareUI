import api from './api';

export const roomService = {
  // Get all rooms with pagination and filters
  getAll: async (params = {}) => {
    const response = await api.get('/rooms', { params });
    return response.data;
  },

  // Get single room by ID
  getById: async (id) => {
    const response = await api.get(`/rooms/${id}`);
    return response.data;
  },

  // Create new room
   create: async (data) => {
    try {
      const response = await api.post('/rooms', data);
      return response.data;
    } catch (error) {
      // ✅ Make sure error is thrown with proper message
      console.error('API Error in create:', error.response?.data);
      throw error;
    }
  },

  // Update room
  update: async (id, data) => {
    const response = await api.put(`/rooms/${id}`, data);
    return response.data;
  },

  // Delete room
  delete: async (id) => {
    const response = await api.delete(`/rooms/${id}`);
    return response.data;
  },

  // Assign patient to room
  assignPatient: async (id, data) => {
    const response = await api.post(`/rooms/${id}/assign`, data);
    return response.data;
  },

  // Discharge patient from room
  dischargePatient: async (id) => {
    const response = await api.post(`/rooms/${id}/discharge`);
    return response.data;
  },

  // Get room statistics
  getStats: async () => {
    const response = await api.get('/rooms/stats');
    return response.data;
  },
  update: async (id, data) => {
  const response = await api.put(`/rooms/${id}`, data);
  return response.data;
},
checkPatientAssignment: async (patientId) => {
  const response = await api.get('/rooms', { 
    params: { 
      currentPatientId: patientId, 
      status: 'occupied' 
    } 
  });
  return response.data;
},
  // Add this to existing roomService
getPatientCurrentRoom: async (patientId) => {
  const response = await api.get('/rooms', { 
    params: { 
      currentPatientId: patientId, 
      status: 'occupied',
      limit: 1 
    } 
  });
  return response.data;
},
};