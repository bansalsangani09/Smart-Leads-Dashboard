import React from 'react';

export const SkeletonTable: React.FC = () => {
  return (
    <div className="overflow-x-auto bg-white dark:bg-gray-800 shadow-sm rounded-lg border border-gray-200 dark:border-gray-700 animate-pulse">
      <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
        <thead className="bg-gray-50 dark:bg-gray-700">
          <tr>
            <th className="px-6 py-3"><div className="h-4 bg-gray-200 dark:bg-gray-600 rounded-md w-16 animate-shimmer"></div></th>
            <th className="px-6 py-3"><div className="h-4 bg-gray-200 dark:bg-gray-600 rounded-md w-24 animate-shimmer"></div></th>
            <th className="px-6 py-3"><div className="h-4 bg-gray-200 dark:bg-gray-600 rounded-md w-16 animate-shimmer"></div></th>
            <th className="px-6 py-3"><div className="h-4 bg-gray-200 dark:bg-gray-600 rounded-md w-16 animate-shimmer"></div></th>
            <th className="px-6 py-3"><div className="h-4 bg-gray-200 dark:bg-gray-600 rounded-md w-20 animate-shimmer"></div></th>
            <th className="px-6 py-3"><div className="h-4 bg-gray-200 dark:bg-gray-600 rounded-md w-16 animate-shimmer"></div></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
          {[1, 2, 3, 4, 5].map((idx) => (
            <tr key={idx} className="hover:bg-gray-50 dark:hover:bg-gray-75">
              <td className="px-6 py-4"><div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-md w-24 animate-shimmer"></div></td>
              <td className="px-6 py-4"><div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-md w-40 animate-shimmer"></div></td>
              <td className="px-6 py-4"><div className="h-6 bg-gray-200 dark:bg-gray-700 rounded-full w-16 animate-shimmer"></div></td>
              <td className="px-6 py-4"><div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-md w-20 animate-shimmer"></div></td>
              <td className="px-6 py-4"><div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-md w-24 animate-shimmer"></div></td>
              <td className="px-6 py-4 flex space-x-3"><div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-md w-6 animate-shimmer"></div><div className="h-4 bg-gray-200 dark:bg-gray-700 rounded-md w-6 animate-shimmer"></div></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
