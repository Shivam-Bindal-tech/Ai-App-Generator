import React from 'react';
import { useAppStore } from '../../store/appStore';
import { ComponentConfig } from '../../types/schema';
import { COMPONENT_REGISTRY } from './ComponentRegistry';
import { UnsupportedComponent } from './UnsupportedComponent';
import { ErrorBoundary } from '../common/ErrorBoundary';
import {
  FormSkeleton,
  TableSkeleton,
  StatCardSkeleton,
  DashboardWidgetSkeleton,
} from '../common/Loader';

interface DynamicRendererProps {
  config: ComponentConfig;
}

export const DynamicRenderer: React.FC<DynamicRendererProps> = ({ config }) => {
  const isLoading = useAppStore((state) => state.isLoading);

  // Add defensive guard to survive null or malformed configurations
  if (!config || !config.type) {
    return (
      <div className="p-4 rounded-xl border border-dashed border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/20 text-red-900 dark:text-red-350 font-semibold text-xs text-center select-none">
        Invalid or Missing Component Configuration Structure
      </div>
    );
  }

  // 1. Render Skeletons during global load events
  if (isLoading) {
    switch (config.type) {
      case 'form':
        return <FormSkeleton />;
      case 'table':
        return <TableSkeleton rows={config.props?.pageSize} />;
      case 'stat-card':
        return <StatCardSkeleton />;
      case 'metric':
      case 'info-panel':
        return <DashboardWidgetSkeleton />;
      case 'layout':
        // For layouts, we let the structural layout elements render,
        // and its children will trigger their individual skeletons.
        break;
      default:
        return (
          <div className="h-10 bg-slate-100 dark:bg-slate-800 animate-pulse rounded-lg w-full" />
        );
    }
  }

  // 2. Resolve Component Renderer from Registry
  const RendererComponent = COMPONENT_REGISTRY[config.type];

  // 3. Gracefully handle unknown components
  if (!RendererComponent) {
    return <UnsupportedComponent type={config.type} />;
  }

  // 4. Render with local ErrorBoundary protection
  return (
    <ErrorBoundary componentName={config.type}>
      <RendererComponent config={config} />
    </ErrorBoundary>
  );
};
