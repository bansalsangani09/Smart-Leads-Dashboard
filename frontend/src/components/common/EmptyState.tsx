import React from 'react';
import { Inbox } from 'lucide-react';

interface EmptyStateProps {
  message?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  message = 'No leads found matching your criteria.',
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-8 text-center bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-dashed border-gray-300 dark:border-gray-700 transition-colors">
      <div className="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center mb-5">
        <Inbox size={28} className="text-gray-400 dark:text-gray-500" />
      </div>
      <p className="text-gray-600 dark:text-gray-300 text-sm font-semibold mb-1">{message}</p>
      <p className="text-gray-400 dark:text-gray-500 text-xs">Try adjusting your search or filter criteria.</p>
    </div>
  );
};
