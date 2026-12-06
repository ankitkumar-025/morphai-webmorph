import React from 'react';
import {
  AlertOctagon,
  CheckCircle2,
  Circle,
  Flame,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  OPERATIONAL_PERFORMANCE_SERIES,
  PRIORITY_DISTRIBUTION_DATA,
  RECENT_INCIDENTS,
} from '../../data/operations';
import { useWorkspaceStore } from '../../store/workspaceStore';
import { CHART_TOOLTIP_PROPS } from '../../utils/chartTheme';

export const CriticalAlertsBannerWidget: React.FC = () => {
  const alerts = useWorkspaceStore((s) => s.alerts);
  const acknowledgeAlert = useWorkspaceStore((s) => s.acknowledgeAlert);
  const urgentFilterOnly = useWorkspaceStore((s) => s.urgentFilterOnly);
  const toggleUrgentFilter = useWorkspaceStore((s) => s.toggleUrgentFilter);

  const visibleAlerts = urgentFilterOnly
    ? alerts.filter((a) => a.severity === 'critical')
    : alerts;

  return (
    <div className="space-y-2.5">
      {urgentFilterOnly && (
        <div className="flex items-center justify-between rounded-xl border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-700 dark:text-red-300">
          <span>Showing <strong>Critical Severity Only</strong></span>
          <button
            type="button"
            onClick={toggleUrgentFilter}
            className="font-semibold underline hover:no-underline"
          >
            Show All Alerts
          </button>
        </div>
      )}
      {visibleAlerts.map((alert) => (
        <div
          key={alert.id}
          className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3.5 transition-all ${
            alert.acknowledged
              ? 'border-slate-300 bg-slate-100/80 opacity-75 dark:border-slate-700/60 dark:bg-slate-900/40'
              : alert.severity === 'critical'
              ? 'border-red-500/60 bg-red-500/15'
              : 'border-amber-500/50 bg-amber-500/10'
          }`}
        >
          <div className="flex items-start gap-2.5">
            <AlertOctagon
              className={`mt-0.5 h-4 w-4 shrink-0 ${
                alert.severity === 'critical' ? 'text-red-500 dark:text-red-400' : 'text-amber-500 dark:text-amber-400'
              }`}
            />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wide text-red-700 dark:text-red-300">
                  {alert.severity}
                </span>
                <span className="text-xs font-semibold text-slate-900 dark:text-white">
                  {alert.title}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">
                {alert.system} • Impact:{' '}
                <strong className="text-red-700 dark:text-red-300">{alert.impactedRevenue}</strong> •{' '}
                {alert.detectedAgo}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => acknowledgeAlert(alert.id)}
            className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
              alert.acknowledged
                ? 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-400'
                : 'bg-red-600 text-white hover:bg-red-500'
            }`}
          >
            {alert.acknowledged ? 'Acknowledged' : 'Acknowledge'}
          </button>
        </div>
      ))}
    </div>
  );
};

export const PendingUrgentTasksWidget: React.FC = () => {
  const tasks = useWorkspaceStore((s) => s.tasks);
  const toggleTaskResolved = useWorkspaceStore((s) => s.toggleTaskResolved);
  const urgentFilterOnly = useWorkspaceStore((s) => s.urgentFilterOnly);

  const priorityRank = { critical: 0, medium: 1, low: 2 };
  const filteredTasks = urgentFilterOnly
    ? tasks.filter((t) => t.priority === 'critical')
    : tasks;
  const sorted = [...filteredTasks].sort((a, b) => {
    if (a.resolved !== b.resolved) return a.resolved ? 1 : -1;
    return priorityRank[a.priority] - priorityRank[b.priority];
  });

  return (
    <div className="space-y-2.5">
      {sorted.map((task) => (
        <div
          key={task.id}
          className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3 text-xs transition-all ${
            task.resolved
              ? 'border-emerald-500/30 bg-emerald-500/5 opacity-75'
              : task.priority === 'critical'
              ? 'border-red-500/40 bg-red-500/10'
              : task.priority === 'medium'
              ? 'border-amber-500/30 bg-amber-500/5'
              : 'border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-navy-850/70'
          }`}
        >
          <div className="flex items-start gap-2.5">
            <button
              type="button"
              onClick={() => toggleTaskResolved(task.id)}
              aria-label={`Toggle resolved for ${task.title}`}
              className="mt-0.5 text-slate-400 hover:text-emerald-400"
            >
              {task.resolved ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              ) : (
                <Circle className="h-4 w-4" />
              )}
            </button>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                    task.priority === 'critical'
                      ? 'bg-red-500/20 text-red-400'
                      : task.priority === 'medium'
                      ? 'bg-amber-500/20 text-amber-400'
                      : 'bg-blue-500/20 text-blue-400'
                  }`}
                >
                  {task.priority}
                </span>
                <span
                  className={`font-semibold ${
                    task.resolved
                      ? 'line-through text-slate-400'
                      : 'text-slate-900 dark:text-slate-100'
                  }`}
                >
                  {task.title}
                </span>
              </div>
              <p className="mt-1 text-slate-500 dark:text-slate-400">
                Owner: {task.owner} • Category: {task.category} • Due: {task.dueIn}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => toggleTaskResolved(task.id)}
            className={`rounded-lg px-3 py-1.5 text-[11px] font-semibold ${
              task.resolved
                ? 'bg-slate-800 text-slate-300'
                : task.priority === 'critical'
                ? 'bg-red-600 text-white hover:bg-red-500'
                : 'bg-blue-600 text-white hover:bg-blue-500'
            }`}
          >
            {task.resolved ? 'Resolved ✓' : 'Mark Resolved'}
          </button>
        </div>
      ))}
    </div>
  );
};

export const PriorityDistributionChartWidget: React.FC = () => {
  return (
    <div className="h-44 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={PRIORITY_DISTRIBUTION_DATA}>
          <XAxis dataKey="level" stroke="#64748b" fontSize={11} />
          <YAxis stroke="#64748b" fontSize={11} />
          <Tooltip {...CHART_TOOLTIP_PROPS} />
          <Bar dataKey="count" radius={[6, 6, 0, 0]} name="Open Issues">
            {PRIORITY_DISTRIBUTION_DATA.map((entry) => (
              <Cell key={entry.level} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export const OperationalPerformanceChartWidget: React.FC = () => {
  return (
    <div className="h-48 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={OPERATIONAL_PERFORMANCE_SERIES}>
          <XAxis dataKey="time" stroke="#64748b" fontSize={11} />
          <YAxis stroke="#64748b" fontSize={11} domain={[85, 100]} unit="%" />
          <Tooltip {...CHART_TOOLTIP_PROPS} />
          <Area
            type="monotone"
            dataKey="slaHealth"
            stroke="#3b82f6"
            fill="#3b82f6"
            fillOpacity={0.2}
            name="SLA Health %"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export const RecentIncidentsFeedWidget: React.FC = () => {
  return (
    <div className="space-y-2 text-xs">
      {RECENT_INCIDENTS.map((inc) => (
        <div
          key={inc.id}
          className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2.5 dark:border-slate-800 dark:bg-navy-850/70"
        >
          <div className="min-w-0 pr-2">
            <div className="flex items-center gap-2">
              <Flame className="h-3.5 w-3.5 shrink-0 text-amber-400" />
              <span className="truncate font-semibold text-slate-900 dark:text-slate-100">
                {inc.title}
              </span>
            </div>
            <p className="mt-0.5 font-mono text-[11px] text-slate-400">
              {inc.id} • Duration: {inc.duration}
            </p>
          </div>
          <span
            className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
              inc.status === 'Active'
                ? 'bg-red-500/15 text-red-400'
                : inc.status === 'Resolved'
                ? 'bg-emerald-500/15 text-emerald-400'
                : 'bg-amber-500/15 text-amber-400'
            }`}
          >
            {inc.status}
          </span>
        </div>
      ))}
    </div>
  );
};

export const RecommendedActionsPanelWidget: React.FC = () => {
  const appliedResolutions = useWorkspaceStore((s) => s.appliedResolutions);
  const applyResolution = useWorkspaceStore((s) => s.applyResolution);

  const actions = [
    {
      id: 'ops-act-1',
      label: 'Activate Backup Payment Pool (US-West)',
      impact: 'Restores 94% of failing checkout traffic immediately',
    },
    {
      id: 'ops-act-2',
      label: 'Escalate Orion BioLabs Renewal Alert to Enterprise CS',
      impact: 'Protects $51,300 ARR renewal',
    },
  ];

  return (
    <div className="space-y-2.5 text-xs">
      {actions.map((act) => {
        const done = appliedResolutions.includes(act.id);
        return (
          <div
            key={act.id}
            className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-navy-850/80"
          >
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">{act.label}</p>
              <p className="mt-0.5 text-slate-500 dark:text-slate-400">{act.impact}</p>
            </div>
            <button
              type="button"
              onClick={() => applyResolution(act.id)}
              disabled={done}
              className={`inline-flex shrink-0 items-center gap-1 rounded-xl px-3 py-2 font-semibold ${
                done
                  ? 'bg-emerald-500/20 text-emerald-400'
                  : 'bg-blue-600 text-white hover:bg-blue-500'
              }`}
            >
              {done ? <ShieldCheck className="h-3.5 w-3.5" /> : <Zap className="h-3.5 w-3.5" />}
              {done ? 'Executed' : 'Run Now'}
            </button>
          </div>
        );
      })}
    </div>
  );
};
