import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full py-4 text-center border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 transition-colors duration-200">
      <p className="text-sm text-gray-500 dark:text-gray-400">
        <a
          href="https://digitalheroesco.com"
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300 transition-colors"
        >
          Built for Digital Heroes Training Task
        </a>
      </p>
    </footer>
  );
};
