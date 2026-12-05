import api from './api';

const categoryAPI = {
  getAll: (params = {}) => api.get('/categories', { params }).then(res => res.data),
  getOne: (id) => api.get(`/categories/${id}`).then(res => res.data),
  create: (data) => api.post('/categories', data).then(res => res.data),
  update: (id, data) => api.put(`/categories/${id}`, data).then(res => res.data),
  delete: (id) => api.delete(`/categories/${id}`).then(res => res.data),
};

export { categoryAPI };
