import axios from 'axios';

const BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const api = axios.create({ baseURL: BASE, timeout: 15000 });

// All career frames (Mode B)
export const fetchCareers = () => api.get('/api/careers').then(r => r.data);

// Single career
export const fetchCareer = (name) =>
  api.get(`/api/careers/${encodeURIComponent(name)}`).then(r => r.data);

// All rules
export const fetchRules = () => api.get('/api/rules').then(r => r.data);

// All fields
export const fetchFields = () => api.get('/api/fields').then(r => r.data);

// Run inference (Mode A)
export const runInference = (profile) =>
  api.post('/api/infer', profile).then(r => r.data);

// Health check
export const healthCheck = () => api.get('/api/health').then(r => r.data);
