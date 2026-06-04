// Strong TypeScript interfaces for AI App Generator configurations.

export type ComponentType =
  | 'layout'
  | 'form'
  | 'table'
  | 'stat-card'
  | 'metric'
  | 'info-panel'
  | 'alert'
  | 'text'
  | 'divider';

export interface BaseComponentConfig {
  id: string;
  type: ComponentType;
  layout?: {
    colSpan?: number; // for grid layouts (1-12)
    rowSpan?: number;
    className?: string; // custom styling bypass if needed
  };
}

// Layout configuration (nested components support)
export interface LayoutComponentConfig extends BaseComponentConfig {
  type: 'layout';
  props: {
    variant: 'grid' | 'flex' | 'stack';
    columns?: number; // for grid
    gap?: number; // 0, 1, 2, 3, 4, 6, 8, etc. (Tailwind spacing)
    direction?: 'row' | 'col'; // for flex
    align?: 'start' | 'center' | 'end' | 'stretch';
    justify?: 'start' | 'center' | 'end' | 'between' | 'around';
    children: ComponentConfig[];
  };
}

// Form fields validation rules
export interface FieldValidation {
  required?: boolean;
  requiredMessage?: string;
  minLength?: number;
  maxLength?: number;
  min?: number;
  max?: number;
  pattern?: string;
  patternMessage?: string;
}

// Form field option interface (for select, radio, checkbox groups)
export interface FieldOption {
  label: string;
  value: string;
}

// Form field type definition
export interface FormField {
  name: string;
  type: 'text' | 'email' | 'password' | 'number' | 'textarea' | 'select' | 'checkbox' | 'radio' | 'date';
  label: string;
  placeholder?: string;
  defaultValue?: string | number | boolean | string[];
  validation?: FieldValidation;
  options?: FieldOption[];
}

// Form configuration
export interface FormComponentConfig extends BaseComponentConfig {
  type: 'form';
  props: {
    title?: string;
    description?: string;
    submitText?: string;
    fields: FormField[];
  };
}

// Table column configuration
export interface TableColumn {
  key: string;
  header: string;
  sortable?: boolean;
  searchable?: boolean;
}

// Table configuration
export interface TableComponentConfig extends BaseComponentConfig {
  type: 'table';
  props: {
    title?: string;
    columns: TableColumn[];
    dataSource: Record<string, string | number | boolean | null | undefined>[];
    pageSize?: number;
    searchPlaceholder?: string;
  };
}

// Stat Card configuration (for dashboards)
export interface StatCardComponentConfig extends BaseComponentConfig {
  type: 'stat-card';
  props: {
    title: string;
    value: string | number;
    change?: string;
    changeType?: 'positive' | 'negative' | 'neutral';
    icon?: string; // Lucide icon name string
  };
}

// Metric bar/indicator configuration
export interface MetricComponentConfig extends BaseComponentConfig {
  type: 'metric';
  props: {
    title: string;
    value: number;
    target: number;
    unit?: string;
  };
}

// Info Panel configuration
export interface InfoPanelComponentConfig extends BaseComponentConfig {
  type: 'info-panel';
  props: {
    title: string;
    content?: string;
    items?: Array<{ label: string; value: string }>;
  };
}

// Alert configuration
export interface AlertComponentConfig extends BaseComponentConfig {
  type: 'alert';
  props: {
    title?: string;
    message: string;
    variant?: 'info' | 'success' | 'warning' | 'error';
  };
}

// Text block configuration
export interface TextComponentConfig extends BaseComponentConfig {
  type: 'text';
  props: {
    content: string;
    variant?: 'h1' | 'h2' | 'h3' | 'p' | 'muted';
  };
}

// Divider configuration
export interface DividerComponentConfig extends BaseComponentConfig {
  type: 'divider';
  props?: Record<string, never>;
}

// Recursive type definition for any supported component configuration
export type ComponentConfig =
  | LayoutComponentConfig
  | FormComponentConfig
  | TableComponentConfig
  | StatCardComponentConfig
  | MetricComponentConfig
  | InfoPanelComponentConfig
  | AlertComponentConfig
  | TextComponentConfig
  | DividerComponentConfig;

// Main root JSON structure
export interface AppConfig {
  title: string;
  description?: string;
  theme?: 'light' | 'dark';
  root: ComponentConfig;
}
