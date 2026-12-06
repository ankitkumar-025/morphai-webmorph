export interface CriticalAlert {
  id: string;
  title: string;
  severity: 'critical' | 'high' | 'medium';
  system: string;
  impactedRevenue: string;
  detectedAgo: string;
  acknowledged: boolean;
}

export const INITIAL_CRITICAL_ALERTS: CriticalAlert[] = [
  {
    id: 'ALT-01',
    title: 'US-East Payment Gateway Error Rate Exceeded 12% SLA',
    severity: 'critical',
    system: 'Checkout & Payments',
    impactedRevenue: '$27,700 at risk',
    detectedAgo: '8 mins ago',
    acknowledged: false,
  },
  {
    id: 'ALT-02',
    title: 'Enterprise Renewal At-Risk: Orion BioLabs Inactive 34 Days',
    severity: 'high',
    system: 'Customer Success',
    impactedRevenue: '$51,300 ARR',
    detectedAgo: '26 mins ago',
    acknowledged: false,
  },
  {
    id: 'ALT-03',
    title: 'EU 3DS2 Challenge Latency Spike on Mobile Checkout',
    severity: 'medium',
    system: 'Adyen EU Connector',
    impactedRevenue: '$7,260/hr impacted',
    detectedAgo: '41 mins ago',
    acknowledged: false,
  },
];

export interface OperationalTask {
  id: string;
  title: string;
  owner: string;
  priority: 'critical' | 'medium' | 'low';
  dueIn: string;
  category: string;
  resolved: boolean;
  actionLabel: string;
}

export const INITIAL_OPERATIONAL_TASKS: OperationalTask[] = [
  {
    id: 'TSK-1',
    title: 'Switch Stripe US-East traffic to secondary failover pool',
    owner: 'Platform Ops',
    priority: 'critical',
    dueIn: 'Immediate',
    category: 'Payments',
    resolved: false,
    actionLabel: 'Trigger Failover',
  },
  {
    id: 'TSK-2',
    title: 'Approve emergency replay batch for 112 timed-out orders',
    owner: 'Revenue Recovery',
    priority: 'critical',
    dueIn: '15 mins',
    category: 'Transactions',
    resolved: false,
    actionLabel: 'Approve Replay',
  },
  {
    id: 'TSK-3',
    title: 'Escalate Orion BioLabs executive check-in before Q4 close',
    owner: 'Enterprise CS',
    priority: 'medium',
    dueIn: '2 hours',
    category: 'Retention',
    resolved: false,
    actionLabel: 'Schedule Outreach',
  },
  {
    id: 'TSK-4',
    title: 'Audit APAC UPI Risk Rule #14 velocity false positives',
    owner: 'Fraud Ops',
    priority: 'medium',
    dueIn: 'Today',
    category: 'Risk',
    resolved: false,
    actionLabel: 'Open Rule Config',
  },
  {
    id: 'TSK-5',
    title: 'Publish monthly regional sales variance summary',
    owner: 'RevOps',
    priority: 'low',
    dueIn: 'Tomorrow',
    category: 'Reporting',
    resolved: false,
    actionLabel: 'Queue Report',
  },
];

export const PRIORITY_DISTRIBUTION_DATA = [
  { level: 'Critical', count: 4, color: '#ef4444' },
  { level: 'High', count: 7, color: '#f97316' },
  { level: 'Medium', count: 11, color: '#f59e0b' },
  { level: 'Low', count: 9, color: '#3b82f6' },
];

export const OPERATIONAL_PERFORMANCE_SERIES = [
  { time: '04:00', slaHealth: 99.8, incidentLoad: 12 },
  { time: '05:00', slaHealth: 99.6, incidentLoad: 15 },
  { time: '06:00', slaHealth: 99.1, incidentLoad: 22 },
  { time: '07:00', slaHealth: 97.4, incidentLoad: 38 },
  { time: '08:00', slaHealth: 93.2, incidentLoad: 74 },
  { time: '09:00', slaHealth: 91.5, incidentLoad: 86 },
];

export const RECENT_INCIDENTS = [
  { id: 'INC-412', title: 'Stripe US-East Connection Pool Exhaustion', status: 'Active', duration: '54m', severity: 'Critical' },
  { id: 'INC-411', title: 'Adyen EU 3DS Redirect Timeout', status: 'Monitoring', duration: '1h 12m', severity: 'High' },
  { id: 'INC-409', title: 'APAC Fraud Velocity Rule Spike', status: 'Mitigating', duration: '2h 40m', severity: 'Medium' },
  { id: 'INC-405', title: 'Warehouse Webhook Delay', status: 'Resolved', duration: '18m', severity: 'Low' },
];
