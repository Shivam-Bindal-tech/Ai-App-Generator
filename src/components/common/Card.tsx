import React, { HTMLAttributes } from 'react';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  title?: string;
  description?: string;
  headerAction?: React.ReactNode;
  variant?: 'default' | 'outline' | 'flat';
}

export const Card: React.FC<CardProps> = ({
  className = '',
  title,
  description,
  headerAction,
  variant = 'default',
  children,
  ...props
}) => {
  // Styles based on variant
  const bgStyles = {
    default:
      'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm shadow-slate-100 dark:shadow-none',
    outline: 'border border-slate-300 dark:border-slate-700 bg-transparent',
    flat: 'bg-slate-50 dark:bg-slate-950/40 border border-transparent',
  };

  return (
    <div className={`rounded-xl overflow-hidden ${bgStyles[variant]} ${className}`} {...props}>
      {(title || description || headerAction) && (
        <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-850 flex items-center justify-between gap-4">
          <div className="space-y-1">
            {title && (
              <h3 className="font-semibold text-slate-800 dark:text-slate-100 tracking-tight leading-none text-base">
                {title}
              </h3>
            )}
            {description && (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {description}
              </p>
            )}
          </div>
          {headerAction && <div className="shrink-0">{headerAction}</div>}
        </div>
      )}
      <div className="p-5">{children}</div>
    </div>
  );
};
