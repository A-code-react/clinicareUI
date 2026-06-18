import api from './api';
import toast from 'react-hot-toast';

export const appointmentService = {
  // Get all appointments with pagination and filters
  getAll: async (params = {}) => {
    try {
      const response = await api.get('/appointments', { params });
      return response.data;
    } catch (error) {
      console.error('Error fetching appointments:', error);
      toast.error('Failed to load appointments');
      throw error;
    }
  },

  // Get single appointment by ID
  getById: async (id) => {
    try {
      const response = await api.get(`/appointments/${id}`);
      return response.data;
    } catch (error) {
      toast.error('Failed to load appointment details');
      throw error;
    }
  },

  // Create new appointment
  create: async (data) => {
    try {
      const response = await api.post('/appointments', data);
      toast.success('Appointment booked successfully!');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to book appointment');
      throw error;
    }
  },

  // Update appointment
  update: async (id, data) => {
    try {
      const response = await api.put(`/appointments/${id}`, data);
      toast.success('Appointment updated successfully');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update appointment');
      throw error;
    }
  },

  // Update appointment status
  updateStatus: async (id, status) => {
    try {
      const response = await api.patch(`/appointments/${id}/status`, { status });
      toast.success(`Appointment marked as ${status}`);
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update status');
      throw error;
    }
  },

  // Delete appointment
  delete: async (id) => {
    try {
      const response = await api.delete(`/appointments/${id}`);
      toast.success('Appointment deleted successfully');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete appointment');
      throw error;
    }
  },

  // Get available time slots
  getAvailableSlots: async (doctorId, date) => {
    try {
      const response = await api.get(`/appointments/available-slots?doctorId=${doctorId}&date=${date}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching available slots:', error);
      throw error;
    }
  },

  // Get appointment statistics
  getStats: async () => {
    try {
      const response = await api.get('/appointments/stats/summary');
      return response.data;
    } catch (error) {
      console.error('Error fetching stats:', error);
      throw error;
    }
  }
};