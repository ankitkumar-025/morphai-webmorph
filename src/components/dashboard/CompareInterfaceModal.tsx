import React from 'react';
import { ArrowRight, MinusCircle, PlusCircle, RefreshCw, X } from 'lucide-react';
import { computeWorkspaceDiff } from '../../engines/adaptationEngine';
import { useWorkspaceStore } from '../../store/workspaceStore';

export const CompareInterfaceModal: React.FC = () => {
  const showCompareModal = useWorkspaceStore((s) => s.showCompareModal);
  const setShowCompareModal = useWorkspaceStore((s) => s.setShowCompareModal);
  const defaultWorkspace = useWorkspaceStore((s) => s.defaultWorkspaceSnapshot);
  const currentWorkspace = useWorkspaceStore((s) => s.currentWorkspace);

  if (!showCompareModal) return null;

  const diff = computeWorkspaceDiff(defaultWorkspace, currentWorkspace);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Before and After Interface Comparison"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
    >
      <div className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 text-xs text-slate-700 shadow-2xl dark:border-slate-700 dark:bg-navy-900 dark:text-slate-200">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <span className="font-mono text-[11px] font-semibold uppercase text-violet-600 dark:text-violet-400">
              Before-and-After Transformation Diff
            </span>
            <h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">
              {diff.beforeTitle} <ArrowRight className="mx-1 inline h-4 w-4 text-blue-500 dark:text-blue-400" />{' '}
              {diff.afterTitle}
            </h2>
            <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
              Before: {defaultWorkspace.widgets.length} widgets ({defaultWorkspace.columns}-col) → After:{' '}
              {currentWorkspace.widgets.length} widgets ({currentWorkspace.columns}-col)
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowCompareModal(false)}
            aria-label="Close comparison modal"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Components Added & Removed */}
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4">
            <h3 className="mb-2 flex items-center gap-1.5 font-semibold text-emerald-700 dark:text-emerald-300">
              <PlusCircle className="h-4 w-4" /> Components Added ({diff.widgetsAdded.length})
            </h3>
            {diff.widgetsAdded.length === 0 ? (
              <p className="text-slate-500 dark:text-slate-400">No new components added.</p>
            ) : (
              <ul className="space-y-1.5">
                {diff.widgetsAdded.map((name) => (
                  <li key={name} className="rounded-lg bg-emerald-500/10 px-2.5 py-1.5 text-emerald-800 dark:text-emerald-200">
                    + {name}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="rounded-xl border border-red-500/30 bg-red-500/5 p-4">
            <h3 className="mb-2 flex items-center gap-1.5 font-semibold text-red-700 dark:text-red-300">
              <MinusCircle className="h-4 w-4" /> Components Removed / Deferred ({diff.widgetsRemoved.length})
            </h3>
            {diff.widgetsRemoved.length === 0 ? (
              <p className="text-slate-500 dark:text-slate-400">No components removed.</p>
            ) : (
              <ul className="space-y-1.5">
                {diff.widgetsRemoved.map((name) => (
                  <li key={name} className="rounded-lg bg-red-500/10 px-2.5 py-1.5 text-red-800 dark:text-red-200">
                    − {name}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Navigation & Workflow Changes */}
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-navy-850">
            <h3 className="mb-2 font-semibold text-blue-700 dark:text-blue-300">Navigation Structure Changes</h3>
            <p className="text-slate-500 dark:text-slate-400">Before:</p>
            <div className="mt-1 flex flex-wrap gap-1.5">
              {diff.navigationBefore.map((n) => (
                <span key={n} className="rounded-md bg-slate-200 px-2 py-0.5 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  {n}
                </span>
              ))}
            </div>
            <p className="mt-3 text-slate-500 dark:text-slate-400">After Morph:</p>
            <div className="mt-1 flex flex-wrap gap-1.5">
              {diff.navigationAfter.map((n) => (
                <span key={n} className="rounded-md bg-blue-600/15 px-2 py-0.5 font-medium text-blue-700 dark:bg-blue-600/30 dark:text-blue-200">
                  {n}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-navy-850">
            <h3 className="mb-2 font-semibold text-violet-700 dark:text-violet-300">Workflow & Density Changes</h3>
            <p className="text-slate-500 dark:text-slate-400">
              Density: <strong className="text-slate-900 dark:text-white">{diff.densityBefore}</strong> →{' '}
              <strong className="text-violet-700 dark:text-violet-300">{diff.densityAfter}</strong>
            </p>
            <p className="mt-2 text-slate-500 dark:text-slate-400">Generated Task Sequence:</p>
            <ol className="mt-1.5 list-inside list-decimal space-y-1 text-slate-800 dark:text-slate-200">
              {diff.workflowAfter.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
        </div>

        {/* Reordered / Priority Shifts */}
        {diff.widgetsReordered.length > 0 && (
          <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-navy-850">
            <h3 className="mb-2 flex items-center gap-1.5 font-semibold text-amber-700 dark:text-amber-300">
              <RefreshCw className="h-4 w-4" /> Priority & Rank Shifts
            </h3>
            <div className="space-y-1.5">
              {diff.widgetsReordered.map((item) => (
                <div
                  key={item.widgetId}
                  className="flex items-center justify-between rounded-lg bg-white px-3 py-1.5 dark:bg-navy-900"
                >
                  <span>{item.name}</span>
                  <span className="font-mono text-amber-700 dark:text-amber-300">
                    Rank #{item.beforeRank} → #{item.afterRank} (Score{' '}
                    {item.scoreDelta >= 0 ? `+${item.scoreDelta}` : item.scoreDelta})
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
