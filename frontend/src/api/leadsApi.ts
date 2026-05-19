import axiosInstance from '../services/axios';
import type { Lead, LeadsResponse } from '../types/lead.types';

export const leadsApi = {
  getLeads: async (params: any): Promise<LeadsResponse> => {
    const { data } = await axiosInstance.get<LeadsResponse>('/leads', { params });
    return data;
  },

  getLeadById: async (id: string): Promise<Lead> => {
    const { data } = await axiosInstance.get<Lead>(`/leads/${id}`);
    return data;
  },

  createLead: async (leadData: Partial<Lead>): Promise<Lead> => {
    const { data } = await axiosInstance.post<Lead>('/leads', leadData);
    return data;
  },

  updateLead: async (id: string, leadData: Partial<Lead>): Promise<Lead> => {
    const { data } = await axiosInstance.put<Lead>(`/leads/${id}`, leadData);
    return data;
  },

  deleteLead: async (id: string): Promise<void> => {
    await axiosInstance.delete(`/leads/${id}`);
  },

  exportLeads: async (params: any): Promise<Blob> => {
    const { data } = await axiosInstance.get('/leads/export', {
      params,
      responseType: 'blob',
    });
    return data;
  },
};
