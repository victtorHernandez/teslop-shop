import axios from 'axios';

export const API_URL =
  (import.meta.env.VITE_API_URL || 'https://teslop-shop-react.onrender.com')
    .replace(/\/api\/?$/, '')
    .replace(/\/$/, '');

const tesloApi = axios.create({
  baseURL: `${API_URL}/api`,
});

tesloApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export { tesloApi };
