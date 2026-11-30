import api from './api';

export const adminService = {
  async getDashboardStats() {
    try {
      const response = await api.get('/admin/dashboard-stats');
      return response.data.data;
    } catch (error) {
      throw error.response?.data?.message || 'Failed to load dashboard totals.';
    }
  },

  async getPaymentReviews() {
    const response = await api.get('/admin/payment-reviews');
    return response.data;
  },

  async reviewPayment(paymentId, decision) {
    try {
      const response = await api.put(`/admin/payment-reviews/${paymentId}`, { decision });
      return response.data;
    } catch (error) {
      throw error.response?.data?.message || 'Unable to review this payment.';
    }
  }
};

export default adminService;
