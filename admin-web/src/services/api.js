import axios from 'axios';
import { API_BASE_URL, getAuthHeaders, setAuthToken } from '../config';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  login: async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    if (response.data.token) {
      setAuthToken(response.data.token);
    }
    return response.data;
  },
  
  logout: () => {
    setAuthToken(null);
  },
  
  getCurrentUser: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  },
};

// Avdhan CRUD
export const avdhanAPI = {
  getAll: () => api.get('/admin/avdhan'),
  create: (data) => api.post('/admin/avdhan', data),
  update: (id, data) => api.put(`/admin/avdhan/${id}`, data),
  delete: (id) => api.delete(`/admin/avdhan/${id}`),
};

// Samagam CRUD
export const samagamAPI = {
  getAll: () => api.get('/admin/samagam'),
  create: (data) => api.post('/admin/samagam', data),
  update: (id, data) => api.put(`/admin/samagam/${id}`, data),
  delete: (id) => api.delete(`/admin/samagam/${id}`),
};

// Patrika CRUD
export const patrikaAPI = {
  getAll: () => api.get('/admin/patrika'),
  create: (data) => api.post('/admin/patrika', data),
  update: (id, data) => api.put(`/admin/patrika/${id}`, data),
  delete: (id) => api.delete(`/admin/patrika/${id}`),
};

// Users Management
export const usersAPI = {
  getAll: () => api.get('/admin/users'),
  update: (id, data) => api.put(`/admin/users/${id}`, data),
  delete: (id) => api.delete(`/admin/users/${id}`),
};

// Donations
export const donationsAPI = {
  getAll: () => api.get('/admin/donations'),
};

// Paath Forms
export const paathFormsAPI = {
  getAll: () => api.get('/admin/paath-forms'),
};

export default api;

