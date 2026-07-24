import React, { useState, useEffect } from 'react';
import { useLeads } from '../hooks/useLeads';
import { useDebounce } from '../hooks/useDebounce';
import { useAuth } from '../hooks/useAuth';
import { leadsApi } from '../api/leadsApi';
import { Sidebar } from '../components/layout/Sidebar';
import { Navbar } from '../components/layout/Navbar';
import { FilterBar } from '../components/leads/FilterBar';
import { LeadsTable } from '../components/leads/LeadsTable';
import { Pagination } from '../components/leads/Pagination';
import { Modal } from '../components/common/Modal';
import { LeadForm } from '../components/leads/LeadForm';
import { EmptyState } from '../components/common/EmptyState';
import { SkeletonTable } from '../components/leads/SkeletonTable';
import { Plus, Download } from 'lucide-react';
import type { Lead } from '../types/lead.types';
import { Footer } from '../components/layout/Footer';
import toast from 'react-hot-toast';

interface LeadsProps {
  toggleDarkMode: () => void;
  darkMode: boolean;
}

export const Leads: React.FC<LeadsProps> = ({ toggleDarkMode, darkMode }) => {
  const { user } = useAuth();
  const [search, setSearch] = useState('');
  const debouncedSearch = useDebounce(search, 500);
  const [status, setStatus] = useState('');
  const [source, setSource] = useState('');
  const [sort, setSort] = useState('Latest');
  const [page, setPage] = useState(1);

  // Reset pagination page to 1 when search query changes
  useEffect(() => {
    setPage(1);
  }, [debouncedSearch]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingLead, setEditingLead] = useState<Lead | undefined>(undefined);
  const [deletingLeadId, setDeletingLeadId] = useState<string | null>(null);

  const { leadsQuery, createMutation, updateMutation, deleteMutation } = useLeads({
    search: debouncedSearch,
    status,
    source,
    sort,
    page,
    limit: 10,
  });

  const leads = leadsQuery.data?.leads || [];
  const pagination = leadsQuery.data?.pagination || { total: 0, page: 1, pages: 1 };

  const handleExport = async () => {
    const toastId = toast.loading('Exporting leads...');
    try {
      const data = await leadsApi.exportLeads({ search: debouncedSearch, status, source, sort });
      const url = window.URL.createObjectURL(new Blob([data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'leads_export.csv');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      toast.success('Leads exported successfully!', { id: toastId });
    } catch (error) {
      console.error('Error exporting leads:', error);
      toast.error('Failed to export leads', { id: toastId });
    }
  };

  const handleEdit = (lead: Lead) => {
    setEditingLead(lead);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    setDeletingLeadId(id);
  };

  const confirmDelete = () => {
    if (deletingLeadId) {
      deleteMutation.mutate(deletingLeadId, {
        onSuccess: () => {
          toast.success('Lead deleted successfully!');
          setDeletingLeadId(null);
        },
        onError: (err: any) => {
          toast.error(err.response?.data?.message || 'Failed to delete lead');
          setDeletingLeadId(null);
        }
      });
    }
  };

  const handleSubmit = (leadData: Partial<Lead>) => {
    if (editingLead) {
      const dataToSubmit = user?.role === 'Sales User'
        ? { status: leadData.status }
        : leadData;

      updateMutation.mutate(
        { id: editingLead._id, leadData: dataToSubmit },
        {
          onSuccess: () => {
            setIsModalOpen(false);
            setEditingLead(undefined);
            toast.success('Lead updated successfully!');
          },
          onError: (err: any) => {
            toast.error(err.response?.data?.message || 'Failed to update lead');
          }
        }
      );
    } else {
      createMutation.mutate(leadData, {
        onSuccess: () => {
          setIsModalOpen(false);
          toast.success('Lead created successfully!');
        },
        onError: (err: any) => {
          toast.error(err.response?.data?.message || 'Failed to create lead');
        }
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <Navbar toggleDarkMode={toggleDarkMode} darkMode={darkMode} />
      
      <div className="flex">
        <Sidebar />
        
        <main className="flex-1 p-6 md:p-8 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Leads Management</h1>
              <p className="text-sm text-gray-500 dark:text-gray-400">View and manage all registered leads.</p>
            </div>
            
            <div className="flex space-x-3 mt-4 md:mt-0">
              {user?.role === 'Admin' && (
                <button
                  onClick={handleExport}
                  className="flex items-center px-4 py-2 bg-white border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 dark:bg-gray-800 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700 transition-colors"
                >
                  <Download size={16} className="mr-2" /> Export CSV
                </button>
              )}
              
              {user?.role === 'Admin' && (
                <button
                  onClick={() => {
                    setEditingLead(undefined);
                    setIsModalOpen(true);
                  }}
                  className="flex items-center px-4 py-2 bg-indigo-600 border border-transparent rounded-md shadow-sm text-sm font-medium text-white hover:bg-indigo-700 transition-colors"
                >
                  <Plus size={16} className="mr-2" /> Add Lead
                </button>
              )}
            </div>
          </div>

          <FilterBar
            search={search}
            onSearchChange={setSearch}
            status={status}
            onStatusChange={(val) => { setStatus(val); setPage(1); }}
            source={source}
            onSourceChange={(val) => { setSource(val); setPage(1); }}
            sort={sort}
            onSortChange={(val) => { setSort(val); setPage(1); }}
          />

          {leadsQuery.isLoading ? (
            <SkeletonTable />
          ) : leads.length === 0 ? (
            <EmptyState />
          ) : (
            <div className="bg-white dark:bg-gray-800 shadow rounded-lg transition-colors overflow-hidden">
              <LeadsTable
                leads={leads}
                onEdit={handleEdit}
                onDelete={handleDelete}
                isActionLoading={updateMutation.isPending || deleteMutation.isPending}
              />
              
              <Pagination
                currentPage={pagination.page}
                totalPages={pagination.pages}
                onPageChange={setPage}
              />
            </div>
          )}
        </main>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingLead(undefined);
        }}
        title={editingLead ? 'Edit Lead' : 'Create New Lead'}
      >
        <LeadForm
          onSubmit={handleSubmit}
          initialData={editingLead}
          isLoading={createMutation.isPending || updateMutation.isPending}
        />
      </Modal>

      <Modal
        isOpen={deletingLeadId !== null}
        onClose={() => setDeletingLeadId(null)}
        title="Confirm Delete"
      >
        <div className="space-y-4">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Are you sure you want to delete this lead? This action is permanent and cannot be undone.
          </p>
          <div className="flex justify-end space-x-3">
            <button
              onClick={() => setDeletingLeadId(null)}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={confirmDelete}
              disabled={deleteMutation.isPending}
              className="px-4 py-2 bg-red-650 hover:bg-red-700 border border-transparent rounded-md text-sm font-medium text-white disabled:opacity-50 transition-colors"
            >
              {deleteMutation.isPending ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        </div>
      </Modal>
      <Footer />
    </div>
  );
};
