import api from './api';

// Get token from localStorage
const getToken = () => localStorage.getItem('token');

// Set auth header (kept for backward compatibility, but api.js handles this via interceptor)
const getAuthHeader = () => {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// Register user
const register = async (userData) => {
  const response = await api.post('/auth/register', userData);
  if (response.data.token) {
    localStorage.setItem('token', response.data.token);
    localStorage.setItem('user', JSON.stringify(response.data.data));
  }
  return response.data;
};

// Login user
const login = async (credentials) => {
  const response = await api.post('/auth/login', credentials);
  if (response.data.token) {
    localStorage.setItem('token', response.data.token);
    localStorage.setItem('user', JSON.stringify(response.data.data));
  }
  return response.data;
};

// Logout user
const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

// Get current user
const getCurrentUser = () => {
  const userStr = localStorage.getItem('user');
  return userStr ? JSON.parse(userStr) : null;
};

// Check if user is authenticated
const isAuthenticated = () => {
  return !!getToken();
};

// Check if user is admin
const isAdmin = () => {
  const user = getCurrentUser();
  return user && user.role === 'admin';
};

// Get user profile from server
const getMe = async () => {
  const response = await api.get('/auth/me');
  return response.data;
};

export const authAPI = {
  register,
  login,
  logout,
  getCurrentUser,
  isAuthenticated,
  isAdmin,
  getMe,
  getToken,
  getAuthHeader
};
