import { z } from 'zod';

// Layout schema properties
const LayoutPropsSchema = z.object({
  colSpan: z.number().min(1).max(12).optional(),
  rowSpan: z.number().min(1).optional(),
  className: z.string().optional(),
});

// Form field validation schema properties
const FieldValidationSchema = z.object({
  required: z.boolean().optional(),
  requiredMessage: z.string().optional(),
  minLength: z.number().nonnegative().optional(),
  maxLength: z.number().nonnegative().optional(),
  min: z.number().optional(),
  max: z.number().optional(),
  pattern: z.string().optional(),
  patternMessage: z.string().optional(),
});

// Form field option
const FieldOptionSchema = z.object({
  label: z.string(),
  value: z.string(),
});

// Form field schema
const FormFieldSchema = z.object({
  name: z.string().min(1, 'Field name is required'),
  type: z.enum([
    'text',
    'email',
    'password',
    'number',
    'textarea',
    'select',
    'checkbox',
    'radio',
    'date',
  ]),
  label: z.string().min(1, 'Field label is required'),
  placeholder: z.string().optional(),
  defaultValue: z.any().optional(),
  validation: FieldValidationSchema.optional(),
  options: z.array(FieldOptionSchema).optional(),
});

// Component-specific schemas

// Form Component Zod Schema
const FormComponentSchema = z.object({
  id: z.string(),
  type: z.literal('form'),
  layout: LayoutPropsSchema.optional(),
  props: z.object({
    title: z.string().optional(),
    description: z.string().optional(),
    submitText: z.string().optional(),
    fields: z.array(FormFieldSchema),
  }),
});

// Table Column Zod Schema
const TableColumnSchema = z.object({
  key: z.string().min(1, 'Column key is required'),
  header: z.string().min(1, 'Column header is required'),
  sortable: z.boolean().optional(),
  searchable: z.boolean().optional(),
});

// Table Component Zod Schema
const TableComponentSchema = z.object({
  id: z.string(),
  type: z.literal('table'),
  layout: LayoutPropsSchema.optional(),
  props: z.object({
    title: z.string().optional(),
    columns: z.array(TableColumnSchema),
    dataSource: z.array(z.record(z.string(), z.any())),
    pageSize: z.number().min(1).optional(),
    searchPlaceholder: z.string().optional(),
  }),
});

// Stat Card Component Zod Schema
const StatCardComponentSchema = z.object({
  id: z.string(),
  type: z.literal('stat-card'),
  layout: LayoutPropsSchema.optional(),
  props: z.object({
    title: z.string(),
    value: z.union([z.string(), z.number()]),
    change: z.string().optional(),
    changeType: z.enum(['positive', 'negative', 'neutral']).optional(),
    icon: z.string().optional(),
  }),
});

// Metric Component Zod Schema
const MetricComponentSchema = z.object({
  id: z.string(),
  type: z.literal('metric'),
  layout: LayoutPropsSchema.optional(),
  props: z.object({
    title: z.string(),
    value: z.number(),
    target: z.number(),
    unit: z.string().optional(),
  }),
});

// Info Panel Component Zod Schema
const InfoPanelComponentSchema = z.object({
  id: z.string(),
  type: z.literal('info-panel'),
  layout: LayoutPropsSchema.optional(),
  props: z.object({
    title: z.string(),
    content: z.string().optional(),
    items: z
      .array(
        z.object({
          label: z.string(),
          value: z.string(),
        })
      )
      .optional(),
  }),
});

// Alert Component Zod Schema
const AlertComponentSchema = z.object({
  id: z.string(),
  type: z.literal('alert'),
  layout: LayoutPropsSchema.optional(),
  props: z.object({
    title: z.string().optional(),
    message: z.string(),
    variant: z.enum(['info', 'success', 'warning', 'error']).optional(),
  }),
});

// Text Component Zod Schema
const TextComponentSchema = z.object({
  id: z.string(),
  type: z.literal('text'),
  layout: LayoutPropsSchema.optional(),
  props: z.object({
    content: z.string(),
    variant: z.enum(['h1', 'h2', 'h3', 'p', 'muted']).optional(),
  }),
});

// Divider Component Zod Schema
const DividerComponentSchema = z.object({
  id: z.string(),
  type: z.literal('divider'),
  layout: LayoutPropsSchema.optional(),
  props: z.record(z.string(), z.any()).optional(),
});

// Base structure of a recursive layout schema configuration
export const ComponentSchema: z.ZodType<any> = z.lazy(() =>
  z.discriminatedUnion('type', [
    z.object({
      id: z.string(),
      type: z.literal('layout'),
      layout: LayoutPropsSchema.optional(),
      props: z.object({
        variant: z.enum(['grid', 'flex', 'stack']),
        columns: z.number().min(1).max(12).optional(),
        gap: z.number().nonnegative().optional(),
        direction: z.enum(['row', 'col']).optional(),
        align: z.enum(['start', 'center', 'end', 'stretch']).optional(),
        justify: z.enum(['start', 'center', 'end', 'between', 'around']).optional(),
        children: z.array(ComponentSchema),
      }),
    }),
    FormComponentSchema,
    TableComponentSchema,
    StatCardComponentSchema,
    MetricComponentSchema,
    InfoPanelComponentSchema,
    AlertComponentSchema,
    TextComponentSchema,
    DividerComponentSchema,
  ])
);

// App Root Config Zod Schema
export const AppConfigSchema = z.object({
  title: z.string().min(1, 'App title is required'),
  description: z.string().optional(),
  theme: z.enum(['light', 'dark']).optional(),
  root: ComponentSchema,
});
