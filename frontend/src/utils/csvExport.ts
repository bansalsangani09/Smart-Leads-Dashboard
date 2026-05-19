import type { Lead } from '../types/lead.types';

export const exportToCSV = (leads: Lead[]) => {
  const headers = ['Name', 'Email', 'Status', 'Source', 'Created By', 'Created At'];
  const rows = leads.map((lead) => [
    lead.name,
    lead.email,
    lead.status,
    lead.source,
    lead.createdBy?.name || 'Unknown',
    new Date(lead.createdAt).toLocaleDateString(),
  ]);

  const csvContent =
    'data:text/csv;charset=utf-8,' +
    [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', 'leads_export.csv');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
