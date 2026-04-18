import axios from 'axios';
import { BASE_URL } from './routes';

const axiosClient = axios.create({
  baseURL: BASE_URL,
  timeout: 60000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor — attach auth token
axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('expenseai_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor — handle errors globally
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('expenseai_token');
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

export default axiosClient;
