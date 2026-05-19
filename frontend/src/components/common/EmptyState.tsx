import React from 'react';
import { Inbox } from 'lucide-react';

interface EmptyStateProps {
  message?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  message = 'No leads found matching your criteria.',
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-dashed border-gray-300 dark:border-gray-700 transition-colors">
      <Inbox size={48} className="text-gray-400 mb-4" />
      <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">{message}</p>
    </div>
  );
};
