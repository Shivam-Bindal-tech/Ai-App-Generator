import React from 'react';
import { LayoutComponentConfig, ComponentConfig } from '../../types/schema';

// Lazy load DynamicRenderer to break circular dependency layout -> registry -> layout
const DynamicRenderer = React.lazy(() =>
  import('../renderer/DynamicRenderer').then((module) => ({ default: module.DynamicRenderer }))
);

interface LayoutRendererProps {
  config: LayoutComponentConfig;
}

export const LayoutRenderer: React.FC<LayoutRendererProps> = React.memo(({ config }) => {
  // Add defensive fallback destructuring to survive undefined props configs
  const {
    variant = 'stack',
    columns = 1,
    gap = 4,
    direction = 'col',
    align = 'stretch',
    justify = 'start',
    children = [],
  } = config.props || {};

  // Build gap inline style or class
  const gapRem = `${gap * 0.25}rem`;

  // Align-items Tailwind mapper
  const alignClasses = {
    start: 'items-start',
    center: 'items-center',
    end: 'items-end',
    stretch: 'items-stretch',
  };

  // Justify-content Tailwind mapper
  const justifyClasses = {
    start: 'justify-start',
    center: 'justify-center',
    end: 'justify-end',
    between: 'justify-between',
    around: 'justify-around',
  };

  // 1. Responsive Grid Layout Rendering
  if (variant === 'grid') {
    return (
      <div
        className="responsive-grid w-full transition-all duration-300"
        style={
          {
            '--grid-cols': columns,
            gap: gapRem,
          } as React.CSSProperties
        }
      >
        {children.map((childConfig: ComponentConfig) => {
          if (!childConfig) return null;
          const colSpan = childConfig.layout?.colSpan || 1;
          const rowSpan = childConfig.layout?.rowSpan || 1;

          return (
            <div
              key={childConfig.id}
              style={
                {
                  '--col-span': colSpan,
                  '--row-span': rowSpan,
                } as React.CSSProperties
              }
              className="responsive-grid-child w-full"
            >
              <React.Suspense
                fallback={
                  <div className="h-24 bg-slate-100 dark:bg-slate-800 animate-pulse rounded-xl" />
                }
              >
                <DynamicRenderer config={childConfig} />
              </React.Suspense>
            </div>
          );
        })}
      </div>
    );
  }

  // 2. Responsive Flex Layout Rendering
  if (variant === 'flex') {
    // Make row directions wrap responsively: fold on mobile, expand to row on larger devices
    const flexDirClass = direction === 'row' ? 'flex-col sm:flex-row flex-wrap' : 'flex-col';

    return (
      <div
        className={`flex w-full ${flexDirClass} ${alignClasses[align]} ${justifyClasses[justify]} transition-all duration-300`}
        style={{ gap: gapRem }}
      >
        {children.map((childConfig: ComponentConfig) => {
          if (!childConfig) return null;
          return (
            <div key={childConfig.id} className="shrink-0 w-full sm:w-auto">
              <React.Suspense
                fallback={
                  <div className="h-12 w-24 bg-slate-100 dark:bg-slate-800 animate-pulse rounded-lg" />
                }
              >
                <DynamicRenderer config={childConfig} />
              </React.Suspense>
            </div>
          );
        })}
      </div>
    );
  }

  // 3. Stacked Layout Rendering (Vertical full-width elements)
  return (
    <div
      className="flex flex-col w-full items-stretch transition-all duration-300"
      style={{ gap: gapRem }}
    >
      {children.map((childConfig: ComponentConfig) => {
        if (!childConfig) return null;
        return (
          <div key={childConfig.id} className="w-full">
            <React.Suspense
              fallback={
                <div className="h-32 bg-slate-105 dark:bg-slate-850 animate-pulse rounded-xl" />
              }
            >
              <DynamicRenderer config={childConfig} />
            </React.Suspense>
          </div>
        );
      })}
    </div>
  );
});

LayoutRenderer.displayName = 'LayoutRenderer';
