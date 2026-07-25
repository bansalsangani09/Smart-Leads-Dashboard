export const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const getStatusColor = (status: string): string => {
  switch (status) {
    case 'New':
      return 'bg-blue-50 text-blue-700 ring-blue-700/20 dark:bg-blue-950/60 dark:text-blue-300 dark:ring-blue-400/30';
    case 'Contacted':
      return 'bg-amber-50 text-amber-700 ring-amber-700/20 dark:bg-amber-950/60 dark:text-amber-300 dark:ring-amber-400/30';
    case 'Qualified':
      return 'bg-emerald-50 text-emerald-700 ring-emerald-700/20 dark:bg-emerald-950/60 dark:text-emerald-300 dark:ring-emerald-400/30';
    case 'Lost':
      return 'bg-rose-50 text-rose-700 ring-rose-700/20 dark:bg-rose-950/60 dark:text-rose-300 dark:ring-rose-400/30';
    default:
      return 'bg-gray-50 text-gray-700 ring-gray-700/20 dark:bg-gray-800 dark:text-gray-300 dark:ring-gray-600/30';
  }
};
