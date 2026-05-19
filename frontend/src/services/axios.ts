import axios from 'axios';
import { tokenService } from './tokenService';

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://smart-leads-dashboard-4xyj.onrender.com/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

axiosInstance.interceptors.request.use(
  (config) => {
    const token = tokenService.getToken();
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default axiosInstance;
