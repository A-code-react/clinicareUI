import api from './api';
import toast from 'react-hot-toast';

export const doctorService = {
  // Get all doctors with pagination and filters
  getAll: async (params = {}) => {
    try {
      const response = await api.get('/doctors', { params });
      return response.data;
    } catch (error) {
      console.error('Error fetching doctors:', error);
      toast.error('Failed to load doctors');
      throw error;
    }
  },

  // Get single doctor by ID
  getById: async (id) => {
    try {
      const response = await api.get(`/doctors/${id}`);
      return response.data;
    } catch (error) {
      toast.error('Failed to load doctor details');
      throw error;
    }
  },

  // Create new doctor
  create: async (data) => {
    try {
      const response = await api.post('/doctors', data);
      toast.success('Doctor added successfully!');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add doctor');
      throw error;
    }
  },

  // Update doctor
  update: async (id, data) => {
    try {
      const response = await api.put(`/doctors/${id}`, data);
      toast.success('Doctor updated successfully');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update doctor');
      throw error;
    }
  },

  // Delete doctor
  delete: async (id) => {
    try {
      const response = await api.delete(`/doctors/${id}`);
      toast.success('Doctor deleted successfully');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete doctor');
      throw error;
    }
  },

  // Get all specialties
  getSpecialties: async () => {
    try {
      const response = await api.get('/doctors/specialties');
      return response.data;
    } catch (error) {
      console.error('Error fetching specialties:', error);
      throw error;
    }
  }
};