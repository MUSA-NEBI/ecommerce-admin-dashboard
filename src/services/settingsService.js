import api from './api';

const settingsAPI = {
  // Get all settings
  getSettings: () => api.get('/settings').then(res => res.data),
  
  // Update settings
  updateSettings: (data) => api.put('/settings', data).then(res => res.data),
  
  // Update profile
  updateProfile: (data) => api.put('/settings/profile', data).then(res => res.data),
  
  // Change password
  changePassword: (data) => api.put('/settings/change-password', data).then(res => res.data),
};

const healthAPI = {
  getHealth: () => api.get('/health').then(res => res.data),
};

export { settingsAPI, healthAPI };
