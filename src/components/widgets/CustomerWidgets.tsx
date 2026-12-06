import React, { useMemo, useState } from 'react';
import { Search, UserCheck, UserMinus } from 'lucide-react';
import {
  Bar,
  BarChart,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  CUSTOMER_RECORDS,
  CUSTOMER_SEGMENTS,
  NEW_VS_RETURNING_SERIES,
  RETENTION_COHORT_SERIES,
  type CustomerRecord,
} from '../../data/customers';
import { CHART_TOOLTIP_PROPS } from '../../utils/chartTheme';

export const CustomerOverviewKpiWidget: React.FC = () => {
  const cards = [
    { label: 'Total Customers', value: '5,248', note: '+512 new this month' },
    { label: 'Overall Retention', value: '89.4%', note: 'Enterprise: 96.4%' },
    { label: 'Blended Avg CLV', value: '$14,820', note: '+11.2% vs Q3' },
    { label: 'Inactive / At Risk', value: '2 accounts', note: '$56,200 ARR at risk' },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {cards.map((c) => (
        <div
          key={c.label}
          className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-navy-850/80"
        >
          <p className="text-xs text-slate-500 dark:text-slate-400">{c.label}</p>
          <p className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">{c.value}</p>
          <p className="mt-1 text-[11px] text-blue-400">{c.note}</p>
        </div>
      ))}
    </div>
  );
};

export const NewVsReturningChartWidget: React.FC = () => {
  return (
    <div className="h-48 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={NEW_VS_RETURNING_SERIES}>
          <XAxis dataKey="month" stroke="#64748b" fontSize={11} />
          <YAxis stroke="#64748b" fontSize={11} />
          <Tooltip {...CHART_TOOLTIP_PROPS} />
          <Bar dataKey="returningCustomers" stackId="c" fill="#3b82f6" name="Returning" />
          <Bar dataKey="newCustomers" stackId="c" fill="#10b981" name="New" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export const CustomerSegmentationChartWidget: React.FC = () => {
  return (
    <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-2">
      <div className="h-44 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={CUSTOMER_SEGMENTS}
              dataKey="revenueShare"
              nameKey="segment"
              innerRadius={38}
              outerRadius={66}
              paddingAngle={3}
            >
              {CUSTOMER_SEGMENTS.map((seg) => (
                <Cell key={seg.segment} fill={seg.color} />
              ))}
            </Pie>
            <Tooltip {...CHART_TOOLTIP_PROPS} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="space-y-2 text-xs">
        {CUSTOMER_SEGMENTS.map((seg) => (
          <div key={seg.segment} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: seg.color }} />
              <span className="text-slate-700 dark:text-slate-300">{seg.segment}</span>
            </div>
            <span className="font-mono font-semibold text-slate-900 dark:text-white">
              {seg.revenueShare}% rev ({seg.count})
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const RetentionCohortChartWidget: React.FC = () => {
  return (
    <div className="h-52 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={RETENTION_COHORT_SERIES}>
          <XAxis dataKey="month" stroke="#64748b" fontSize={11} />
          <YAxis stroke="#64748b" fontSize={11} domain={[70, 100]} unit="%" />
          <Tooltip {...CHART_TOOLTIP_PROPS} />
          <Line type="monotone" dataKey="enterprise" stroke="#3b82f6" strokeWidth={2.5} name="Enterprise %" />
          <Line type="monotone" dataKey="midMarket" stroke="#8b5cf6" strokeWidth={2} name="Mid-Market %" />
          <Line type="monotone" dataKey="smb" stroke="#f59e0b" strokeWidth={2} name="Growth SMB %" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export const ClvMetricsPanelWidget: React.FC = () => {
  return (
    <div className="space-y-2.5">
      {CUSTOMER_SEGMENTS.map((seg) => (
        <div
          key={seg.segment}
          className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs dark:border-slate-800 dark:bg-navy-850/70"
        >
          <div>
            <p className="font-semibold text-slate-900 dark:text-white">{seg.segment}</p>
            <p className="text-[11px] text-slate-400">Retention: {seg.retentionPct}%</p>
          </div>
          <div className="text-right">
            <p className="font-mono font-bold text-blue-400">${seg.avgClv.toLocaleString()}</p>
            <p className="text-[11px] text-slate-400">Avg CLV</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export const InactiveCustomersPanelWidget: React.FC = () => {
  const [flaggedIds, setFlaggedIds] = useState<string[]>([]);
  const atRisk = CUSTOMER_RECORDS.filter((c) => c.status !== 'Active');

  return (
    <div className="space-y-2.5">
      {atRisk.map((c) => {
        const isFlagged = flaggedIds.includes(c.id);
        return (
          <div
            key={c.id}
            className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-500/30 bg-amber-500/5 p-3 text-xs"
          >
            <div>
              <div className="flex items-center gap-2">
                <UserMinus className="h-3.5 w-3.5 text-amber-400" />
                <span className="font-semibold text-slate-900 dark:text-white">{c.name}</span>
                <span className="rounded bg-amber-500/20 px-1.5 py-0.5 text-[10px] font-semibold text-amber-300">
                  {c.status}
                </span>
              </div>
              <p className="mt-1 text-slate-500 dark:text-slate-400">
                Inactive {c.lastActiveDays}d • CLV ${c.clv.toLocaleString()} • Retention prob {c.retentionProbability}%
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                setFlaggedIds((prev) => (prev.includes(c.id) ? prev : [...prev, c.id]))
              }
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold ${
                isFlagged
                  ? 'bg-emerald-500/20 text-emerald-400'
                  : 'bg-blue-600 text-white hover:bg-blue-500'
              }`}
            >
              <UserCheck className="h-3.5 w-3.5" />
              {isFlagged ? 'Outreach Queued' : 'Queue Win-Back'}
            </button>
          </div>
        );
      })}
    </div>
  );
};

export const CustomerActivityTableWidget: React.FC = () => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'Active' | 'At Risk' | 'Inactive'>('ALL');
  const [selected, setSelected] = useState<CustomerRecord | null>(CUSTOMER_RECORDS[0]);

  const filtered = useMemo(() => {
    return CUSTOMER_RECORDS.filter((c) => {
      if (statusFilter !== 'ALL' && c.status !== statusFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return c.name.toLowerCase().includes(q) || c.segment.toLowerCase().includes(q);
      }
      return true;
    });
  }, [search, statusFilter]);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="relative min-w-[200px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search accounts or segments..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-8 pr-3 text-xs text-slate-900 dark:border-slate-700 dark:bg-navy-850 dark:text-slate-100"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
          aria-label="Filter customers by status"
          className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 dark:border-slate-700 dark:bg-navy-850 dark:text-slate-100"
        >
          <option value="ALL">All Statuses</option>
          <option value="Active">Active</option>
          <option value="At Risk">At Risk</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-100 text-slate-600 dark:bg-navy-850 dark:text-slate-400">
            <tr>
              <th className="px-3 py-2.5 font-medium">Customer</th>
              <th className="px-3 py-2.5 font-medium">Segment</th>
              <th className="px-3 py-2.5 font-medium">CLV</th>
              <th className="px-3 py-2.5 font-medium">Health</th>
              <th className="px-3 py-2.5 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {filtered.map((c) => (
              <tr
                key={c.id}
                onClick={() => setSelected(c)}
                className={`cursor-pointer ${
                  selected?.id === c.id ? 'bg-blue-500/10' : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                }`}
              >
                <td className="px-3 py-2.5 font-semibold text-slate-900 dark:text-slate-100">{c.name}</td>
                <td className="px-3 py-2.5 text-slate-500 dark:text-slate-300">{c.segment}</td>
                <td className="px-3 py-2.5 font-mono">${c.clv.toLocaleString()}</td>
                <td className="px-3 py-2.5 font-mono font-semibold text-blue-400">{c.healthScore}/100</td>
                <td className="px-3 py-2.5">
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
                      c.status === 'Active'
                        ? 'bg-emerald-500/15 text-emerald-400'
                        : c.status === 'At Risk'
                        ? 'bg-amber-500/15 text-amber-400'
                        : 'bg-red-500/15 text-red-400'
                    }`}
                  >
                    {c.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selected && (
        <div className="rounded-xl border border-blue-500/30 bg-blue-500/5 p-3 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-semibold text-slate-900 dark:text-white">
              {selected.name} ({selected.id})
            </span>
            <span className="font-mono text-blue-400">
              Monthly Spend: ${selected.monthlySpend.toLocaleString()}
            </span>
          </div>
          <p className="mt-1 text-slate-500 dark:text-slate-300">
            Last active {selected.lastActiveDays} day(s) ago • Retention probability: {selected.retentionProbability}%
          </p>
        </div>
      )}
    </div>
  );
};
