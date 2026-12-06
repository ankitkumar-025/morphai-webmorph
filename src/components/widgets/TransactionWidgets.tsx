import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  RefreshCw,
  Search,
  ShieldAlert,
  Wrench,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ERROR_CATEGORY_DISTRIBUTION,
  RELATED_TRANSACTION_EVENTS,
  RESOLUTION_RECOMMENDATIONS,
  ROOT_CAUSES,
  TRANSACTION_RECORDS,
  TX_SUCCESS_FAILURE_SERIES,
  type TransactionRecord,
} from '../../data/transactions';
import { useWorkspaceStore } from '../../store/workspaceStore';
import { CHART_TOOLTIP_PROPS } from '../../utils/chartTheme';

export const FailedTxKpiWidget: React.FC = () => {
  const retriedTxIds = useWorkspaceStore((s) => s.retriedTxIds);
  const appliedResolutions = useWorkspaceStore((s) => s.appliedResolutions);

  const recoveredCount = retriedTxIds.length + (appliedResolutions.includes('res-2') ? 98 : 0);
  const retriedAmount = TRANSACTION_RECORDS.filter((tx) => retriedTxIds.includes(tx.id)).reduce(
    (sum, tx) => sum + tx.amount,
    0
  );
  const batchRecovery = appliedResolutions.includes('res-2') ? 27700 : 0;
  const revenueAtRisk = Math.max(0, Math.round(40040 - retriedAmount - batchRecovery));

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-3.5">
        <p className="text-xs font-medium text-red-700 dark:text-red-300">Failed Today</p>
        <p className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
          {Math.max(0, 221 - recoveredCount)}
        </p>
        <p className="mt-1 text-[11px] text-red-600 dark:text-red-300/80">
          {recoveredCount > 0 ? `${recoveredCount} recovered / queued` : '+184% vs 7-day avg'}
        </p>
      </div>
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-navy-850">
        <p className="text-xs text-slate-500 dark:text-slate-400">Current Failure Rate</p>
        <p className="mt-1 text-2xl font-bold text-amber-500 dark:text-amber-400">12.8%</p>
        <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">Baseline: 2.1% (04:00 UTC)</p>
      </div>
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-navy-850">
        <p className="text-xs text-slate-500 dark:text-slate-400">Revenue At Risk</p>
        <p className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
          ${revenueAtRisk.toLocaleString()}
        </p>
        <p className="mt-1 text-[11px] text-emerald-600 dark:text-emerald-400">
          94% eligible for auto-retry
        </p>
      </div>
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-navy-850">
        <p className="text-xs text-slate-500 dark:text-slate-400">Primary Bottleneck</p>
        <p className="mt-1 text-lg font-bold text-blue-600 dark:text-blue-400">Stripe US-East</p>
        <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">51% ERR_GATEWAY_TIMEOUT</p>
      </div>
    </div>
  );
};

export const TxSuccessRateChartWidget: React.FC = () => {
  return (
    <div className="h-56 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={TX_SUCCESS_FAILURE_SERIES}>
          <XAxis dataKey="hour" stroke="#64748b" fontSize={11} />
          <YAxis stroke="#64748b" fontSize={11} />
          <Tooltip {...CHART_TOOLTIP_PROPS} />
          <Bar dataKey="succeeded" stackId="tx" fill="#10b981" name="Succeeded" radius={[0, 0, 0, 0]} />
          <Bar dataKey="failed" stackId="tx" fill="#ef4444" name="Failed" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export const ErrorCategoryChartWidget: React.FC = () => {
  return (
    <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-2">
      <div className="h-44 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={ERROR_CATEGORY_DISTRIBUTION}
              dataKey="count"
              nameKey="category"
              innerRadius={38}
              outerRadius={66}
              paddingAngle={3}
            >
              {ERROR_CATEGORY_DISTRIBUTION.map((entry) => (
                <Cell key={entry.category} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip {...CHART_TOOLTIP_PROPS} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="space-y-2">
        {ERROR_CATEGORY_DISTRIBUTION.map((item) => (
          <div key={item.category} className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-slate-700 dark:text-slate-300">{item.category}</span>
            </div>
            <span className="font-mono font-semibold text-slate-900 dark:text-white">
              {item.count} ({item.share}%)
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export const FailedTxTableWidget: React.FC = () => {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');
  const [selectedTx, setSelectedTx] = useState<TransactionRecord | null>(TRANSACTION_RECORDS[0]);

  const retriedTxIds = useWorkspaceStore((s) => s.retriedTxIds);
  const retryTransaction = useWorkspaceStore((s) => s.retryTransaction);

  const filtered = useMemo(() => {
    return TRANSACTION_RECORDS.filter((tx) => {
      if (categoryFilter !== 'ALL' && tx.errorCategory !== categoryFilter) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          tx.id.toLowerCase().includes(q) ||
          tx.customer.toLowerCase().includes(q) ||
          tx.gateway.toLowerCase().includes(q) ||
          tx.errorCode.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [search, categoryFilter]);

  return (
    <div className="space-y-3">
      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="relative min-w-[200px] flex-1">
          <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter by ID, customer, gateway, error..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-8 pr-3 text-xs text-slate-900 focus:border-blue-500 focus:outline-none dark:border-slate-700 dark:bg-navy-850 dark:text-slate-100"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          aria-label="Filter by error category"
          className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-800 dark:border-slate-700 dark:bg-navy-850 dark:text-slate-100"
        >
          <option value="ALL">All Categories</option>
          <option value="Gateway Timeout">Gateway Timeout</option>
          <option value="3DS Auth Failure">3DS Auth Failure</option>
          <option value="Fraud Rule Block">Fraud Rule Block</option>
          <option value="Insufficient Funds">Insufficient Funds</option>
        </select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-100 text-slate-600 dark:bg-navy-850 dark:text-slate-400">
            <tr>
              <th className="px-3 py-2.5 font-medium">ID</th>
              <th className="px-3 py-2.5 font-medium">Customer</th>
              <th className="px-3 py-2.5 font-medium">Gateway</th>
              <th className="px-3 py-2.5 font-medium">Error</th>
              <th className="px-3 py-2.5 font-medium">Amount</th>
              <th className="px-3 py-2.5 font-medium">Status</th>
              <th className="px-3 py-2.5 font-medium text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {filtered.map((tx) => {
              const isRetried = retriedTxIds.includes(tx.id);
              const isSelected = selectedTx?.id === tx.id;
              return (
                <tr
                  key={tx.id}
                  onClick={() => setSelectedTx(tx)}
                  className={`cursor-pointer transition-colors ${
                    isSelected
                      ? 'bg-blue-500/10'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                  }`}
                >
                  <td className="px-3 py-2.5 font-mono font-semibold text-blue-500">{tx.id}</td>
                  <td className="px-3 py-2.5 text-slate-900 dark:text-slate-100">{tx.customer}</td>
                  <td className="px-3 py-2.5 text-slate-600 dark:text-slate-300">{tx.gateway}</td>
                  <td className="px-3 py-2.5 font-mono text-[11px] text-amber-500">{tx.errorCode}</td>
                  <td className="px-3 py-2.5 font-mono text-slate-900 dark:text-slate-100">
                    ${tx.amount.toLocaleString()}
                  </td>
                  <td className="px-3 py-2.5">
                    {isRetried ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-400">
                        <CheckCircle2 className="h-3 w-3" /> Queued
                      </span>
                    ) : tx.status === 'failed' ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-red-500/15 px-2 py-0.5 text-[11px] font-medium text-red-400">
                        Failed
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-blue-500/15 px-2 py-0.5 text-[11px] font-medium text-blue-400">
                        {tx.status}
                      </span>
                    )}
                  </td>
                  <td className="px-3 py-2.5 text-right">
                    {tx.retryable && !isRetried ? (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          retryTransaction(tx.id);
                        }}
                        className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-2.5 py-1 text-[11px] font-medium text-white hover:bg-blue-500"
                      >
                        <RefreshCw className="h-3 w-3" /> Retry
                      </button>
                    ) : (
                      <span className="text-[11px] text-slate-400">Inspect</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Selected Transaction Inspector */}
      {selectedTx && (
        <div className="rounded-xl border border-blue-500/30 bg-blue-500/5 p-3 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-semibold text-slate-900 dark:text-white">
              Inspecting {selectedTx.id} — {selectedTx.customer}
            </span>
            <span className="font-mono text-slate-400">
              {selectedTx.timestamp} UTC • Latency: {selectedTx.latencyMs}ms
            </span>
          </div>
          <p className="mt-1 text-slate-600 dark:text-slate-300">
            Method: {selectedTx.paymentMethod} • Region: {selectedTx.region} • Email: {selectedTx.email} • Error:{' '}
            <span className="font-mono text-amber-400">{selectedTx.errorCode}</span>
          </p>
        </div>
      )}
    </div>
  );
};

export const ErrorTimelineChartWidget: React.FC = () => {
  return (
    <div className="h-44 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={TX_SUCCESS_FAILURE_SERIES}>
          <XAxis dataKey="hour" stroke="#64748b" fontSize={11} />
          <YAxis stroke="#64748b" fontSize={11} unit="%" />
          <Tooltip {...CHART_TOOLTIP_PROPS} />
          <Area
            type="monotone"
            dataKey="failureRate"
            stroke="#ef4444"
            fill="#ef4444"
            fillOpacity={0.2}
            name="Failure Rate %"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export const RootCausePanelWidget: React.FC = () => {
  return (
    <div className="space-y-2.5">
      {ROOT_CAUSES.map((rc) => (
        <div
          key={rc.id}
          className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-navy-850/70"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <ShieldAlert
                className={`h-4 w-4 ${
                  rc.severity === 'critical'
                    ? 'text-red-400'
                    : rc.severity === 'high'
                    ? 'text-amber-400'
                    : 'text-blue-400'
                }`}
              />
              <span className="text-xs font-semibold text-slate-900 dark:text-white">
                {rc.title}
              </span>
            </div>
            <span className="rounded-full bg-violet-500/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-violet-400">
              {rc.confidence}% confidence • {rc.affectedCount} tx
            </span>
          </div>
          <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300">{rc.summary}</p>
          <p className="mt-1 font-mono text-[11px] text-slate-400">{rc.evidence}</p>
        </div>
      ))}
    </div>
  );
};

export const RelatedEventsLogWidget: React.FC = () => {
  return (
    <div className="space-y-2">
      {RELATED_TRANSACTION_EVENTS.map((ev) => (
        <div
          key={ev.id}
          className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50/70 p-2.5 text-xs dark:border-slate-800 dark:bg-navy-850/70"
        >
          <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-400" />
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-900 dark:text-slate-100">{ev.source}</span>
              <span className="font-mono text-[11px] text-slate-400">{ev.time}</span>
            </div>
            <p className="mt-0.5 text-slate-600 dark:text-slate-300">{ev.message}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export const TxResolutionPanelWidget: React.FC = () => {
  const appliedResolutions = useWorkspaceStore((s) => s.appliedResolutions);
  const applyResolution = useWorkspaceStore((s) => s.applyResolution);

  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
      {RESOLUTION_RECOMMENDATIONS.map((res) => {
        const isApplied = appliedResolutions.includes(res.id);
        return (
          <div
            key={res.id}
            className={`flex flex-col justify-between rounded-xl border p-3.5 ${
              isApplied
                ? 'border-emerald-500/40 bg-emerald-500/10'
                : 'border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-navy-850/80'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-900 dark:text-white">
                  <Wrench className="h-3.5 w-3.5 text-blue-400" />
                  {res.effort}
                </span>
                <span className="font-mono text-[11px] font-semibold text-emerald-400">
                  {res.estimatedRecovery}
                </span>
              </div>
              <h4 className="mt-2 text-xs font-semibold text-slate-900 dark:text-slate-100">
                {res.title}
              </h4>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{res.impact}</p>
            </div>
            <button
              type="button"
              onClick={() => applyResolution(res.id)}
              disabled={isApplied}
              className={`mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-colors ${
                isApplied
                  ? 'bg-emerald-600/20 text-emerald-400'
                  : 'bg-blue-600 text-white hover:bg-blue-500'
              }`}
            >
              {isApplied ? (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5" /> Applied
                </>
              ) : (
                <>
                  <AlertCircle className="h-3.5 w-3.5" /> Execute Fix
                </>
              )}
            </button>
          </div>
        );
      })}
    </div>
  );
};
