import React from 'react';
import { HelpCircle } from 'lucide-react';

interface UnsupportedComponentProps {
  type: string;
}

export const UnsupportedComponent: React.FC<UnsupportedComponentProps> = ({ type }) => {
  return (
    <div className="p-4 rounded-xl border border-dashed border-slate-300 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/20 text-slate-600 dark:text-slate-400">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-slate-200/50 dark:bg-slate-800 rounded-lg text-slate-500 shrink-0">
          <HelpCircle className="h-5 w-5" />
        </div>
        <div>
          <h4 className="font-semibold text-sm text-slate-800 dark:text-slate-200">
            Unsupported Component
          </h4>
          <p className="text-xs">
            Type <code className="font-mono text-indigo-600 dark:text-indigo-400 font-bold">"{type}"</code> is not registered in the rendering engine.
          </p>
        </div>
      </div>
    </div>
  );
};
