import api from './api';

export const billingService = {
  // Get all invoices with pagination and filters
  getInvoices: async (params = {}) => {
    const response = await api.get('/billing/invoices', { params });
    return response.data;
  },

  // Get single invoice by ID
  getInvoiceById: async (id) => {
    const response = await api.get(`/billing/invoices/${id}`);
    return response.data;
  },

  // Create new invoice
  createInvoice: async (data) => {
    const response = await api.post('/billing/invoices', data);
    return response.data;
  },

  // Update invoice (items, discount, notes)
  updateInvoice: async (id, data) => {
    const response = await api.put(`/billing/invoices/${id}`, data);
    return response.data;
  },

  // Process payment
  processPayment: async (id, data) => {
    const response = await api.post(`/billing/invoices/${id}/pay`, data);
    return response.data;
  },

  // Delete invoice
  deleteInvoice: async (id) => {
    const response = await api.delete(`/billing/invoices/${id}`);
    return response.data;
  },

  // Get billing statistics (revenue, pending, etc.)
  getStats: async () => {
    const response = await api.get('/billing/stats');
    return response.data;
  },

  // Generate invoice from appointment
  generateFromAppointment: async (appointmentId) => {
    const response = await api.post(`/billing/invoices/from-appointment/${appointmentId}`);
    return response.data;
  },

  // Update invoice status (for manual overdue marking)
  updateStatus: async (id, status) => {
    const response = await api.patch(`/billing/invoices/${id}/status`, { status });
    return response.data;
  }
};