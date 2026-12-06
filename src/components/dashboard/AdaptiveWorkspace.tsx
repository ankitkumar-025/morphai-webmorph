import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, Columns2, Download, EyeOff, Zap } from 'lucide-react';
import { useAdaptiveLayout } from '../../hooks/useAdaptiveLayout';
import { usePreferenceStore } from '../../store/preferenceStore';
import { useWorkspaceStore } from '../../store/workspaceStore';
import { WidgetRenderer } from '../widgets/WidgetRenderer';

export const AdaptiveWorkspace: React.FC = () => {
  const { workspace, activeDevice } = useAdaptiveLayout();
  const previewDeviceMode = usePreferenceStore((s) => s.previewDeviceMode);
  const reducedMotion = usePreferenceStore((s) => s.accessibility.reducedMotion);
  const setShowCompareModal = useWorkspaceStore((s) => s.setShowCompareModal);
  const advanceWorkflowStep = useWorkspaceStore((s) => s.advanceWorkflowStep);
  const urgentFilterOnly = useWorkspaceStore((s) => s.urgentFilterOnly);
  const toggleUrgentFilter = useWorkspaceStore((s) => s.toggleUrgentFilter);
  const setSpotlightSection = useWorkspaceStore((s) => s.setSpotlightSection);

  const gridColsClass =
    workspace.columns === 1
      ? 'grid-cols-1'
      : workspace.columns === 2
      ? 'grid-cols-1 md:grid-cols-2'
      : 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3';

  const getColSpanClass = (span: 1 | 2 | 3) => {
    if (workspace.columns === 1) return 'col-span-1';
    if (workspace.columns === 2) {
      return span >= 2 ? 'md:col-span-2' : 'col-span-1';
    }
    if (span === 3) return 'md:col-span-2 xl:col-span-3';
    if (span === 2) return 'md:col-span-2 xl:col-span-2';
    return 'col-span-1';
  };

  // Frame width simulation when judge forces Tablet or Mobile preview on Desktop
  const previewContainerClass =
    previewDeviceMode === 'mobile'
      ? 'mx-auto max-w-[420px] rounded-3xl border-2 border-blue-500/40 p-3 shadow-2xl'
      : previewDeviceMode === 'tablet'
      ? 'mx-auto max-w-[840px] rounded-3xl border-2 border-violet-500/40 p-4 shadow-xl'
      : 'w-full';

  return (
    <div className={previewContainerClass}>
      {/* Workspace Header & Context-Specific Controls */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white/80 px-4 py-3 dark:border-slate-800 dark:bg-navy-900/80">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {workspace.title}
            </h2>
            <span className="rounded-full bg-blue-500/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-blue-400">
              {activeDevice.toUpperCase()} • {workspace.columns}-COL • {workspace.density.toUpperCase()}
            </span>
            {(workspace.urgency === 'critical' || workspace.urgency === 'high') && (
              <span className="inline-flex items-center gap-1 rounded-full bg-red-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-red-400">
                <Zap className="h-3 w-3" /> {workspace.urgency.toUpperCase()} URGENCY
              </span>
            )}
          </div>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            {workspace.subtitle}
          </p>
        </div>

        {/* Context-Specific Primary Actions */}
        <div className="flex flex-wrap items-center gap-2">
          {workspace.primaryActions.map((act) => (
            <button
              key={act.id}
              type="button"
              onClick={() => {
                if (act.actionType === 'compare') setShowCompareModal(true);
                else if (act.actionType === 'complete_step') advanceWorkflowStep();
                else if (act.actionType === 'export') {
                  setSpotlightSection('sec-sales-export');
                  document.getElementById('sec-sales-export')?.scrollIntoView({ behavior: 'smooth' });
                } else if (act.actionType === 'filter_urgent') {
                  toggleUrgentFilter();
                  setSpotlightSection('sec-ops-alerts');
                  document.getElementById('sec-ops-alerts')?.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                act.variant === 'primary'
                  ? 'bg-blue-600 text-white hover:bg-blue-500'
                  : act.variant === 'danger'
                  ? 'bg-red-600 text-white hover:bg-red-500'
                  : 'border border-slate-300 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              {act.actionType === 'compare' && <Columns2 className="h-3.5 w-3.5" />}
              {act.actionType === 'export' && <Download className="h-3.5 w-3.5" />}
              {act.actionType === 'filter_urgent' && <AlertCircle className="h-3.5 w-3.5" />}
              {act.actionType === 'filter_urgent' && urgentFilterOnly
                ? 'Showing Critical Only'
                : act.label}
            </button>
          ))}
        </div>
      </div>

      {/* Dynamic Widget Grid */}
      <div className={`grid gap-4 ${gridColsClass}`}>
        {workspace.widgets.map((widget) => {
          const spanClass = getColSpanClass(widget.colSpan);
          if (reducedMotion) {
            return (
              <div key={widget.widgetId} className={spanClass}>
                <WidgetRenderer widget={widget} />
              </div>
            );
          }

          return (
            <motion.div
              key={widget.widgetId}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className={spanClass}
            >
              <WidgetRenderer widget={widget} />
            </motion.div>
          );
        })}
      </div>

      {/* Deferred / Hidden Widgets Transparency Footer */}
      {workspace.hiddenWidgets.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-[11px] text-slate-500 dark:border-slate-800 dark:bg-navy-900/60 dark:text-slate-400">
          <EyeOff className="h-3.5 w-3.5 shrink-0" />
          <span>
            <strong>{workspace.hiddenWidgets.length}</strong> lower-priority or viewport-deferred components omitted to keep this workspace focused.
          </span>
        </div>
      )}
    </div>
  );
};
