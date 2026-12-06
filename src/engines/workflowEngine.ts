import type { IntentCategory, UrgencyLevel } from '../types/intent';
import type { WorkflowState, WorkflowStep } from '../types/workflow';

interface StepTemplate {
  id: string;
  title: string;
  description: string;
  targetSectionId: string;
  actionLabel: string;
}

const WORKFLOW_TEMPLATES: Record<IntentCategory, { title: string; steps: StepTemplate[] }> = {
  default_overview: {
    title: 'Executive Workspace Flow',
    steps: [
      {
        id: 'def-1',
        title: 'Review Business Pulse',
        description: 'Scan headline revenue, customer activity, and payment health.',
        targetSectionId: 'sec-overview',
        actionLabel: 'Inspect KPIs',
      },
      {
        id: 'def-2',
        title: 'Enter Specific Objective',
        description: 'Use the command bar to morph the workspace around a live task.',
        targetSectionId: 'sec-analytics',
        actionLabel: 'Run Command',
      },
    ],
  },
  transaction_investigation: {
    title: 'Failed Transaction Investigation Workflow',
    steps: [
      {
        id: 'tx-1',
        title: 'Identify Failed Transactions',
        description: 'Review today’s 221 failures and $40,040 revenue at risk.',
        targetSectionId: 'sec-tx-overview',
        actionLabel: 'Mark Reviewed',
      },
      {
        id: 'tx-2',
        title: 'Analyse Failure Patterns',
        description: 'Filter error categories and inspect gateway timeout spikes.',
        targetSectionId: 'sec-tx-list',
        actionLabel: 'Filter Timeouts',
      },
      {
        id: 'tx-3',
        title: 'Investigate Root Causes',
        description: 'Validate Stripe US-East pool saturation and EU 3DS timeouts.',
        targetSectionId: 'sec-tx-causes',
        actionLabel: 'Confirm Root Cause',
      },
      {
        id: 'tx-4',
        title: 'Examine Related Events',
        description: 'Cross-check Payment Router v4.18 deploy at 08:02 UTC.',
        targetSectionId: 'sec-tx-events',
        actionLabel: 'Correlate Events',
      },
      {
        id: 'tx-5',
        title: 'Review Resolution Recommendations',
        description: 'Enable US-West failover and queue retryable transactions.',
        targetSectionId: 'sec-tx-resolve',
        actionLabel: 'Apply Failover',
      },
    ],
  },
  sales_reporting: {
    title: 'Monthly Sales Reporting Workflow',
    steps: [
      {
        id: 'sr-1',
        title: 'Select Reporting Period',
        description: 'Confirm date window (This Month / Quarter) and baseline.',
        targetSectionId: 'sec-sales-overview',
        actionLabel: 'Lock Period',
      },
      {
        id: 'sr-2',
        title: 'Analyse Revenue & Quota',
        description: 'Verify $571,000 revenue (+24.8% YoY) against monthly target.',
        targetSectionId: 'sec-sales-revenue',
        actionLabel: 'Verify Revenue',
      },
      {
        id: 'sr-3',
        title: 'Compare Products & Regions',
        description: 'Review top SKUs and APAC (+31.4%) regional outperformance.',
        targetSectionId: 'sec-sales-products',
        actionLabel: 'Confirm Breakdown',
      },
      {
        id: 'sr-4',
        title: 'Review Growth Drivers',
        description: 'Validate enterprise deal lift and net expansion variance.',
        targetSectionId: 'sec-sales-growth',
        actionLabel: 'Approve Commentary',
      },
      {
        id: 'sr-5',
        title: 'Generate & Export Report',
        description: 'Download structured executive sales report (CSV / JSON).',
        targetSectionId: 'sec-sales-export',
        actionLabel: 'Export Report',
      },
    ],
  },
  customer_analysis: {
    title: 'Customer Performance Workflow',
    steps: [
      {
        id: 'ca-1',
        title: 'Select Customer Segment',
        description: 'Compare Enterprise, Mid-Market, and Growth SMB share.',
        targetSectionId: 'sec-cust-segment',
        actionLabel: 'Focus Enterprise',
      },
      {
        id: 'ca-2',
        title: 'Analyse Retention Cohorts',
        description: 'Track 6-month cohort retention and identify drop-off points.',
        targetSectionId: 'sec-cust-retention',
        actionLabel: 'Review Cohorts',
      },
      {
        id: 'ca-3',
        title: 'Identify Inactive Users',
        description: 'Flag Orion BioLabs and at-risk accounts for immediate outreach.',
        targetSectionId: 'sec-cust-retention',
        actionLabel: 'Flag At-Risk',
      },
      {
        id: 'ca-4',
        title: 'Review Customer Value',
        description: 'Inspect CLV distribution and active account health table.',
        targetSectionId: 'sec-cust-activity',
        actionLabel: 'Complete Review',
      },
    ],
  },
  urgent_tasks: {
    title: 'Urgent Issue Triage Workflow',
    steps: [
      {
        id: 'ut-1',
        title: 'Acknowledge Critical Alerts',
        description: 'Inspect live SLA breaches and revenue-at-risk alerts first.',
        targetSectionId: 'sec-ops-alerts',
        actionLabel: 'Acknowledge Critical',
      },
      {
        id: 'ut-2',
        title: 'Resolve Priority-1 Tasks',
        description: 'Execute critical payment failover and batch replay tasks.',
        targetSectionId: 'sec-ops-tasks',
        actionLabel: 'Triage P1 Queue',
      },
      {
        id: 'ut-3',
        title: 'Verify Operational Recovery',
        description: 'Confirm SLA health stabilizes and close resolved incidents.',
        targetSectionId: 'sec-ops-actions',
        actionLabel: 'Verify Stability',
      },
    ],
  },
  business_monitoring: {
    title: 'Anomaly & Operations Monitoring Workflow',
    steps: [
      {
        id: 'bm-1',
        title: 'Inspect Detected Anomalies',
        description: 'Review unusual gateway latency and risk-rule block spikes.',
        targetSectionId: 'sec-ops-alerts',
        actionLabel: 'Inspect Anomalies',
      },
      {
        id: 'bm-2',
        title: 'Correlate Operational Load',
        description: 'Compare SLA health drop against recent system incidents.',
        targetSectionId: 'sec-ops-perf',
        actionLabel: 'Check SLA Health',
      },
      {
        id: 'bm-3',
        title: 'Trigger Mitigation',
        description: 'Apply recommended operational guardrails.',
        targetSectionId: 'sec-ops-actions',
        actionLabel: 'Apply Guardrail',
      },
    ],
  },
  product_analysis: {
    title: 'Product Performance Comparison Workflow',
    steps: [
      {
        id: 'pa-1',
        title: 'Compare SKU Revenue & Margin',
        description: 'Evaluate top 5 products across revenue and gross margin.',
        targetSectionId: 'sec-prd-compare',
        actionLabel: 'Compare SKUs',
      },
      {
        id: 'pa-2',
        title: 'Inspect Regional Demand',
        description: 'Identify fastest-growing geographies for top products.',
        targetSectionId: 'sec-sales-regions',
        actionLabel: 'Check Regions',
      },
      {
        id: 'pa-3',
        title: 'Export Product Matrix',
        description: 'Download product comparison snapshot.',
        targetSectionId: 'sec-sales-export',
        actionLabel: 'Export Matrix',
      },
    ],
  },
  ambiguous: {
    title: 'Clarification Workflow',
    steps: [],
  },
  unknown: {
    title: 'Clarification Workflow',
    steps: [],
  },
};

export function generateWorkflow(
  category: IntentCategory,
  urgency: UrgencyLevel,
  completedStepIds: string[] = []
): WorkflowState {
  const template = WORKFLOW_TEMPLATES[category] ?? WORKFLOW_TEMPLATES.default_overview;
  let foundActive = false;

  const steps: WorkflowStep[] = template.steps.map((step, index) => {
    const isCompleted = completedStepIds.includes(step.id);
    let status: WorkflowStep['status'] = 'pending';
    if (isCompleted) {
      status = 'completed';
    } else if (!foundActive) {
      status = 'active';
      foundActive = true;
    }

    return {
      ...step,
      order: index + 1,
      status,
    };
  });

  const completedCount = steps.filter((s) => s.status === 'completed').length;
  const progressPercent =
    steps.length > 0 ? Math.round((completedCount / steps.length) * 100) : 0;

  return {
    id: `wf-${category}`,
    intentCategory: category,
    title: template.title,
    urgency,
    steps,
    progressPercent,
  };
}
