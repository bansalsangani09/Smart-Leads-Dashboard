import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { leadsApi } from '../api/leadsApi';
import { Sidebar } from '../components/layout/Sidebar';
import { Navbar } from '../components/layout/Navbar';
import { Loader } from '../components/common/Loader';
import { ArrowLeft } from 'lucide-react';
import { Footer } from '../components/layout/Footer';
import { getStatusColor, formatDate } from '../utils/helpers';

interface LeadDetailsProps {
  toggleDarkMode: () => void;
  darkMode: boolean;
}

export const LeadDetails: React.FC<LeadDetailsProps> = ({ toggleDarkMode, darkMode }) => {
  const { id } = useParams<{ id: string }>();

  const { data: lead, isLoading, error } = useQuery({
    queryKey: ['lead', id],
    queryFn: () => leadsApi.getLeadById(id!),
    enabled: !!id,
  });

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
        
        <main className="flex-1 p-6 md:p-8 max-w-3xl mx-auto animate-page-entrance">
          <div className="mb-6">
            <Link
              to="/leads"
              className="inline-flex items-center text-sm font-semibold text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300 group transition-colors duration-200"
            >
              <ArrowLeft size={16} className="mr-2 group-hover:-translate-x-0.5 transition-transform duration-200" /> Back to Leads
            </Link>
          </div>

          {isLoading ? (
            <Loader />
          ) : error ? (
            <div className="bg-rose-50 dark:bg-rose-950/40 p-4 rounded-2xl text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800/60 text-sm">
              Lead details failed to load.
            </div>
          ) : lead ? (
            <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-xl shadow-2xl rounded-3xl border border-gray-200/80 dark:border-gray-800/80 transition-colors overflow-hidden">
              <div className="px-6 py-5 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                <div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">{lead.name}</h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{lead.email}</p>
                </div>
                <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${getStatusColor(lead.status)}`}>
                  {lead.status}
                </span>
              </div>
              <div className="px-6 py-5 space-y-4">
                <div>
                  <h4 className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wide">Lead Source</h4>
                  <p className="mt-1 text-sm text-gray-900 dark:text-white">{lead.source}</p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wide">Created By</h4>
                  <p className="mt-1 text-sm text-gray-900 dark:text-white">{lead.createdBy?.name || 'Unknown'}</p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wide">Created At</h4>
                  <p className="mt-1 text-sm text-gray-900 dark:text-white">{formatDate(lead.createdAt)}</p>
                </div>
              </div>
            </div>
          ) : null}
        </main>
      </div>
      <Footer />
    </div>
  );
};
