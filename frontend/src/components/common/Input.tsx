import React, { useState } from 'react';
import { Eye, EyeOff, AlertCircle } from 'lucide-react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  type = 'text',
  className = '',
  id,
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPasswordType = type === 'password';
  const effectiveType = isPasswordType ? (showPassword ? 'text' : 'password') : type;

  return (
    <div className="w-full">
      {label && (
        <label htmlFor={id} className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          id={id}
          type={effectiveType}
          className={`block w-full px-3.5 py-2.5 border rounded-xl shadow-xs text-sm text-gray-900 dark:text-white dark:bg-gray-700/80 dark:border-gray-600 dark:placeholder-gray-400 focus:outline-none focus-visible:ring-2 transition-all duration-200 ${
            isPasswordType ? 'pr-10' : ''
          } ${
            error
              ? 'border-rose-400 dark:border-rose-500/80 focus-visible:ring-rose-500/20 focus-visible:border-rose-500'
              : 'border-gray-300/80 dark:border-gray-600/80 focus-visible:ring-indigo-500/20 focus-visible:border-indigo-500'
          } ${className}`}
          {...props}
        />
        {isPasswordType && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-md my-1 mr-1"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
      {error && (
        <div className="flex items-center gap-1.5 mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
          <AlertCircle size={14} className="shrink-0" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};
