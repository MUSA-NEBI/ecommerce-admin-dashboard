import api from './api';

const analyticsAPI = {
  getOverview: () => api.get('/analytics/overview').then(res => res.data),
  getRevenue: (params = {}) => api.get('/analytics/revenue', { params }).then(res => res.data),
  getSales: (params = {}) => api.get('/analytics/sales', { params }).then(res => res.data),
  getCustomers: (params = {}) => api.get('/analytics/customers', { params }).then(res => res.data),
  getOrders: (params = {}) => api.get('/analytics/orders', { params }).then(res => res.data),
  getInventory: () => api.get('/analytics/inventory').then(res => res.data),
};

export { analyticsAPI };
