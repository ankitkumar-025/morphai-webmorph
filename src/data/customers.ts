export interface CustomerSegmentData {
  segment: string;
  count: number;
  revenueShare: number;
  avgClv: number;
  retentionPct: number;
  color: string;
}

export const CUSTOMER_SEGMENTS: CustomerSegmentData[] = [
  { segment: 'Enterprise', count: 142, revenueShare: 54, avgClv: 42800, retentionPct: 96.4, color: '#3b82f6' },
  { segment: 'Mid-Market', count: 486, revenueShare: 29, avgClv: 11400, retentionPct: 91.2, color: '#8b5cf6' },
  { segment: 'Growth SMB', count: 1640, revenueShare: 13, avgClv: 3200, retentionPct: 84.5, color: '#10b981' },
  { segment: 'Self-Serve', count: 2980, revenueShare: 4, avgClv: 680, retentionPct: 72.1, color: '#f59e0b' },
];

export const NEW_VS_RETURNING_SERIES = [
  { month: 'Jul', newCustomers: 310, returningCustomers: 1840 },
  { month: 'Aug', newCustomers: 348, returningCustomers: 1960 },
  { month: 'Sep', newCustomers: 392, returningCustomers: 2110 },
  { month: 'Oct', newCustomers: 425, returningCustomers: 2290 },
  { month: 'Nov', newCustomers: 468, returningCustomers: 2440 },
  { month: 'Dec', newCustomers: 512, returningCustomers: 2615 },
];

export const RETENTION_COHORT_SERIES = [
  { month: 'Month 1', enterprise: 99, midMarket: 97, smb: 93 },
  { month: 'Month 2', enterprise: 98, midMarket: 94, smb: 88 },
  { month: 'Month 3', enterprise: 97, midMarket: 92, smb: 85 },
  { month: 'Month 4', enterprise: 97, midMarket: 91, smb: 83 },
  { month: 'Month 5', enterprise: 96, midMarket: 90, smb: 81 },
  { month: 'Month 6', enterprise: 96, midMarket: 89, smb: 79 },
];

export interface CustomerRecord {
  id: string;
  name: string;
  segment: 'Enterprise' | 'Mid-Market' | 'Growth SMB';
  clv: number;
  monthlySpend: number;
  healthScore: number;
  status: 'Active' | 'At Risk' | 'Inactive';
  lastActiveDays: number;
  retentionProbability: number;
}

export const CUSTOMER_RECORDS: CustomerRecord[] = [
  {
    id: 'CUST-101',
    name: 'Apex Logistics Corp',
    segment: 'Enterprise',
    clv: 64200,
    monthlySpend: 4820,
    healthScore: 92,
    status: 'Active',
    lastActiveDays: 1,
    retentionProbability: 97,
  },
  {
    id: 'CUST-102',
    name: 'Vanguard FinTech',
    segment: 'Enterprise',
    clv: 58900,
    monthlySpend: 4100,
    healthScore: 48,
    status: 'At Risk',
    lastActiveDays: 19,
    retentionProbability: 61,
  },
  {
    id: 'CUST-103',
    name: 'Nordic Retail AB',
    segment: 'Mid-Market',
    clv: 19400,
    monthlySpend: 2150,
    healthScore: 86,
    status: 'Active',
    lastActiveDays: 2,
    retentionProbability: 93,
  },
  {
    id: 'CUST-104',
    name: 'Orion BioLabs',
    segment: 'Enterprise',
    clv: 51300,
    monthlySpend: 3900,
    healthScore: 29,
    status: 'Inactive',
    lastActiveDays: 34,
    retentionProbability: 42,
  },
  {
    id: 'CUST-105',
    name: 'Solstice Commerce',
    segment: 'Mid-Market',
    clv: 15800,
    monthlySpend: 1840,
    healthScore: 79,
    status: 'Active',
    lastActiveDays: 3,
    retentionProbability: 89,
  },
  {
    id: 'CUST-106',
    name: 'KitePay Ventures',
    segment: 'Growth SMB',
    clv: 4900,
    monthlySpend: 620,
    healthScore: 34,
    status: 'Inactive',
    lastActiveDays: 28,
    retentionProbability: 49,
  },
  {
    id: 'CUST-107',
    name: 'Meridian Data Inc',
    segment: 'Enterprise',
    clv: 72400,
    monthlySpend: 5400,
    healthScore: 95,
    status: 'Active',
    lastActiveDays: 0,
    retentionProbability: 99,
  },
];
