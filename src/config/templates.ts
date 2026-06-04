export interface Template {
  name: string;
  description: string;
  config: string;
}

export const TEMPLATES: Record<string, Template> = {
  dashboard: {
    name: 'SaaS Dashboard',
    description: 'Analytics dashboard with metrics, charts, alert notices, and transaction history.',
    config: JSON.stringify(
      {
        title: 'SaaS Analytics Workspace',
        description: 'Real-time performance metrics and account monitoring.',
        theme: 'dark',
        root: {
          id: 'root-layout',
          type: 'layout',
          props: {
            variant: 'stack',
            gap: 6,
            children: [
              {
                id: 'welcome-banner',
                type: 'alert',
                props: {
                  title: 'System Optimization Complete',
                  message: 'Database migration and cache replication successfully finished. App performance has improved by 23%.',
                  variant: 'success',
                },
              },
              {
                id: 'metrics-grid',
                type: 'layout',
                props: {
                  variant: 'grid',
                  columns: 3,
                  gap: 4,
                  children: [
                    {
                      id: 'stat-revenue',
                      type: 'stat-card',
                      props: {
                        title: 'Monthly Recurring Revenue',
                        value: '$48,259.00',
                        change: '+14.2% from last month',
                        changeType: 'positive',
                        icon: 'dollar-sign',
                      },
                    },
                    {
                      id: 'stat-users',
                      type: 'stat-card',
                      props: {
                        title: 'Active Users',
                        value: '12,482',
                        change: '+8.4% since Monday',
                        changeType: 'positive',
                        icon: 'users',
                      },
                    },
                    {
                      id: 'stat-bounce',
                      type: 'stat-card',
                      props: {
                        title: 'Server Error Rate',
                        value: '0.04%',
                        change: '-18.1% improvement',
                        changeType: 'positive',
                        icon: 'activity',
                      },
                    },
                  ],
                },
              },
              {
                id: 'middle-split',
                type: 'layout',
                props: {
                  variant: 'grid',
                  columns: 2,
                  gap: 6,
                  children: [
                    {
                      id: 'metric-panel',
                      type: 'layout',
                      props: {
                        variant: 'stack',
                        gap: 4,
                        children: [
                          {
                            id: 'revenue-metric',
                            type: 'metric',
                            props: {
                              title: 'Quarterly Expansion Goal',
                              value: 78500,
                              target: 100000,
                              unit: '$',
                            },
                          },
                          {
                            id: 'support-metric',
                            type: 'metric',
                            props: {
                              title: 'SLA Support Resolution Rate',
                              value: 98.4,
                              target: 95.0,
                              unit: '%',
                            },
                          },
                        ],
                      },
                      layout: {
                        colSpan: 1,
                      },
                    },
                    {
                      id: 'info-team',
                      type: 'info-panel',
                      props: {
                        title: 'System Deployment Status',
                        content: 'This panel summarizes current microservice cluster healthy counts and active regions.',
                        items: [
                          { label: 'Primary Cluster Status', value: 'Healthy' },
                          { label: 'Active Deployment Zone', value: 'us-east-1' },
                          { label: 'Last Deployed Release', value: 'v2.8.1-stable' },
                          { label: 'Replica Instances Running', value: '24 nodes' },
                        ],
                      },
                      layout: {
                        colSpan: 1,
                      },
                    },
                  ],
                },
              },
              {
                id: 'transaction-table',
                type: 'table',
                props: {
                  title: 'Recent Payments & Invoices',
                  searchPlaceholder: 'Search by client or email...',
                  pageSize: 5,
                  columns: [
                    { key: 'client', header: 'Client / Organization', sortable: true, searchable: true },
                    { key: 'email', header: 'Email Address', searchable: true },
                    { key: 'amount', header: 'Amount Paid', sortable: true },
                    { key: 'status', header: 'Transaction Status' },
                    { key: 'date', header: 'Billing Date', sortable: true },
                  ],
                  dataSource: [
                    { client: 'Acme Corp', email: 'billing@acme.com', amount: '$4,500.00', status: 'Succeeded', date: '2026-06-01' },
                    { client: 'Starlight Inc', email: 'finance@starlight.io', amount: '$1,200.00', status: 'Succeeded', date: '2026-06-02' },
                    { client: 'Delta Labs', email: 'ap@deltalabs.co', amount: '$7,800.00', status: 'Pending', date: '2026-06-03' },
                    { client: 'Initech Systems', email: 'payments@initech.net', amount: '$3,150.00', status: 'Succeeded', date: '2026-05-28' },
                    { client: 'Cyberdyne LLC', email: 'accounting@cyberdyne.org', amount: '$540.00', status: 'Failed', date: '2026-05-25' },
                    { client: 'Wayne Enterprise', email: 'bruce@wayne.org', amount: '$25,000.00', status: 'Succeeded', date: '2026-05-24' },
                    { client: 'Oscorp Tech', email: 'finance@oscorp.com', amount: '$12,400.00', status: 'Succeeded', date: '2026-05-23' },
                  ],
                },
              },
            ],
          },
        },
      },
      null,
      2
    ),
  },
  crm: {
    name: 'CRM Contact Manager',
    description: 'A layout containing a dynamic new contact form and list manager syncing states.',
    config: JSON.stringify(
      {
        title: 'Customer Directory & CRM',
        description: 'Register contacts and view updated accounts in real-time.',
        theme: 'light',
        root: {
          id: 'crm-layout',
          type: 'layout',
          props: {
            variant: 'grid',
            columns: 12,
            gap: 6,
            children: [
              {
                id: 'contact-form-card',
                type: 'form',
                layout: {
                  colSpan: 5,
                },
                props: {
                  title: 'Add New Lead / Contact',
                  description: 'Fill in details below. Submitting will update the Global CRM Submissions log.',
                  submitText: 'Create Contact',
                  fields: [
                    {
                      name: 'fullName',
                      type: 'text',
                      label: 'Full Name',
                      placeholder: 'Jane Doe',
                      validation: {
                        required: true,
                        minLength: 3,
                      },
                    },
                    {
                      name: 'email',
                      type: 'email',
                      label: 'Email Address',
                      placeholder: 'jane@example.com',
                      validation: {
                        required: true,
                      },
                    },
                    {
                      name: 'role',
                      type: 'select',
                      label: 'Contact Category',
                      defaultValue: 'Lead',
                      options: [
                        { label: 'Sales Lead', value: 'Lead' },
                        { label: 'Partner Partner', value: 'Partner' },
                        { label: 'Enterprise Client', value: 'Enterprise' },
                        { label: 'External Consultant', value: 'Consultant' },
                      ],
                    },
                    {
                      name: 'companySize',
                      type: 'radio',
                      label: 'Company Size',
                      defaultValue: '1-10',
                      options: [
                        { label: 'Startup (1-10 employees)', value: '1-10' },
                        { label: 'Growth (11-100 employees)', value: '11-100' },
                        { label: 'Enterprise (100+)', value: '100+' },
                      ],
                    },
                    {
                      name: 'optIn',
                      type: 'checkbox',
                      label: 'Opt in to product updates & emails',
                      defaultValue: true,
                    },
                    {
                      name: 'notes',
                      type: 'textarea',
                      label: 'Interaction Notes',
                      placeholder: 'Spoke at conference, follow up next Tuesday.',
                    },
                  ],
                },
              },
              {
                id: 'contact-table-card',
                type: 'table',
                layout: {
                  colSpan: 7,
                },
                props: {
                  title: 'Active Accounts & Pipeline Leads',
                  searchPlaceholder: 'Search leads...',
                  pageSize: 5,
                  columns: [
                    { key: 'name', header: 'Name', sortable: true, searchable: true },
                    { key: 'email', header: 'Email Address', searchable: true },
                    { key: 'role', header: 'Role Type', sortable: true },
                    { key: 'status', header: 'Stage' },
                  ],
                  dataSource: [
                    { name: 'Sarah Connor', email: 'sconnor@cyberdyne.org', role: 'Enterprise Client', status: 'Onboarding' },
                    { name: 'Bruce Wayne', email: 'ceo@wayne.org', role: 'Partner', status: 'Proposal Sent' },
                    { name: 'Tony Stark', email: 'tony@stark.com', role: 'Enterprise Client', status: 'Negotiating' },
                    { name: 'Clark Kent', email: 'ckent@dailyplanet.net', role: 'Consultant', status: 'Closed Won' },
                    { name: 'Peter Parker', email: 'web@dailybugle.com', role: 'Lead', status: 'First Contact' },
                  ],
                },
              },
            ],
          },
        },
      },
      null,
      2
    ),
  },
  feedback: {
    name: 'Customer Feedback Form',
    description: 'Detailed form layout featuring multiple input types, selection menus, validations, and helper cards.',
    config: JSON.stringify(
      {
        title: 'Feedback Survey Generator',
        description: 'Interactive feedback form with varied elements.',
        theme: 'light',
        root: {
          id: 'feedback-layout',
          type: 'layout',
          props: {
            variant: 'stack',
            gap: 6,
            children: [
              {
                id: 'help-box',
                type: 'alert',
                props: {
                  title: 'Survey Notice',
                  message: 'Your responses will be stored locally in the submission log. Check the right console drawer after submitting.',
                  variant: 'info',
                },
              },
              {
                id: 'survey-form',
                type: 'form',
                props: {
                  title: 'Product Satisfaction Survey',
                  description: 'Help us improve our developer platform tools.',
                  submitText: 'Submit Responses',
                  fields: [
                    {
                      name: 'satisfaction',
                      type: 'select',
                      label: 'Overall Satisfaction',
                      defaultValue: '5',
                      options: [
                        { label: '5 - Extremely Satisfied', value: '5' },
                        { label: '4 - Very Satisfied', value: '4' },
                        { label: '3 - Neutral', value: '3' },
                        { label: '2 - Dissatisfied', value: '2' },
                        { label: '1 - Extremely Dissatisfied', value: '1' },
                      ],
                    },
                    {
                      name: 'favouriteFeature',
                      type: 'radio',
                      label: 'Favorite Service Category',
                      defaultValue: 'hosting',
                      options: [
                        { label: 'Edge Server Hosting', value: 'hosting' },
                        { label: 'Form Builder Engine', value: 'forms' },
                        { label: 'Dynamic Dashboard Metrics', value: 'dashboard' },
                      ],
                    },
                    {
                      name: 'useCases',
                      type: 'text',
                      label: 'Main Production Project URL',
                      placeholder: 'https://example.com',
                      validation: {
                        pattern: '^https?:\\/\\/.*',
                        patternMessage: 'Must enter a valid URL starting with http:// or https://',
                      },
                    },
                    {
                      name: 'detailedFeedback',
                      type: 'textarea',
                      label: 'Detailed Suggestion & Comments',
                      placeholder: 'Please share your experience with speed, bugs, or custom options...',
                      validation: {
                        required: true,
                        minLength: 10,
                      },
                    },
                    {
                      name: 'surveyDate',
                      type: 'date',
                      label: 'Date of Interaction',
                      validation: {
                        required: true,
                      },
                    },
                  ],
                },
              },
            ],
          },
        },
      },
      null,
      2
    ),
  },
};
