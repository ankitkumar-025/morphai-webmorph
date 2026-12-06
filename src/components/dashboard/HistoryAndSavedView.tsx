import React from 'react';
import { Bookmark, Clock, RotateCcw } from 'lucide-react';
import { useIntent } from '../../hooks/useIntent';
import { usePreferenceStore } from '../../store/preferenceStore';
import { useWorkspaceStore } from '../../store/workspaceStore';

export const HistoryView: React.FC = () => {
  const history = usePreferenceStore((s) => s.history);
  const { submitObjective } = useIntent();

  return (
    <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-navy-900">
      <div className="flex items-center gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <Clock className="h-5 w-5 text-blue-400" />
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Recent Activity & Intent History
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Click any previous objective to reconstruct that workspace immediately.
          </p>
        </div>
      </div>

      {history.length === 0 ? (
        <p className="text-xs text-slate-400">
          No commands executed yet. Try running a scenario from the main workspace.
        </p>
      ) : (
        <div className="space-y-2.5">
          {history.map((entry) => (
            <div
              key={entry.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs dark:border-slate-800 dark:bg-navy-850/80"
            >
              <div>
                <p className="font-semibold text-slate-900 dark:text-white">
                  &ldquo;{entry.command}&rdquo;
                </p>
                <p className="mt-1 font-mono text-[11px] text-slate-400">
                  {entry.workspaceTitle} • {Math.round(entry.confidence * 100)}% confidence • {entry.device.toUpperCase()} •{' '}
                  {new Date(entry.timestamp).toLocaleTimeString()}
                </p>
              </div>
              <button
                type="button"
                onClick={() => submitObjective(entry.command, entry.intentCategory)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3 py-1.5 font-semibold text-white hover:bg-blue-500"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Re-Morph
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export const SavedLayoutsView: React.FC = () => {
  const savedLayouts = useWorkspaceStore((s) => s.savedLayouts);
  const restoreWorkspaceSnapshot = useWorkspaceStore((s) => s.restoreWorkspaceSnapshot);

  return (
    <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-navy-900">
      <div className="flex items-center gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <Bookmark className="h-5 w-5 text-violet-400" />
        <div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">Saved Workspace Layouts</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Save any generated workspace using the &ldquo;Save&rdquo; button in the dynamic navigation bar.
          </p>
        </div>
      </div>

      {savedLayouts.length === 0 ? (
        <p className="text-xs text-slate-400">
          No layouts saved yet. Morph into a scenario and click &ldquo;Save&rdquo; to snapshot it here.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {savedLayouts.map((layout) => (
            <div
              key={layout.layoutId}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-xs dark:border-slate-800 dark:bg-navy-850/80"
            >
              <div>
                <p className="font-semibold text-slate-900 dark:text-white">{layout.title}</p>
                <p className="mt-1 text-slate-500 dark:text-slate-400">
                  {layout.widgets.length} widgets • {layout.device.toUpperCase()} • {layout.density}
                </p>
              </div>
              <button
                type="button"
                onClick={() => restoreWorkspaceSnapshot(layout)}
                className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-xl bg-violet-600 px-3 py-1.5 font-semibold text-white hover:bg-violet-500"
              >
                Restore Snapshot
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
