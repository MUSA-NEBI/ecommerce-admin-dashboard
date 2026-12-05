import api from './api';

const productAPI = {
  // Get all products
  getAll: (params = {}) => api.get('/products', { params }).then(res => res.data),
  
  // Get single product
  getOne: (id) => api.get(`/products/${id}`).then(res => res.data),
  
  // Create product
  create: (data) => api.post('/products', data).then(res => res.data),
  
  // Update product
  update: (id, data) => api.put(`/products/${id}`, data).then(res => res.data),
  
  // Delete product
  delete: (id) => api.delete(`/products/${id}`).then(res => res.data),
  
  // Restock product
  restock: (id, quantity) => api.post(`/products/${id}/restock`, { quantity }).then(res => res.data),
};

export { productAPI };
