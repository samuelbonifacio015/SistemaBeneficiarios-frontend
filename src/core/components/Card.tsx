import React from 'react';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  padding?: string;
  noShadow?: boolean;
}

const Card: React.FC<CardProps> = ({
  children,
  className = '',
  padding = 'p-6',
  noShadow = false,
  ...props
}) => {
  return (
    <div
      className={`
        bg-white dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700 overflow-hidden
        ${!noShadow ? 'shadow-lg shadow-gray-200/50 dark:shadow-none' : ''}
        ${padding}
        ${className}
      `}
      {...props}
    >
      {children}
    </div>
  );
};

interface BaseProps {
    children: React.ReactNode;
    className?: string;
}

export const CardHeader: React.FC<BaseProps> = ({ children, className = '' }) => (
  <div className={`mb-4 ${className}`}>
    {children}
  </div>
);

export const CardTitle: React.FC<BaseProps> = ({ children, className = '' }) => (
  <h3 className={`text-lg font-semibold text-gray-900 dark:text-white ${className}`}>
    {children}
  </h3>
);

export const CardContent: React.FC<BaseProps> = ({ children, className = '' }) => (
  <div className={className}>
    {children}
  </div>
);

export const CardFooter: React.FC<BaseProps> = ({ children, className = '' }) => (
  <div className={`mt-6 flex items-center ${className}`}>
    {children}
  </div>
);

export default Card;
