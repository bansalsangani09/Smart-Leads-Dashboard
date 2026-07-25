import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, UserCheck } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

export const Sidebar: React.FC = () => {
  const { user } = useAuth();

  return (
    <aside className="w-64 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-r border-gray-200/80 dark:border-gray-800/80 sticky top-16 h-[calc(100vh-4rem)] flex flex-col p-4 transition-colors duration-200 hidden md:flex z-30">
      <nav className="space-y-1 flex-1">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `flex items-center px-4 py-2.5 text-sm rounded-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
              isActive
                ? 'bg-indigo-50/80 text-indigo-700 font-semibold dark:bg-indigo-950/50 dark:text-indigo-300'
                : 'text-gray-600 font-medium hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-700/50 dark:hover:text-white'
            }`
          }
        >
          <LayoutDashboard size={18} className="mr-3" />
          Dashboard
        </NavLink>

        <NavLink
          to="/leads"
          className={({ isActive }) =>
            `flex items-center px-4 py-2.5 text-sm rounded-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
              isActive
                ? 'bg-indigo-50/80 text-indigo-700 font-semibold dark:bg-indigo-950/50 dark:text-indigo-300'
                : 'text-gray-600 font-medium hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-700/50 dark:hover:text-white'
            }`
          }
        >
          <Users size={18} className="mr-3" />
          Leads List
        </NavLink>
      </nav>

      {user && (
        <div className="border-t border-gray-200 dark:border-gray-700 pt-4 flex items-center">
          <div className="flex-shrink-0">
            <div className="h-9 w-9 rounded-full bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center text-indigo-600 dark:text-indigo-400 ring-2 ring-white dark:ring-gray-800">
              <UserCheck size={18} />
            </div>
          </div>
          <div className="ml-3">
            <p className="text-xs font-semibold text-gray-700 dark:text-gray-300">{user.name}</p>
            <p className="text-[10px] text-gray-500 dark:text-gray-400 truncate w-32">{user.email}</p>
          </div>
        </div>
      )}
    </aside>
  );
};
