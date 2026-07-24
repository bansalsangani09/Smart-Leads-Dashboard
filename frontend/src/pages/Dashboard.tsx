import React from 'react';
import { useLeads } from '../hooks/useLeads';
import { useAuth } from '../hooks/useAuth';
import { Loader } from '../components/common/Loader';
import { Sidebar } from '../components/layout/Sidebar';
import { Navbar } from '../components/layout/Navbar';
import { BarChart, Users, Star, Award, TrendingUp } from 'lucide-react';
import { Footer } from '../components/layout/Footer';

interface DashboardProps {
  toggleDarkMode: () => void;
  darkMode: boolean;
}

export const Dashboard: React.FC<DashboardProps> = ({ toggleDarkMode, darkMode }) => {
  const { user } = useAuth();
  
  // Fetch overall statistics
  const { leadsQuery } = useLeads({ limit: 100 });
  const leads = leadsQuery.data?.leads || [];

  const totalLeads = leads.length;
  const statusCounts = leads.reduce((acc: any, curr) => {
    acc[curr.status] = (acc[curr.status] || 0) + 1;
    return acc;
  }, { New: 0, Contacted: 0, Qualified: 0, Lost: 0 });

  const conversionRate = totalLeads ? Math.round((statusCounts.Qualified / totalLeads) * 100) : 0;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <Navbar toggleDarkMode={toggleDarkMode} darkMode={darkMode} />
      
      <div className="flex">
        <Sidebar />
        
        <main className="flex-1 p-6 md:p-8 max-w-7xl mx-auto">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Welcome back, {user?.name}!</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">Here's your leaderboard and stats breakdown.</p>
          </div>

          {leadsQuery.isLoading ? (
            <Loader />
          ) : (
            <div className="space-y-6">
              {/* Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border dark:border-gray-700 flex items-center justify-between transition-colors">
                  <div>
                    <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Total Leads</p>
                    <h3 className="text-3xl font-extrabold text-gray-900 dark:text-white mt-1">{totalLeads}</h3>
                  </div>
                  <div className="p-3 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400">
                    <Users size={24} />
                  </div>
                </div>

                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border dark:border-gray-700 flex items-center justify-between transition-colors">
                  <div>
                    <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Qualified Leads</p>
                    <h3 className="text-3xl font-extrabold text-green-600 dark:text-green-400 mt-1">{statusCounts.Qualified}</h3>
                  </div>
                  <div className="p-3 rounded-full bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400">
                    <Star size={24} />
                  </div>
                </div>

                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border dark:border-gray-700 flex items-center justify-between transition-colors">
                  <div>
                    <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Conversion Rate</p>
                    <h3 className="text-3xl font-extrabold text-indigo-600 dark:text-indigo-400 mt-1">{conversionRate}%</h3>
                  </div>
                  <div className="p-3 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400">
                    <TrendingUp size={24} />
                  </div>
                </div>

                <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border dark:border-gray-700 flex items-center justify-between transition-colors">
                  <div>
                    <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase">Contacted</p>
                    <h3 className="text-3xl font-extrabold text-yellow-600 dark:text-yellow-400 mt-1">{statusCounts.Contacted}</h3>
                  </div>
                  <div className="p-3 rounded-full bg-yellow-50 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400">
                    <BarChart size={24} />
                  </div>
                </div>
              </div>

              {/* Leaderboard Chart / Grid */}
              <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border dark:border-gray-700 transition-colors">
                <div className="flex items-center space-x-2 mb-6">
                  <Award className="text-indigo-600 dark:text-indigo-400" size={24} />
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">Agent Leaderboard</h2>
                </div>

                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                    <thead>
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Rank</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Agent Name</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Total Leads Logged</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                      {/* Compute top agents */}
                      {Object.entries(
                        leads.reduce((acc: any, lead) => {
                          const name = lead.createdBy?.name || 'Unknown';
                          acc[name] = (acc[name] || 0) + 1;
                          return acc;
                        }, {})
                      )
                        .sort((a: any, b: any) => b[1] - a[1])
                        .map(([agentName, count]: any, index) => (
                          <tr key={agentName} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-extrabold text-gray-900 dark:text-white">
                              #{index + 1}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">
                              {agentName}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-indigo-600 dark:text-indigo-400 font-semibold">
                              {count} Leads
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
      <Footer />
    </div>
  );
};
