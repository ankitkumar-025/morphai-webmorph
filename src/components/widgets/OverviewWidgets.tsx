import React from 'react';
import {
  Activity,
  ArrowUpRight,
  CheckCircle2,
  CreditCard,
  DollarSign,
  Server,
  Users,
} from 'lucide-react';
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { MONTHLY_SALES_TREND } from '../../data/sales';
import { useIntent } from '../../hooks/useIntent';
import { CHART_TOOLTIP_PROPS } from '../../utils/chartTheme';

export const KpiOverviewWidget: React.FC = () => {
  const { submitObjective } = useIntent();

  const metrics = [
    {
      label: 'Monthly Revenue',
      value: '$571,000',
      delta: '+24.8% YoY',
      icon: DollarSign,
      color: 'text-emerald-400',
      prompt: "Prepare this month's sales report.",
    },
    {
      label: 'Active Customers',
      value: '5,248',
      delta: '89.4% retention',
      icon: Users,
      color: 'text-blue-400',
      prompt: 'Analyse customer performance.',
    },
    {
      label: 'Failed Transactions (Today)',
      value: '221',
      delta: '12.8% spike at 09:00',
      icon: CreditCard,
      color: 'text-red-400',
      prompt: "Investigate today's failed transactions.",
    },
    {
      label: 'Operational SLA',
      value: '91.5%',
      delta: '3 urgent alerts',
      icon: Activity,
      color: 'text-amber-400',
      prompt: 'Show me the most urgent business issues.',
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map((m) => {
        const Icon = m.icon;
        return (
          <button
            key={m.label}
            type="button"
            onClick={() => submitObjective(m.prompt)}
            className="group rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-left transition-all hover:border-blue-500/50 hover:bg-blue-500/5 dark:border-slate-800 dark:bg-navy-850/80"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {m.label}
              </span>
              <Icon className={`h-4 w-4 ${m.color}`} />
            </div>
            <div className="mt-2 flex items-baseline justify-between">
              <span className="text-xl font-bold text-slate-900 dark:text-white">
                {m.value}
              </span>
              <span className="inline-flex items-center gap-0.5 text-[11px] font-medium text-blue-500 opacity-80 group-hover:opacity-100">
                Focus <ArrowUpRight className="h-3 w-3" />
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{m.delta}</p>
          </button>
        );
      })}
    </div>
  );
};

export const RevenuePulseMiniWidget: React.FC = () => {
  return (
    <div className="space-y-3">
      <div className="flex items-baseline justify-between">
        <div>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">$571,000</p>
          <p className="text-xs text-emerald-500">+10.4% above monthly quota ($517k)</p>
        </div>
        <span className="rounded-lg bg-emerald-500/15 px-2.5 py-1 text-xs font-semibold text-emerald-400">
          On Track
        </span>
      </div>
      <div className="h-40 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={MONTHLY_SALES_TREND}>
            <XAxis dataKey="period" stroke="#64748b" fontSize={11} />
            <YAxis stroke="#64748b" fontSize={11} tickFormatter={(v) => `$${Math.round(v / 1000)}k`} />
            <Tooltip {...CHART_TOOLTIP_PROPS} />
            <Bar dataKey="revenue" fill="#3b82f6" radius={[6, 6, 0, 0]} name="Revenue" />
            <Bar dataKey="target" fill="#6366f1" radius={[6, 6, 0, 0]} name="Target" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export const QuickActivityFeedWidget: React.FC = () => {
  const items = [
    { id: 1, title: 'Stripe US-East latency crossed 12s', time: '8m ago', tone: 'text-red-400' },
    { id: 2, title: 'Apex Logistics renewed Enterprise annual plan', time: '22m ago', tone: 'text-emerald-400' },
    { id: 3, title: 'Monthly sales quota exceeded in APAC (+31%)', time: '1h ago', tone: 'text-blue-400' },
    { id: 4, title: 'Orion BioLabs flagged inactive for 34 days', time: '2h ago', tone: 'text-amber-400' },
  ];

  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li
          key={item.id}
          className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-slate-50/70 px-3 py-2 text-xs dark:border-slate-800 dark:bg-navy-850/60"
        >
          <span className={`font-medium ${item.tone}`}>{item.title}</span>
          <span className="shrink-0 pl-2 text-slate-400">{item.time}</span>
        </li>
      ))}
    </ul>
  );
};

export const SystemHealthBarWidget: React.FC = () => {
  const gateways = [
    { name: 'Stripe US-East', status: 'Degraded (12.4s)', ok: false },
    { name: 'Adyen EU', status: 'Minor 3DS Latency', ok: false },
    { name: 'Razorpay IN', status: 'Healthy (410ms)', ok: true },
    { name: 'Core Intent API', status: 'Healthy (38ms)', ok: true },
  ];

  return (
    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
      {gateways.map((gw) => (
        <div
          key={gw.name}
          className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2.5 dark:border-slate-800 dark:bg-navy-850/70"
        >
          <div className="flex items-center gap-2">
            <Server className="h-4 w-4 text-slate-400" />
            <span className="text-xs font-medium text-slate-800 dark:text-slate-200">{gw.name}</span>
          </div>
          <span
            className={`inline-flex items-center gap-1 text-[11px] font-semibold ${
              gw.ok ? 'text-emerald-400' : 'text-amber-400'
            }`}
          >
            {gw.ok && <CheckCircle2 className="h-3.5 w-3.5" />}
            {gw.status}
          </span>
        </div>
      ))}
    </div>
  );
};
