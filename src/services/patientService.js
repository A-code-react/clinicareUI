import api from './api';
import toast from 'react-hot-toast';

export const patientService = {
  // Get all patients with pagination and filters
  getAll: async (params = {}) => {
    try {
      const response = await api.get('/patients', { params });
      return response.data;
    } catch (error) {
      console.error('Error fetching patients:', error);
      toast.error('Failed to load patients');
      throw error;
    }
  },

  // Get single patient by ID
  getById: async (id) => {
    try {
      const response = await api.get(`/patients/${id}`);
      return response.data;
    } catch (error) {
      toast.error('Failed to load patient details');
      throw error;
    }
  },

  // Create new patient
  create: async (data) => {
    try {
      const response = await api.post('/patients', data);
      toast.success('Patient added successfully!');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add patient');
      throw error;
    }
  },

  // Update patient
  update: async (id, data) => {
    try {
      const response = await api.put(`/patients/${id}`, data);
      toast.success('Patient updated successfully');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update patient');
      throw error;
    }
  },

  // Delete patient
  delete: async (id) => {
    try {
      const response = await api.delete(`/patients/${id}`);
      toast.success('Patient deleted successfully');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete patient');
      throw error;
    }
  },

  // Get patient statistics
  getStats: async () => {
    try {
      const response = await api.get('/patients/stats/summary');
      return response.data;
    } catch (error) {
      console.error('Error fetching stats:', error);
      throw error;
    }
  }
};