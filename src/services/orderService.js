import api from './api';

const orderAPI = {
  getAll: (params = {}) => api.get('/orders', { params }).then(res => res.data),
  getOne: (id) => api.get(`/orders/${id}`).then(res => res.data),
  create: (data) => api.post('/orders', data).then(res => res.data),
  update: (id, data) => api.put(`/orders/${id}`, data).then(res => res.data),
  delete: (id) => api.delete(`/orders/${id}`).then(res => res.data),
};

export { orderAPI };
