import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';
const API = axios.create({ baseURL: API_URL });

API.interceptors.request.use(cfg => {
  const token = localStorage.getItem('veritas_token');
  if (token) cfg.headers.Authorization = `Bearer ${token}`;
  return cfg;
});

export const login = (data) => API.post('/api/auth/login', data);
export const signup = (data) => API.post('/api/auth/signup', data);
export const getMe = () => API.get('/api/auth/me');
export const analyzeText = (data) => API.post('/api/analyze/text', data);
export const analyzeSocial = (data) => API.post('/api/analyze/social', data);
export const analyzeImage = () => API.post('/api/analyze/image');
export const getHeadlines = () => API.get('/api/news/headlines');
export const getDashboardStats = () => API.get('/api/dashboard/stats');
export const checkHealth = () => API.get('/api/health');
