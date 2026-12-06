import React, { useState } from 'react';
import { Calendar, Check, Download, FileSpreadsheet, TrendingUp } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  MONTHLY_SALES_TREND,
  QUARTERLY_SALES_TREND,
  REGIONAL_PERFORMANCE,
  TOP_PRODUCTS,
} from '../../data/sales';
import { CHART_TOOLTIP_PROPS } from '../../utils/chartTheme';

export const RevenueOverviewKpiWidget: React.FC = () => {
  const stats = [
    { label: 'Total Monthly Revenue', value: '$571,000', sub: '+$54,000 vs target' },
    { label: 'YoY Revenue Growth', value: '+24.8%', sub: 'Up from +19.2% last month' },
    { label: 'Closed Orders', value: '3,040', sub: 'Avg order value: $187.82' },
    { label: 'Quota Attainment', value: '110.4%', sub: '3 of 4 regions above 100%' },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {stats.map((s) => (
        <div
          key={s.label}
          className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-navy-850/80"
        >
          <p className="text-xs text-slate-500 dark:text-slate-400">{s.label}</p>
          <p className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">{s.value}</p>
          <p className="mt-1 text-[11px] text-emerald-500">{s.sub}</p>
        </div>
      ))}
    </div>
  );
};

export const SalesTrendChartWidget: React.FC = () => {
  const [range, setRange] = useState<'month' | 'quarter'>('month');
  const data = range === 'month' ? MONTHLY_SALES_TREND : QUARTERLY_SALES_TREND;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-400">Actual revenue vs quota & prior year</span>
        <div className="inline-flex rounded-lg border border-slate-200 p-0.5 text-xs dark:border-slate-700">
          <button
            type="button"
            onClick={() => setRange('month')}
            className={`rounded-md px-2.5 py-1 ${
              range === 'month'
                ? 'bg-blue-600 text-white'
                : 'text-slate-500 dark:text-slate-300'
            }`}
          >
            This Month
          </button>
          <button
            type="button"
            onClick={() => setRange('quarter')}
            className={`rounded-md px-2.5 py-1 ${
              range === 'quarter'
                ? 'bg-blue-600 text-white'
                : 'text-slate-500 dark:text-slate-300'
            }`}
          >
            Quarter
          </button>
        </div>
      </div>

      <div className="h-56 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="period" stroke="#64748b" fontSize={11} />
            <YAxis stroke="#64748b" fontSize={11} tickFormatter={(v) => `$${Math.round(v / 1000)}k`} />
            <Tooltip {...CHART_TOOLTIP_PROPS} />
            <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2.5} name="Revenue" />
            <Line type="monotone" dataKey="target" stroke="#10b981" strokeWidth={2} strokeDasharray="4 4" name="Target" />
            <Line type="monotone" dataKey="previousYear" stroke="#8b5cf6" strokeWidth={1.8} name="Prior Year" />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export const RegionalPerformanceChartWidget: React.FC = () => {
  return (
    <div className="space-y-3">
      <div className="h-44 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={REGIONAL_PERFORMANCE} layout="vertical">
            <XAxis type="number" stroke="#64748b" fontSize={11} tickFormatter={(v) => `$${Math.round(v / 1000)}k`} />
            <YAxis type="category" dataKey="region" stroke="#64748b" fontSize={11} width={96} />
            <Tooltip {...CHART_TOOLTIP_PROPS} />
            <Bar dataKey="revenue" fill="#6366f1" radius={[0, 6, 6, 0]} name="Revenue ($)" />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="grid grid-cols-2 gap-2 text-xs">
        {REGIONAL_PERFORMANCE.map((r) => (
          <div key={r.region} className="flex items-center justify-between rounded-lg bg-slate-100 px-2.5 py-1.5 dark:bg-navy-850">
            <span className="truncate text-slate-600 dark:text-slate-300">{r.region}</span>
            <span className="font-mono font-semibold text-emerald-400">+{r.growthPct}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const TopProductsTableWidget: React.FC = () => {
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
      <table className="w-full text-left text-xs">
        <thead className="bg-slate-100 text-slate-600 dark:bg-navy-850 dark:text-slate-400">
          <tr>
            <th className="px-3 py-2.5 font-medium">Product</th>
            <th className="px-3 py-2.5 font-medium">Category</th>
            <th className="px-3 py-2.5 font-medium">Units</th>
            <th className="px-3 py-2.5 font-medium">Revenue</th>
            <th className="px-3 py-2.5 font-medium">Growth</th>
            <th className="px-3 py-2.5 font-medium">Margin</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
          {TOP_PRODUCTS.map((p) => (
            <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
              <td className="px-3 py-2.5 font-semibold text-slate-900 dark:text-slate-100">{p.name}</td>
              <td className="px-3 py-2.5 text-slate-500 dark:text-slate-400">{p.category}</td>
              <td className="px-3 py-2.5 font-mono">{p.unitsSold}</td>
              <td className="px-3 py-2.5 font-mono font-semibold text-slate-900 dark:text-white">
                ${p.revenue.toLocaleString()}
              </td>
              <td className={`px-3 py-2.5 font-mono font-semibold ${p.growthPct >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                {p.growthPct >= 0 ? '+' : ''}
                {p.growthPct}%
              </td>
              <td className="px-3 py-2.5 font-mono text-blue-400">{p.marginPct}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export const SalesComparisonCardWidget: React.FC = () => {
  return (
    <div className="space-y-2.5 text-xs">
      <div className="flex items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3">
        <div>
          <p className="font-semibold text-emerald-700 dark:text-emerald-300">Net Revenue Acceleration</p>
          <p className="mt-0.5 text-slate-700 dark:text-slate-300">Week 4 closed 12.3% higher than Week 3 ($168.5k vs $149.2k).</p>
        </div>
        <TrendingUp className="h-5 w-5 shrink-0 text-emerald-500 dark:text-emerald-400" />
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-navy-850">
          <p className="text-slate-400">Fastest Region</p>
          <p className="mt-1 font-semibold text-slate-900 dark:text-white">APAC (+31.4%)</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-navy-850">
          <p className="text-slate-400">Top Growth SKU</p>
          <p className="mt-1 font-semibold text-slate-900 dark:text-white">Intent API (+36.8%)</p>
        </div>
      </div>
    </div>
  );
};

export const ReportPreviewExportWidget: React.FC = () => {
  const [dateRange, setDateRange] = useState<'this_month' | 'last_30_days' | 'q4_2026'>('this_month');
  const [exported, setExported] = useState<string | null>(null);

  const rangeTotals: Record<typeof dateRange, { label: string; total: string; growth: string }> = {
    this_month: { label: 'December 2026 (MTD)', total: '$571,000', growth: '+24.8% YoY' },
    last_30_days: { label: 'Rolling Last 30 Days', total: '$549,400', growth: '+22.1% YoY' },
    q4_2026: { label: 'Q4 2026 Consolidated', total: '$1,551,000', growth: '+26.4% YoY' },
  };

  const triggerDownload = (format: 'csv' | 'json') => {
    const selected = rangeTotals[dateRange];
    let content = '';
    let mime = 'text/csv';
    if (format === 'csv') {
      const header = 'Product,Category,Units Sold,Revenue USD,YoY Growth %,Margin %\n';
      const rows = TOP_PRODUCTS.map(
        (p) => `"${p.name}",${p.category},${p.unitsSold},${p.revenue},${p.growthPct},${p.marginPct}`
      ).join('\n');
      content = `# MorphAI Sales Report (${selected.label})\n# Total Revenue: ${selected.total} (${selected.growth})\n${header}${rows}`;
    } else {
      mime = 'application/json';
      content = JSON.stringify(
        {
          reportTitle: `MorphAI Sales Report - ${selected.label}`,
          totalRevenue: selected.total,
          growth: selected.growth,
          regions: REGIONAL_PERFORMANCE,
          topProducts: TOP_PRODUCTS,
          generatedAt: new Date().toISOString(),
        },
        null,
        2
      );
    }

    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `morphai-sales-report-${dateRange}.${format}`;
    a.click();
    URL.revokeObjectURL(url);
    setExported(format.toUpperCase());
    setTimeout(() => setExported(null), 3000);
  };

  const active = rangeTotals[dateRange];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-blue-400" />
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value as typeof dateRange)}
            aria-label="Select report date range"
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-900 dark:border-slate-700 dark:bg-navy-850 dark:text-slate-100"
          >
            <option value="this_month">This Month (Dec 2026)</option>
            <option value="last_30_days">Last 30 Days</option>
            <option value="q4_2026">Q4 2026 Full Quarter</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => triggerDownload('csv')}
            className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-500"
          >
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </button>
          <button
            type="button"
            onClick={() => triggerDownload('json')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <FileSpreadsheet className="h-3.5 w-3.5" />
            Export JSON
          </button>
        </div>
      </div>

      {/* Report Preview Box */}
      <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-3.5 text-xs dark:border-slate-800 dark:bg-navy-850/90">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2 dark:border-slate-800">
          <span className="font-semibold text-slate-900 dark:text-white">
            Executive Preview: {active.label}
          </span>
          {exported ? (
            <span className="inline-flex items-center gap-1 text-emerald-400">
              <Check className="h-3.5 w-3.5" /> Downloaded {exported} report
            </span>
          ) : (
            <span className="font-mono text-slate-400">Ready for export</span>
          )}
        </div>
        <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
          <div>
            <span className="text-slate-400">Total Revenue:</span>{' '}
            <strong className="text-slate-900 dark:text-white">{active.total}</strong>
          </div>
          <div>
            <span className="text-slate-400">Growth Rate:</span>{' '}
            <strong className="text-emerald-400">{active.growth}</strong>
          </div>
          <div>
            <span className="text-slate-400">Top Product:</span>{' '}
            <strong className="text-blue-400">MorphAI Enterprise Cloud</strong>
          </div>
        </div>
      </div>
    </div>
  );
};

export const ProductPerformanceChartWidget: React.FC = () => {
  return (
    <div className="h-56 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={TOP_PRODUCTS}>
          <XAxis dataKey="name" stroke="#64748b" fontSize={10} interval={0} tickFormatter={(v: string) => v.split(' ')[0]} />
          <YAxis stroke="#64748b" fontSize={11} tickFormatter={(v) => `$${Math.round(v / 1000)}k`} />
          <Tooltip {...CHART_TOOLTIP_PROPS} />
          <Bar dataKey="revenue" fill="#3b82f6" radius={[6, 6, 0, 0]} name="Revenue ($)" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};
