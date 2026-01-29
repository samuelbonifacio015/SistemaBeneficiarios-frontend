import React from 'react';

interface BaseProps {
  children: React.ReactNode;
  className?: string;
}

const Table: React.FC<BaseProps> = ({ children, className = '' }) => (
  <div className={`overflow-hidden shadow ring-1 ring-black ring-opacity-5 rounded-lg dark:ring-gray-700 ${className}`}>
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-300 dark:divide-gray-700">
        {children}
      </table>
    </div>
  </div>
);

export const TableHead: React.FC<{children: React.ReactNode}> = ({ children }) => (
  <thead className="bg-gray-50 dark:bg-gray-900">
    {children}
  </thead>
);

export const TableBody: React.FC<BaseProps> = ({ children, className = '' }) => (
  <tbody className={`divide-y divide-gray-200 dark:divide-gray-700 bg-white dark:bg-gray-800 ${className}`}>
    {children}
  </tbody>
);

interface TableRowProps extends BaseProps {
  onClick?: () => void;
}

export const TableRow: React.FC<TableRowProps> = ({ children, className = '', onClick }) => (
  <tr
    onClick={onClick}
    className={`
      ${onClick ? 'cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors' : ''}
      ${className}
    `}
  >
    {children}
  </tr>
);

export const TableHeader: React.FC<BaseProps> = ({ children, className = '' }) => (
  <th
    scope="col"
    className={`py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 dark:text-gray-200 sm:pl-6 ${className}`}
  >
    {children}
  </th>
);

interface TableCellProps extends BaseProps {
  colSpan?: number;
}

export const TableCell: React.FC<TableCellProps> = ({ children, className = '', colSpan }) => (
  <td colSpan={colSpan} className={`whitespace-nowrap py-4 pl-4 pr-3 text-sm text-gray-500 dark:text-gray-400 sm:pl-6 ${className}`}>
    {children}
  </td>
);

export default Table;
