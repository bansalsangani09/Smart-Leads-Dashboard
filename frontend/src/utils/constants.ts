export const LEAD_STATUSES = ['New', 'Contacted', 'Qualified', 'Lost'] as const;
export const LEAD_SOURCES = ['Website', 'Instagram', 'Referral'] as const;

export const API_URL = import.meta.env.VITE_API_URL || 'https://smart-leads-dashboard-4xyj.onrender.com/api';
