import React from 'react';
import type { Lead } from '../../types/lead.types';
import { getStatusColor } from '../../utils/helpers';
import { Edit2, Trash2, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

interface LeadsTableProps {
  leads: Lead[];
  onEdit: (lead: Lead) => void;
  onDelete: (id: string) => void;
  isActionLoading?: boolean;
}

export const LeadsTable: React.FC<LeadsTableProps> = ({
  leads,
  onEdit,
  onDelete,
  isActionLoading,
}) => {
  const { user } = useAuth();

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200/80 dark:divide-gray-700/80">
        <thead className="bg-gray-50/80 dark:bg-gray-800/80 border-b border-gray-200 dark:border-gray-700/80 backdrop-blur-xs">
          <tr>
            <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-400 uppercase tracking-wider">Name</th>
            <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-400 uppercase tracking-wider">Email</th>
            <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-400 uppercase tracking-wider">Status</th>
            <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-400 uppercase tracking-wider">Source</th>
            <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-400 uppercase tracking-wider">Created By</th>
            <th className="px-6 py-3.5 text-left text-[11px] font-bold text-gray-400 dark:text-gray-400 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200/60 dark:divide-gray-700/60 transition-colors">
          {leads.map((lead) => (
            <tr key={lead._id} className="group hover:bg-indigo-50/40 dark:hover:bg-indigo-950/20 transition-colors duration-150">
              <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900 dark:text-white">
                <Link to={`/leads/${lead._id}`} className="text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-sm">
                  {lead.name}
                </Link>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">{lead.email}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm">
                <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-semibold rounded-full ring-1 ring-inset ${getStatusColor(lead.status)}`}>
                  <span className="w-1.5 h-1.5 rounded-full bg-current opacity-75"></span>
                  {lead.status}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">{lead.source}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                {lead.createdBy?.name || 'Unknown'}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-1">
                <Link
                  to={`/leads/${lead._id}`}
                  className="inline-flex items-center justify-center p-1.5 rounded-lg text-gray-500 hover:text-gray-700 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-gray-300 dark:hover:bg-gray-700/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 transition-all duration-200"
                  title="View Details"
                  aria-label={`View details for ${lead.name}`}
                >
                  <Eye size={16} />
                </Link>
                <button
                  onClick={() => onEdit(lead)}
                  disabled={isActionLoading}
                  className="inline-flex items-center justify-center p-1.5 rounded-lg text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 dark:text-indigo-400 dark:hover:text-indigo-300 dark:hover:bg-indigo-900/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 transition-all duration-200 disabled:opacity-50"
                  aria-label={`Edit ${lead.name}`}
                >
                  <Edit2 size={16} />
                </button>
                {user?.role === 'Admin' && (
                  <button
                    onClick={() => onDelete(lead._id)}
                    disabled={isActionLoading}
                    className="inline-flex items-center justify-center p-1.5 rounded-lg text-rose-500 hover:text-rose-700 hover:bg-rose-50 dark:text-rose-400 dark:hover:text-rose-300 dark:hover:bg-rose-900/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 transition-all duration-200 disabled:opacity-50"
                    aria-label={`Delete ${lead.name}`}
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
