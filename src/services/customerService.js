import api from './api';

const customerAPI = {
  getAll: (params = {}) => api.get('/customers', { params }).then(res => res.data),
  getOne: (id) => api.get(`/customers/${id}`).then(res => res.data),
  create: (data) => api.post('/customers', data).then(res => res.data),
  update: (id, data) => api.put(`/customers/${id}`, data).then(res => res.data),
  delete: (id) => api.delete(`/customers/${id}`).then(res => res.data),
};

export { customerAPI };
