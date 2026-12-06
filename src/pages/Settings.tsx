import React from 'react';
import { AccessibilityControls } from '../components/accessibility/AccessibilityControls';
import { usePreferenceStore } from '../store/preferenceStore';

export const Settings: React.FC = () => {
  const preferences = usePreferenceStore((s) => s.preferences);

  return (
    <div className="space-y-4">
      <AccessibilityControls />

      <div className="rounded-2xl border border-slate-200 bg-white p-6 text-xs dark:border-slate-800 dark:bg-navy-900">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
          Stored Personalization State (Explainable Rule-Based Adaptation)
        </h3>
        <p className="mt-1 text-slate-500 dark:text-slate-400">
          MorphAI stores explicit preference signals locally in your browser. No opaque black-box claims.
        </p>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-navy-850">
            <span className="text-slate-400">Pinned Widgets</span>
            <p className="mt-1 font-mono font-semibold text-blue-400">
              {preferences.pinnedWidgets.length > 0 ? preferences.pinnedWidgets.join(', ') : 'None'}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-navy-850">
            <span className="text-slate-400">Hidden Widgets</span>
            <p className="mt-1 font-mono font-semibold text-amber-400">
              {preferences.hiddenWidgets.length > 0 ? preferences.hiddenWidgets.join(', ') : 'None'}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-navy-850">
            <span className="text-slate-400">Detail Bias</span>
            <p className="mt-1 font-mono font-semibold text-emerald-400">
              {preferences.detailLevelBias}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
