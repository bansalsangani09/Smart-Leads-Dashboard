import React from 'react';
import type { Lead } from '../../types/lead.types';
import { getStatusColor, formatDate } from '../../utils/helpers';
import { Calendar, Tag, ShieldAlert } from 'lucide-react';

interface LeadCardProps {
  lead: Lead;
}

export const LeadCard: React.FC<LeadCardProps> = ({ lead }) => {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 hover:-translate-y-0.5 hover:shadow-md transition-all duration-300">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-bold text-gray-900 dark:text-white">{lead.name}</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">{lead.email}</p>
        </div>
        <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${getStatusColor(lead.status)}`}>
          {lead.status}
        </span>
      </div>

      <div className="space-y-2 mt-4 pt-4 border-t border-gray-100 dark:border-gray-700 text-sm text-gray-600 dark:text-gray-300">
        <div className="flex items-center">
          <Tag size={16} className="mr-2 text-gray-400" />
          <span>Source: {lead.source}</span>
        </div>
        <div className="flex items-center">
          <Calendar size={16} className="mr-2 text-gray-400" />
          <span>Created: {formatDate(lead.createdAt)}</span>
        </div>
        <div className="flex items-center">
          <ShieldAlert size={16} className="mr-2 text-gray-400" />
          <span>Assigned To: {lead.createdBy?.name || 'Unknown'}</span>
        </div>
      </div>
    </div>
  );
};
