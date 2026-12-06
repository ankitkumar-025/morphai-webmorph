import React from 'react';
import {
  Eye,
  LayoutGrid,
  Minimize2,
  PlusCircle,
  RotateCcw,
  Shuffle,
  ThumbsUp,
  X,
} from 'lucide-react';
import { usePreferenceStore } from '../../store/preferenceStore';
import { useWorkspaceStore } from '../../store/workspaceStore';
import type { FeedbackType } from '../../types/layout';

export const FeedbackBar: React.FC = () => {
  const currentWorkspace = useWorkspaceStore((s) => s.currentWorkspace);
  const submitFeedback = usePreferenceStore((s) => s.submitFeedback);
  const preferences = usePreferenceStore((s) => s.preferences);
  const unhideWidget = usePreferenceStore((s) => s.unhideWidget);
  const resetPreferences = usePreferenceStore((s) => s.resetPreferences);
  const lastNote = usePreferenceStore((s) => s.lastPreferenceChangeNote);
  const clearPreferenceNote = usePreferenceStore((s) => s.clearPreferenceNote);

  const activeWidgetIds = currentWorkspace.widgets.map((w) => w.widgetId);

  const handleFeedback = (type: FeedbackType) => {
    submitFeedback(type, currentWorkspace.intentCategory, activeWidgetIds);
  };

  const options: Array<{ type: FeedbackType; label: string; icon: React.ReactNode }> = [
    { type: 'useful', label: 'This layout is useful', icon: <ThumbsUp className="h-3.5 w-3.5" /> },
    { type: 'show_more', label: 'Show more information', icon: <PlusCircle className="h-3.5 w-3.5" /> },
    { type: 'simplify', label: 'Simplify this layout', icon: <Minimize2 className="h-3.5 w-3.5" /> },
    { type: 'rearrange', label: 'Change component arrangement', icon: <Shuffle className="h-3.5 w-3.5" /> },
    { type: 'hide_irrelevant', label: 'Hide irrelevant components', icon: <LayoutGrid className="h-3.5 w-3.5" /> },
  ];

  return (
    <div className="space-y-2.5 rounded-2xl border border-slate-200 bg-white/90 p-4 text-xs dark:border-slate-800 dark:bg-navy-900/90">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-semibold text-slate-900 dark:text-white">
            Continuous Adaptation Feedback
          </h3>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Teach MorphAI how you prefer this workspace. Future layouts adapt automatically from your saved preferences.
          </p>
        </div>

        {(preferences.pinnedWidgets.length > 0 ||
          preferences.hiddenWidgets.length > 0 ||
          preferences.detailLevelBias !== 0) && (
          <button
            type="button"
            onClick={resetPreferences}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-2.5 py-1 text-[11px] font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-3 w-3" />
            Restore Default Arrangement
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <button
            key={opt.type}
            type="button"
            onClick={() => handleFeedback(opt.type)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 font-medium text-slate-700 transition-colors hover:border-blue-500/50 hover:bg-blue-500/10 hover:text-blue-400 dark:border-slate-700 dark:bg-navy-850 dark:text-slate-200"
          >
            {opt.icon}
            {opt.label}
          </button>
        ))}
      </div>

      {/* Explicit Preference Change Explanation */}
      {lastNote && (
        <div className="flex items-center justify-between gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-emerald-300">
          <span>
            <strong>Preference Updated:</strong> {lastNote}
          </span>
          <button
            type="button"
            onClick={clearPreferenceNote}
            aria-label="Dismiss preference note"
            className="rounded p-0.5 hover:bg-emerald-500/20"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Restore User-Hidden Widgets */}
      {preferences.hiddenWidgets.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] text-slate-400">
          <span>Hidden by you:</span>
          {preferences.hiddenWidgets.map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => unhideWidget(id)}
              className="inline-flex items-center gap-1 rounded-full border border-slate-700 bg-navy-850 px-2.5 py-0.5 text-slate-300 hover:border-blue-400 hover:text-white"
            >
              <Eye className="h-3 w-3" /> Restore {id}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
