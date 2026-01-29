import React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

const Input: React.FC<InputProps> = ({
  label,
  error,
  id,
  className = '',
  type = 'text',
  icon,
  ...props
}) => {
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={id} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          {label}
        </label>
      )}
      <div className="relative rounded-md shadow-sm">
        {icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            {icon}
          </div>
        )}
        <input
          id={id}
          type={type}
          className={`
            block w-full rounded-lg border-gray-300 dark:border-gray-600 shadow-sm 
            bg-white dark:bg-gray-800 text-gray-900 dark:text-white
            focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm 
            transition-colors duration-200
            disabled:bg-gray-50 dark:disabled:bg-gray-900 disabled:text-gray-500
            ${icon ? 'pl-10' : 'pl-3'} 
            ${error ? 'border-red-300 text-red-900 placeholder-red-300 focus:border-red-500 focus:ring-red-500' : ''}
            ${className}
          `}
          {...props}
        />
      </div>
      {error && (
        <p className="mt-1 text-sm text-red-600 animate-fadeIn">
          {error}
        </p>
      )}
    </div>
  );
};

export default Input;
