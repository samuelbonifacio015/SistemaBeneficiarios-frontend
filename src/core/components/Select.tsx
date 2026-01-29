import React from 'react';

export interface SelectOption {
  value: string | number;
  label: string;
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options?: SelectOption[];
  placeholder?: string | null;
}

const Select: React.FC<SelectProps> = ({
  label,
  error,
  id,
  className = '',
  options = [],
  placeholder = '-- Seleccione --',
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
        <select
          id={id}
          className={`
            block w-full rounded-lg border-gray-300 dark:border-gray-600 shadow-sm
            bg-white dark:bg-gray-800 text-gray-900 dark:text-white
            focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm 
            transition-colors duration-200
            disabled:bg-gray-50 dark:disabled:bg-gray-900 disabled:text-gray-500
            py-2 px-3
            ${error ? 'border-red-300 text-red-900 placeholder-red-300 focus:border-red-500 focus:ring-red-500' : ''}
            ${className}
          `}
          {...props}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
      {error && (
        <p className="mt-1 text-sm text-red-600 animate-fadeIn">
          {error}
        </p>
      )}
    </div>
  );
};

export default Select;
