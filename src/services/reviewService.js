import api from './api';

const reviewAPI = {
  getAll: (params = {}) => api.get('/reviews', { params }).then(res => res.data),
  getOne: (id) => api.get(`/reviews/${id}`).then(res => res.data),
  create: (data) => api.post('/reviews', data).then(res => res.data),
  update: (id, data) => api.put(`/reviews/${id}`, data).then(res => res.data),
  delete: (id) => api.delete(`/reviews/${id}`).then(res => res.data),
};

export { reviewAPI };
