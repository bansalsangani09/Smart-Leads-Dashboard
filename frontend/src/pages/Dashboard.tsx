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
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-200 relative overflow-hidden">
      {/* Ambient AI Background Overlay */}
      <div
        className="fixed inset-0 bg-cover bg-center opacity-10 dark:opacity-20 pointer-events-none mix-blend-luminosity scale-105"
        style={{ backgroundImage: `url('/auth_bg.png')` }}
      />
      <div className="fixed inset-0 bg-gradient-to-b from-indigo-500/5 via-transparent to-transparent pointer-events-none" />

      <Navbar toggleDarkMode={toggleDarkMode} darkMode={darkMode} />
      
      <div className="flex relative z-10">
        <Sidebar />
        
        <main className="flex-1 p-6 md:p-8 max-w-7xl mx-auto animate-page-entrance">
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
                <div className="group bg-white dark:bg-gray-800/90 backdrop-blur-sm p-6 rounded-2xl shadow-sm hover:shadow-xl border border-gray-200/80 dark:border-gray-700/80 flex items-center justify-between hover:-translate-y-1 transition-all duration-200 ease-out">
                  <div>
                    <p className="text-[11px] font-bold text-gray-400 dark:text-gray-400 uppercase tracking-wider">Total Leads</p>
                    <h3 className="text-3xl font-black tracking-tight text-gray-900 dark:text-white mt-1.5">{totalLeads}</h3>
                  </div>
                  <div className="p-3.5 rounded-xl bg-indigo-50/80 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 ring-1 ring-indigo-500/10 dark:ring-indigo-400/20 group-hover:scale-110 transition-transform duration-200">
                    <Users size={22} className="stroke-[2.25]" />
                  </div>
                </div>

                <div className="group bg-white dark:bg-gray-800/90 backdrop-blur-sm p-6 rounded-2xl shadow-sm hover:shadow-xl border border-gray-200/80 dark:border-gray-700/80 flex items-center justify-between hover:-translate-y-1 transition-all duration-200 ease-out">
                  <div>
                    <p className="text-[11px] font-bold text-gray-400 dark:text-gray-400 uppercase tracking-wider">Qualified Leads</p>
                    <h3 className="text-3xl font-black tracking-tight text-emerald-600 dark:text-emerald-400 mt-1.5">{statusCounts.Qualified}</h3>
                  </div>
                  <div className="p-3.5 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 ring-1 ring-emerald-500/10 dark:ring-emerald-400/20 group-hover:scale-110 transition-transform duration-200">
                    <Star size={22} className="stroke-[2.25]" />
                  </div>
                </div>

                <div className="group bg-white dark:bg-gray-800/90 backdrop-blur-sm p-6 rounded-2xl shadow-sm hover:shadow-xl border border-gray-200/80 dark:border-gray-700/80 flex items-center justify-between hover:-translate-y-1 transition-all duration-200 ease-out">
                  <div>
                    <p className="text-[11px] font-bold text-gray-400 dark:text-gray-400 uppercase tracking-wider">Conversion Rate</p>
                    <h3 className="text-3xl font-black tracking-tight text-indigo-600 dark:text-indigo-400 mt-1.5">{conversionRate}%</h3>
                  </div>
                  <div className="p-3.5 rounded-xl bg-indigo-50/80 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 ring-1 ring-indigo-500/10 dark:ring-indigo-400/20 group-hover:scale-110 transition-transform duration-200">
                    <TrendingUp size={22} className="stroke-[2.25]" />
                  </div>
                </div>

                <div className="group bg-white dark:bg-gray-800/90 backdrop-blur-sm p-6 rounded-2xl shadow-sm hover:shadow-xl border border-gray-200/80 dark:border-gray-700/80 flex items-center justify-between hover:-translate-y-1 transition-all duration-200 ease-out">
                  <div>
                    <p className="text-[11px] font-bold text-gray-400 dark:text-gray-400 uppercase tracking-wider">Contacted</p>
                    <h3 className="text-3xl font-black tracking-tight text-amber-600 dark:text-amber-400 mt-1.5">{statusCounts.Contacted}</h3>
                  </div>
                  <div className="p-3.5 rounded-xl bg-amber-50/80 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 ring-1 ring-amber-500/10 dark:ring-amber-400/20 group-hover:scale-110 transition-transform duration-200">
                    <BarChart size={22} className="stroke-[2.25]" />
                  </div>
                </div>
              </div>

              {/* Leaderboard Chart / Grid */}
              <div className="bg-white dark:bg-gray-800/90 backdrop-blur-sm p-6 rounded-2xl shadow-sm border border-gray-200/80 dark:border-gray-700/80 transition-colors">
                <div className="flex items-center space-x-2 mb-6">
                  <Award className="text-indigo-600 dark:text-indigo-400" size={22} />
                  <h2 className="text-lg font-bold text-gray-900 dark:text-white">Agent Leaderboard</h2>
                </div>

                {Object.keys(
                  leads.reduce((acc: any, lead) => {
                    const name = lead.createdBy?.name || 'Unknown';
                    acc[name] = (acc[name] || 0) + 1;
                    return acc;
                  }, {})
                ).length === 0 ? (
                  <div className="py-12 text-center flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-indigo-50 dark:bg-indigo-950/50 flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-3">
                      <Award size={24} />
                    </div>
                    <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">No agent activity recorded yet</p>
                    <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">Logged leads will automatically populate the leaderboard ranks.</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200/80 dark:divide-gray-700/80">
                      <thead className="bg-gray-50/80 dark:bg-gray-800/80 border-b border-gray-200 dark:border-gray-700/80">
                        <tr>
                          <th className="px-6 py-3 text-left text-[11px] font-bold text-gray-400 dark:text-gray-400 uppercase tracking-wider">Rank</th>
                          <th className="px-6 py-3 text-left text-[11px] font-bold text-gray-400 dark:text-gray-400 uppercase tracking-wider">Agent Name</th>
                          <th className="px-6 py-3 text-left text-[11px] font-bold text-gray-400 dark:text-gray-400 uppercase tracking-wider">Total Leads Logged</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200/60 dark:divide-gray-700/60">
                        {Object.entries(
                          leads.reduce((acc: any, lead) => {
                            const name = lead.createdBy?.name || 'Unknown';
                            acc[name] = (acc[name] || 0) + 1;
                            return acc;
                          }, {})
                        )
                          .sort((a: any, b: any) => b[1] - a[1])
                          .map(([agentName, count]: any, index) => (
                            <tr key={agentName} className="hover:bg-indigo-50/30 dark:hover:bg-indigo-950/20 transition-colors duration-150">
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900 dark:text-white">
                                <span className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold ${
                                  index === 0 ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 ring-2 ring-amber-400/40 shadow-xs' :
                                  index === 1 ? 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 ring-2 ring-slate-400/40' :
                                  index === 2 ? 'bg-amber-50 text-amber-900 dark:bg-amber-900/40 dark:text-amber-400 ring-2 ring-amber-600/30' :
                                  'bg-gray-50 text-gray-500 dark:bg-gray-700/50 dark:text-gray-400'
                                }`}>{index + 1}</span>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">
                                {agentName}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-indigo-600 dark:text-indigo-400 font-bold">
                                {count} Leads
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}
        </main>
      </div>
      <Footer />
    </div>
  );
};
