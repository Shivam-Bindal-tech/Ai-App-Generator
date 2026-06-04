import React from 'react';
import { LayoutRenderer } from '../layout/LayoutRenderer';
import { FormRenderer } from '../form/FormRenderer';
import { TableRenderer } from '../table/TableRenderer';
import {
  StatCardRenderer,
  MetricRenderer,
  InfoPanelRenderer,
  AlertRenderer,
  TextRenderer,
  DividerRenderer,
} from '../dashboard/DashboardRenderer';

// Registry of component components by type
export const COMPONENT_REGISTRY: Record<string, React.ComponentType<any>> = {
  layout: LayoutRenderer,
  form: FormRenderer,
  table: TableRenderer,
  'stat-card': StatCardRenderer,
  metric: MetricRenderer,
  'info-panel': InfoPanelRenderer,
  alert: AlertRenderer,
  text: TextRenderer,
  divider: DividerRenderer,
};
