import api from './api';
import toast from 'react-hot-toast';

export const prescriptionService = {
  // Get all prescriptions with pagination and filters
  getAll: async (params = {}) => {
    try {
      const response = await api.get('/prescriptions', { params });
      return response.data;
    } catch (error) {
      console.error('Error fetching prescriptions:', error);
      toast.error('Failed to load prescriptions');
      throw error;
    }
  },

  // Get single prescription by ID
  getById: async (id) => {
    try {
      const response = await api.get(`/prescriptions/${id}`);
      return response.data;
    } catch (error) {
      toast.error('Failed to load prescription details');
      throw error;
    }
  },

  // Create new prescription
  create: async (data) => {
    try {
      const response = await api.post('/prescriptions', data);
      toast.success('Prescription created successfully!');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create prescription');
      throw error;
    }
  },

  // Update prescription
  update: async (id, data) => {
    try {
      const response = await api.put(`/prescriptions/${id}`, data);
      toast.success('Prescription updated successfully');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update prescription');
      throw error;
    }
  },

  // Delete prescription
  delete: async (id) => {
    try {
      const response = await api.delete(`/prescriptions/${id}`);
      toast.success('Prescription deleted successfully');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete prescription');
      throw error;
    }
  },

  // Get prescriptions by patient
  getByPatient: async (patientId) => {
    try {
      const response = await api.get(`/prescriptions/patient/${patientId}`);
      return response.data;
    } catch (error) {
      toast.error('Failed to load patient prescriptions');
      throw error;
    }
  },

  // Get prescriptions by doctor
  getByDoctor: async (doctorId) => {
    try {
      const response = await api.get(`/prescriptions/doctor/${doctorId}`);
      return response.data;
    } catch (error) {
      toast.error('Failed to load doctor prescriptions');
      throw error;
    }
  },

  // Get prescription statistics
  getStats: async () => {
    try {
      const response = await api.get('/prescriptions/stats/summary');
      return response.data;
    } catch (error) {
      console.error('Error fetching prescription stats:', error);
      throw error;
    }
  }
};