export const LEAD_STATUSES = ['New', 'Contacted', 'Qualified', 'Lost'] as const;
export const LEAD_SOURCES = ['Website', 'Instagram', 'Referral'] as const;

export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
