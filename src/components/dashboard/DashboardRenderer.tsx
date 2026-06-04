import React from 'react';
import * as Icons from 'lucide-react';
import { Card } from '../common/Card';
import {
  StatCardComponentConfig,
  MetricComponentConfig,
  InfoPanelComponentConfig,
  AlertComponentConfig,
  TextComponentConfig,
  DividerComponentConfig,
} from '../../types/schema';

// Helper to resolve Lucide Icons dynamically from string configurations (with strong typing)
const DynamicIcon: React.FC<{ name?: string; className?: string }> = ({
  name,
  className = 'h-5 w-5',
}) => {
  if (!name) return null;

  // Format kebab-case or snake_case string to CamelCase matching Lucide exports
  const camelName = name
    .split(/[-_]/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join('');

  // Cast Icons object to strict Record map to eliminate 'any' usage
  const iconsMap = Icons as unknown as Record<
    string,
    React.ComponentType<{ className?: string }>
  >;
  const IconComponent = iconsMap[camelName] || iconsMap[name];

  if (!IconComponent) {
    // Return a default trending icon if not found
    const Fallback = Icons.TrendingUp;
    return <Fallback className={className} />;
  }

  return <IconComponent className={className} />;
};

/**
 * StatCard component to show numerical and financial statistics.
 */
export const StatCardRenderer: React.FC<{ config: StatCardComponentConfig }> = React.memo(
  ({ config }) => {
    // Add defensive fallback block to prevent crashes on undefined configurations
    const { title = '', value = '', change, changeType = 'neutral', icon } = config.props || {};

    // Style tags for indicators
    const indicatorStyles = {
      positive:
        'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 dark:text-emerald-450 border border-emerald-100 dark:border-emerald-900/30',
      negative:
        'text-red-600 bg-red-50 dark:bg-red-950/20 dark:text-red-450 border border-red-100 dark:border-red-900/30',
      neutral:
        'text-slate-600 bg-slate-50 dark:bg-slate-950/20 dark:text-slate-400 border border-slate-100 dark:border-slate-800',
    };

    return (
      <Card className="hover:border-slate-350 dark:hover:border-slate-750 transition-all select-none">
        <div className="flex justify-between items-start gap-2">
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-450 tracking-wider uppercase">
            {title}
          </span>
          {icon && (
            <div className="p-2 rounded-lg bg-indigo-50 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400">
              <DynamicIcon name={icon} className="h-4 w-4" />
            </div>
          )}
        </div>

        <div className="mt-4 space-y-2">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-550 font-mono tracking-tight">
            {value}
          </h2>
          {change && (
            <div className="flex items-center gap-1.5">
              <span
                className={`inline-flex items-center rounded-full px-2 py-0.5 text-3xs font-medium ${indicatorStyles[changeType]}`}
              >
                {change}
              </span>
            </div>
          )}
        </div>
      </Card>
    );
  }
);
StatCardRenderer.displayName = 'StatCardRenderer';

/**
 * Metric Progress indicator showing progress towards a numeric target.
 */
export const MetricRenderer: React.FC<{ config: MetricComponentConfig }> = React.memo(
  ({ config }) => {
    // Add defensive fallback block to prevent crashes on undefined configurations
    const { title = '', value = 0, target = 100, unit = '' } = config.props || {};
    const percentage = Math.min(Math.round((value / Math.max(target, 1)) * 100), 100);

    return (
      <Card title={title}>
        <div className="space-y-4">
          <div className="flex justify-between items-baseline">
            <span className="text-2xl font-bold font-mono text-slate-900 dark:text-slate-50">
              {unit}
              {value.toLocaleString()}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-450 font-medium">
              Goal: {unit}
              {target.toLocaleString()} ({percentage}%)
            </span>
          </div>

          {/* CSS progress bar */}
          <div className="h-3 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden border border-slate-200/50 dark:border-slate-750">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 to-indigo-600 dark:from-indigo-600 dark:to-indigo-500 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>
      </Card>
    );
  }
);
MetricRenderer.displayName = 'MetricRenderer';

/**
 * InfoPanel detailing metadata/cluster info items.
 */
export const InfoPanelRenderer: React.FC<{ config: InfoPanelComponentConfig }> = React.memo(
  ({ config }) => {
    // Add defensive fallback block to prevent crashes on undefined configurations
    const { title = '', content, items = [] } = config.props || {};

    return (
      <Card title={title} description={content}>
        {items.length > 0 ? (
          <div className="divide-y divide-slate-100 dark:divide-slate-800/60 mt-1">
            {items.map((item, idx) => (
              <div key={idx} className="py-2.5 flex justify-between items-center text-sm">
                <span className="text-slate-500 dark:text-slate-400 font-medium">
                  {item.label}
                </span>
                <span className="font-semibold text-slate-800 dark:text-slate-100">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-xs text-slate-400 dark:text-slate-550 italic py-4 text-center">
            No statistics available.
          </div>
        )}
      </Card>
    );
  }
);
InfoPanelRenderer.displayName = 'InfoPanelRenderer';

/**
 * Alert status banner component.
 */
export const AlertRenderer: React.FC<{ config: AlertComponentConfig }> = React.memo(
  ({ config }) => {
    // Add defensive fallback block to prevent crashes on undefined configurations
    const { title, message = '', variant = 'info' } = config.props || {};

    const themes = {
      info: {
        border: 'border-blue-200 dark:border-blue-900/30',
        bg: 'bg-blue-50/70 dark:bg-blue-950/20',
        text: 'text-blue-950 dark:text-blue-200',
        desc: 'text-blue-800/90 dark:text-blue-300',
        icon: Icons.Info,
        iconClass: 'text-blue-600 dark:text-blue-400',
      },
      success: {
        border: 'border-emerald-200 dark:border-emerald-900/30',
        bg: 'bg-emerald-50/70 dark:bg-emerald-950/20',
        text: 'text-emerald-950 dark:text-emerald-250',
        desc: 'text-emerald-800/90 dark:text-emerald-300',
        icon: Icons.CheckCircle2,
        iconClass: 'text-emerald-600 dark:text-emerald-455',
      },
      warning: {
        border: 'border-amber-200 dark:border-amber-900/30',
        bg: 'bg-amber-50/70 dark:bg-amber-950/20',
        text: 'text-amber-950 dark:text-amber-200',
        desc: 'text-amber-800/90 dark:text-amber-300',
        icon: Icons.AlertTriangle,
        iconClass: 'text-amber-650 dark:text-amber-450',
      },
      error: {
        border: 'border-red-200 dark:border-red-900/30',
        bg: 'bg-red-50/70 dark:bg-red-950/20',
        text: 'text-red-950 dark:text-red-200',
        desc: 'text-red-800/90 dark:text-red-300',
        icon: Icons.XCircle,
        iconClass: 'text-red-650 dark:text-red-400',
      },
    };

    const currentTheme = themes[variant] || themes.info;
    const Icon = currentTheme.icon;

    return (
      <div
        className={`p-4 rounded-xl border flex items-start gap-3 select-none ${currentTheme.border} ${currentTheme.bg} ${currentTheme.text}`}
      >
        <Icon className={`h-5 w-5 shrink-0 mt-0.5 ${currentTheme.iconClass}`} />
        <div className="space-y-0.5">
          {title && <h5 className="font-bold text-sm leading-tight">{title}</h5>}
          <p className={`text-xs ${currentTheme.desc}`}>{message}</p>
        </div>
      </div>
    );
  }
);
AlertRenderer.displayName = 'AlertRenderer';

/**
 * Text renderer (headers, body content)
 */
export const TextRenderer: React.FC<{ config: TextComponentConfig }> = React.memo(({ config }) => {
  // Add defensive fallback block to prevent crashes on undefined configurations
  const { content = '', variant = 'p' } = config.props || {};

  switch (variant) {
    case 'h1':
      return (
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-slate-50 tracking-tight">
          {content}
        </h1>
      );
    case 'h2':
      return (
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 tracking-tight">
          {content}
        </h2>
      );
    case 'h3':
      return (
        <h3 className="text-xl font-semibold text-slate-800 dark:text-slate-200 tracking-tight">
          {content}
        </h3>
      );
    case 'muted':
      return (
        <p className="text-xs text-slate-505 dark:text-slate-450 leading-relaxed">{content}</p>
      );
    case 'p':
    default:
      return (
        <p className="text-sm text-slate-650 dark:text-slate-305 leading-relaxed">{content}</p>
      );
  }
});
TextRenderer.displayName = 'TextRenderer';

/**
 * Divider line renderer
 */
export const DividerRenderer: React.FC<{ config: DividerComponentConfig }> = React.memo(() => {
  return <hr className="border-slate-200 dark:border-slate-800 my-1" />;
});
DividerRenderer.displayName = 'DividerRenderer';
