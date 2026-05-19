import axiosInstance from '../services/axios';
import type { User } from '../types/auth.types';

export const authApi = {
  login: async (credentials: any): Promise<User> => {
    const { data } = await axiosInstance.post<User>('/auth/login', credentials);
    return data;
  },
  
  register: async (userData: any): Promise<User> => {
    const { data } = await axiosInstance.post<User>('/auth/register', userData);
    return data;
  },

  getMe: async (): Promise<User> => {
    const { data } = await axiosInstance.get<User>('/auth/me');
    return data;
  },
};
