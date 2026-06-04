import React from 'react';
import { Loader2 } from 'lucide-react';

interface LoaderProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  label?: string;
}

export const Loader: React.FC<LoaderProps> = ({ className = '', size = 'md', label }) => {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12',
  };

  return (
    <div className={`flex flex-col items-center justify-center gap-2 py-8 ${className}`}>
      <Loader2 className={`animate-spin text-indigo-600 dark:text-indigo-400 ${sizeClasses[size]}`} />
      {label && <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{label}</p>}
    </div>
  );
};

// Skeleton components for skeleton loading states (configured with aria-hidden to satisfy accessibility standards)

export const StatCardSkeleton: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4 animate-pulse select-none"
    >
      <div className="flex justify-between items-center">
        <div className="h-4 bg-slate-200 dark:bg-slate-850 rounded w-1/3"></div>
        <div className="h-6 bg-slate-200 dark:bg-slate-850 rounded-full w-6"></div>
      </div>
      <div className="space-y-2">
        <div className="h-7 bg-slate-200 dark:bg-slate-850 rounded w-1/2"></div>
        <div className="h-3 bg-slate-200 dark:bg-slate-850 rounded w-2/3"></div>
      </div>
    </div>
  );
};

export const TableSkeleton: React.FC<{ rows?: number }> = ({ rows = 5 }) => {
  return (
    <div
      aria-hidden="true"
      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden animate-pulse select-none"
    >
      <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-850 flex justify-between items-center">
        <div className="h-4 bg-slate-200 dark:bg-slate-850 rounded w-1/4"></div>
        <div className="h-8 bg-slate-200 dark:bg-slate-850 rounded w-1/6"></div>
      </div>
      <div className="p-5 space-y-4">
        {/* Table Header skeleton */}
        <div className="grid grid-cols-4 gap-4 pb-2 border-b border-slate-100 dark:border-slate-800">
          <div className="h-3 bg-slate-200 dark:bg-slate-850 rounded w-3/4"></div>
          <div className="h-3 bg-slate-200 dark:bg-slate-850 rounded w-2/3"></div>
          <div className="h-3 bg-slate-200 dark:bg-slate-850 rounded w-1/2"></div>
          <div className="h-3 bg-slate-200 dark:bg-slate-850 rounded w-1/3"></div>
        </div>
        {/* Table Rows skeleton */}
        {Array.from({ length: rows }).map((_, idx) => (
          <div key={idx} className="grid grid-cols-4 gap-4 py-2">
            <div className="h-3 bg-slate-200 dark:bg-slate-850 rounded w-4/5"></div>
            <div className="h-3 bg-slate-200 dark:bg-slate-850 rounded w-3/5"></div>
            <div className="h-3 bg-slate-200 dark:bg-slate-850 rounded w-1/2"></div>
            <div className="h-3 bg-slate-200 dark:bg-slate-850 rounded w-1/4"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const FormSkeleton: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-5 animate-pulse select-none"
    >
      <div className="space-y-2 pb-2 border-b border-slate-100 dark:border-slate-800">
        <div className="h-4 bg-slate-200 dark:bg-slate-850 rounded w-1/3"></div>
        <div className="h-3 bg-slate-200 dark:bg-slate-850 rounded w-2/3"></div>
      </div>
      <div className="space-y-4">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div key={idx} className="space-y-2">
            <div className="h-3 bg-slate-200 dark:bg-slate-850 rounded w-1/6"></div>
            <div className="h-9 bg-slate-200 dark:bg-slate-850 rounded w-full"></div>
          </div>
        ))}
        <div className="h-9 bg-slate-200 dark:bg-slate-850 rounded w-1/4 mt-4"></div>
      </div>
    </div>
  );
};

export const DashboardWidgetSkeleton: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4 animate-pulse select-none"
    >
      <div className="h-4 bg-slate-200 dark:bg-slate-850 rounded w-1/2"></div>
      <div className="h-3 bg-slate-200 dark:bg-slate-850 rounded w-3/4"></div>
      <div className="h-4 bg-slate-200 dark:bg-slate-850 rounded-full w-full"></div>
      <div className="h-3 bg-slate-200 dark:bg-slate-850 rounded w-1/3"></div>
    </div>
  );
};
