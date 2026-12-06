export interface MonthlySalePoint {
  period: string;
  revenue: number;
  target: number;
  previousYear: number;
  orders: number;
}

export const MONTHLY_SALES_TREND: MonthlySalePoint[] = [
  { period: 'Week 1', revenue: 118400, target: 110000, previousYear: 94200, orders: 642 },
  { period: 'Week 2', revenue: 134900, target: 122000, previousYear: 103800, orders: 718 },
  { period: 'Week 3', revenue: 149200, target: 135000, previousYear: 112500, orders: 794 },
  { period: 'Week 4', revenue: 168500, target: 150000, previousYear: 121400, orders: 886 },
];

export const QUARTERLY_SALES_TREND: MonthlySalePoint[] = [
  { period: 'Month 1', revenue: 462000, target: 440000, previousYear: 382000, orders: 2490 },
  { period: 'Month 2', revenue: 518000, target: 485000, previousYear: 410000, orders: 2780 },
  { period: 'Month 3', revenue: 571000, target: 517000, previousYear: 431900, orders: 3040 },
];

export interface RegionalPerformance {
  region: string;
  revenue: number;
  growthPct: number;
  quotaAttainment: number;
  deals: number;
}

export const REGIONAL_PERFORMANCE: RegionalPerformance[] = [
  { region: 'North America', revenue: 264800, growthPct: 24.6, quotaAttainment: 114, deals: 1280 },
  { region: 'Europe (EMEA)', revenue: 168400, growthPct: 18.2, quotaAttainment: 106, deals: 912 },
  { region: 'Asia-Pacific', revenue: 98200, growthPct: 31.4, quotaAttainment: 119, deals: 618 },
  { region: 'LATAM', revenue: 39600, growthPct: 11.8, quotaAttainment: 95, deals: 230 },
];

export interface ProductSaleItem {
  id: string;
  name: string;
  category: 'Platform' | 'Add-on' | 'Enterprise' | 'API Usage';
  unitsSold: number;
  revenue: number;
  growthPct: number;
  marginPct: number;
}

export const TOP_PRODUCTS: ProductSaleItem[] = [
  {
    id: 'PRD-01',
    name: 'MorphAI Enterprise Cloud',
    category: 'Enterprise',
    unitsSold: 148,
    revenue: 214600,
    growthPct: 29.4,
    marginPct: 82,
  },
  {
    id: 'PRD-02',
    name: 'Adaptive Analytics Suite',
    category: 'Platform',
    unitsSold: 412,
    revenue: 156560,
    growthPct: 22.1,
    marginPct: 78,
  },
  {
    id: 'PRD-03',
    name: 'Real-Time Intent API Pack',
    category: 'API Usage',
    unitsSold: 920,
    revenue: 110400,
    growthPct: 36.8,
    marginPct: 86,
  },
  {
    id: 'PRD-04',
    name: 'Compliance & Audit Guard',
    category: 'Add-on',
    unitsSold: 265,
    revenue: 58300,
    growthPct: 14.5,
    marginPct: 74,
  },
  {
    id: 'PRD-05',
    name: 'Edge Routing Accelerator',
    category: 'Add-on',
    unitsSold: 184,
    revenue: 31140,
    growthPct: -3.2,
    marginPct: 68,
  },
];
