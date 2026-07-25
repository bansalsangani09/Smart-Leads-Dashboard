import React, { useState, useEffect } from 'react';
import type { Lead } from '../../types/lead.types';
import { leadSchema } from '../../validations/leadSchema';
import { Input } from '../common/Input';
import { Button } from '../common/Button';
import { useAuth } from '../../hooks/useAuth';

interface LeadFormProps {
  onSubmit: (data: Partial<Lead>) => void;
  initialData?: Lead;
  isLoading?: boolean;
}

export const LeadForm: React.FC<LeadFormProps> = ({ onSubmit, initialData, isLoading }) => {
  const { user } = useAuth();
  const [formData, setFormData] = useState<{
    name: string;
    email: string;
    status: Lead['status'];
    source: Lead['source'];
  }>({
    name: '',
    email: '',
    status: 'New',
    source: 'Website',
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name,
        email: initialData.email,
        status: initialData.status,
        source: initialData.source,
      });
    }
  }, [initialData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const { error } = leadSchema.validate(formData, { abortEarly: false });

    if (error) {
      const validationErrors: { [key: string]: string } = {};
      error.details.forEach((detail) => {
        if (detail.context?.key) {
          validationErrors[detail.context.key] = detail.message;
        }
      });
      setErrors(validationErrors);
      return;
    }

    onSubmit(formData);
  };

  const isSalesUser = user?.role === 'Sales User';

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Name"
        id="name"
        name="name"
        value={formData.name}
        onChange={handleChange}
        error={errors.name}
        placeholder="Lead name"
        disabled={isSalesUser}
        required={!isSalesUser}
      />

      <Input
        label="Email"
        id="email"
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        error={errors.email}
        placeholder="Lead email"
        disabled={isSalesUser}
        required={!isSalesUser}
      />

      <div>
        <label htmlFor="status" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Status
        </label>
        <select
          id="status"
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="block w-full px-3 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 sm:text-sm dark:bg-gray-700 dark:text-white cursor-pointer transition-all duration-200"
        >
          <option value="New">New</option>
          <option value="Contacted">Contacted</option>
          <option value="Qualified">Qualified</option>
          <option value="Lost">Lost</option>
        </select>
      </div>

      <div>
        <label htmlFor="source" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          Source
        </label>
        <select
          id="source"
          name="source"
          value={formData.source}
          onChange={handleChange}
          disabled={isSalesUser}
          className="block w-full px-3 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 sm:text-sm dark:bg-gray-700 dark:text-white cursor-pointer transition-all duration-200"
        >
          <option value="Website">Website</option>
          <option value="Instagram">Instagram</option>
          <option value="Referral">Referral</option>
        </select>
      </div>

      <div className="pt-4 flex justify-end space-x-2">
        <Button type="submit" isLoading={isLoading}>
          {initialData ? 'Update Lead' : 'Create Lead'}
        </Button>
      </div>
    </form>
  );
};
