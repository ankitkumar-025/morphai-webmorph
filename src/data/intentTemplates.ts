import type { IntentCategory } from '../types/intent';
import type { DynamicNavItem } from '../types/widget';

export interface SuggestedCommand {
  id: string;
  label: string;
  command: string;
  category: IntentCategory;
  badge: string;
}

export const SUGGESTED_COMMANDS: SuggestedCommand[] = [
  {
    id: 'cmd-1',
    label: 'Investigate Failed Transactions',
    command: "Investigate today's failed transactions.",
    category: 'transaction_investigation',
    badge: 'Scenario 1',
  },
  {
    id: 'cmd-2',
    label: 'Prepare Monthly Sales Report',
    command: "Prepare this month's sales report.",
    category: 'sales_reporting',
    badge: 'Scenario 2',
  },
  {
    id: 'cmd-3',
    label: 'Analyse Customer Performance',
    command: 'Analyse customer performance.',
    category: 'customer_analysis',
    badge: 'Scenario 3',
  },
  {
    id: 'cmd-4',
    label: 'Monitor Urgent Business Issues',
    command: 'Show me the most urgent business issues.',
    category: 'urgent_tasks',
    badge: 'Scenario 4',
  },
  {
    id: 'cmd-5',
    label: 'Identify Unusual Activities',
    command: 'Identify unusual business activities.',
    category: 'business_monitoring',
    badge: 'Monitoring',
  },
  {
    id: 'cmd-6',
    label: 'Compare Product Performance',
    command: 'Compare product performance.',
    category: 'product_analysis',
    badge: 'Products',
  },
  {
    id: 'cmd-7',
    label: 'Find Revenue Opportunities',
    command: 'Find revenue growth opportunities.',
    category: 'sales_reporting',
    badge: 'Growth',
  },
];

export const HACKATHON_DEMO_SCENARIOS = SUGGESTED_COMMANDS.slice(0, 4);

export const NAVIGATION_TEMPLATES: Record<IntentCategory, DynamicNavItem[]> = {
  default_overview: [
    { id: 'nav-overview', label: 'Overview', sectionId: 'sec-overview', description: 'Executive business snapshot' },
    { id: 'nav-analytics', label: 'Analytics', sectionId: 'sec-analytics', description: 'Revenue & operational trends' },
    { id: 'nav-transactions', label: 'Transactions', sectionId: 'sec-transactions', badge: 221, description: 'Payment & gateway status' },
    { id: 'nav-customers', label: 'Customers', sectionId: 'sec-customers', description: 'Retention & segments' },
    { id: 'nav-reports', label: 'Reports', sectionId: 'sec-reports', description: 'Exports & summaries' },
  ],
  transaction_investigation: [
    { id: 'nav-tx-overview', label: 'Investigation Overview', sectionId: 'sec-tx-overview', urgency: 'high', description: 'Failure rate & immediate impact' },
    { id: 'nav-tx-list', label: 'Failed Transactions', sectionId: 'sec-tx-list', badge: 8, urgency: 'high', description: 'Inspectable transaction log' },
    { id: 'nav-tx-causes', label: 'Root Causes', sectionId: 'sec-tx-causes', badge: 3, description: 'Automated failure diagnostics' },
    { id: 'nav-tx-events', label: 'Related Events', sectionId: 'sec-tx-events', description: 'Deploy & gateway timeline' },
    { id: 'nav-tx-resolve', label: 'Resolution', sectionId: 'sec-tx-resolve', urgency: 'critical', description: 'Recovery & failover actions' },
  ],
  sales_reporting: [
    { id: 'nav-sales-overview', label: 'Report Overview', sectionId: 'sec-sales-overview', description: 'Monthly revenue headline' },
    { id: 'nav-sales-revenue', label: 'Revenue', sectionId: 'sec-sales-revenue', description: 'Trend vs target & last year' },
    { id: 'nav-sales-products', label: 'Products', sectionId: 'sec-sales-products', description: 'Top-performing SKUs' },
    { id: 'nav-sales-regions', label: 'Regions', sectionId: 'sec-sales-regions', description: 'Regional quota attainment' },
    { id: 'nav-sales-growth', label: 'Growth', sectionId: 'sec-sales-growth', description: 'Period comparison & drivers' },
    { id: 'nav-sales-export', label: 'Export', sectionId: 'sec-sales-export', description: 'Date range & downloadable report' },
  ],
  customer_analysis: [
    { id: 'nav-cust-overview', label: 'Customer Overview', sectionId: 'sec-cust-overview', description: 'Active base & health score' },
    { id: 'nav-cust-segment', label: 'Segmentation', sectionId: 'sec-cust-segment', description: 'Tier distribution & mix' },
    { id: 'nav-cust-retention', label: 'Retention', sectionId: 'sec-cust-retention', description: 'Cohort curves & churn risk' },
    { id: 'nav-cust-value', label: 'Customer Value', sectionId: 'sec-cust-value', description: 'CLV & expansion drivers' },
    { id: 'nav-cust-activity', label: 'Customer Activity', sectionId: 'sec-cust-activity', badge: 7, description: 'Filterable account directory' },
  ],
  urgent_tasks: [
    { id: 'nav-ops-alerts', label: 'Critical Alerts', sectionId: 'sec-ops-alerts', badge: 3, urgency: 'critical', description: 'Immediate SLA & revenue risks' },
    { id: 'nav-ops-tasks', label: 'Pending Tasks', sectionId: 'sec-ops-tasks', badge: 5, urgency: 'high', description: 'Priority-ordered action queue' },
    { id: 'nav-ops-perf', label: 'Operations', sectionId: 'sec-ops-perf', description: 'SLA health & priority mix' },
    { id: 'nav-ops-incidents', label: 'Recent Incidents', sectionId: 'sec-ops-incidents', description: 'Active & mitigated incidents' },
    { id: 'nav-ops-actions', label: 'Recommended Actions', sectionId: 'sec-ops-actions', description: '1-click remediation steps' },
  ],
  business_monitoring: [
    { id: 'nav-mon-alerts', label: 'Anomaly Alerts', sectionId: 'sec-ops-alerts', badge: 3, urgency: 'high', description: 'Detected unusual activity' },
    { id: 'nav-mon-ops', label: 'Operational Health', sectionId: 'sec-ops-perf', description: 'Live SLA & system load' },
    { id: 'nav-mon-tx', label: 'Payment Signals', sectionId: 'sec-tx-overview', description: 'Gateway anomaly correlation' },
    { id: 'nav-mon-incidents', label: 'Incident Timeline', sectionId: 'sec-ops-incidents', description: 'Recent system events' },
  ],
  product_analysis: [
    { id: 'nav-prd-overview', label: 'Product Overview', sectionId: 'sec-sales-products', description: 'Revenue & margin leaders' },
    { id: 'nav-prd-compare', label: 'Performance Compare', sectionId: 'sec-prd-compare', description: 'Growth vs margin matrix' },
    { id: 'nav-prd-regions', label: 'Regional Mix', sectionId: 'sec-sales-regions', description: 'Geographic product demand' },
    { id: 'nav-prd-export', label: 'Export Summary', sectionId: 'sec-sales-export', description: 'Download product breakdown' },
  ],
  ambiguous: [
    { id: 'nav-overview', label: 'Overview', sectionId: 'sec-overview', description: 'Default workspace' },
  ],
  unknown: [
    { id: 'nav-overview', label: 'Overview', sectionId: 'sec-overview', description: 'Default workspace' },
  ],
};
