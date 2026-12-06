import React from 'react';
import { Brain, Cpu, Layers, Sliders, X } from 'lucide-react';
import { useWorkspaceStore } from '../../store/workspaceStore';

export const WhyLayoutPanel: React.FC = () => {
  const showWhyPanel = useWorkspaceStore((s) => s.showWhyPanel);
  const setShowWhyPanel = useWorkspaceStore((s) => s.setShowWhyPanel);
  const workspace = useWorkspaceStore((s) => s.currentWorkspace);

  if (!showWhyPanel) return null;

  const { intentResult, widgets, hiddenWidgets, adaptationSummary, preferenceAdjustments } =
    workspace;

  return (
    <div className="rounded-2xl border border-violet-500/40 bg-gradient-to-br from-white via-slate-50 to-violet-50 p-5 text-xs text-slate-700 shadow-lg dark:from-navy-900 dark:via-navy-900 dark:to-violet-950/30 dark:text-slate-200">
      <div className="flex items-start justify-between gap-3 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <Brain className="h-5 w-5 text-violet-600 dark:text-violet-400" />
          <div>
            <h2 className="text-sm font-bold text-slate-900 dark:text-white">
              Why this layout? — Explainable WebMorph Engine
            </h2>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Engine: {intentResult.providerName}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setShowWhyPanel(false)}
          aria-label="Close layout explanation"
          className="rounded-lg p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
        {/* Intent Detection Output */}
        <div className="rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-navy-950/70">
          <div className="mb-2 flex items-center gap-1.5 font-semibold text-blue-700 dark:text-blue-300">
            <Cpu className="h-4 w-4" /> 1. Detected Intent & Context
          </div>
          <dl className="space-y-1.5">
            <div className="flex justify-between">
              <dt className="text-slate-500 dark:text-slate-400">Category:</dt>
              <dd className="font-mono font-semibold text-slate-900 dark:text-white">{intentResult.category}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500 dark:text-slate-400">Confidence:</dt>
              <dd className="font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                {Math.round(intentResult.confidence * 100)}%
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500 dark:text-slate-400">Urgency:</dt>
              <dd className="font-mono font-semibold uppercase text-amber-600 dark:text-amber-400">
                {intentResult.urgency}
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500 dark:text-slate-400">Time Period:</dt>
              <dd className="font-mono text-slate-800 dark:text-slate-200">{intentResult.timePeriod}</dd>
            </div>
          </dl>
          {intentResult.keywords.length > 0 && (
            <div className="mt-2.5 flex flex-wrap gap-1">
              {intentResult.keywords.map((kw) => (
                <span
                  key={kw}
                  className="rounded bg-blue-500/15 px-1.5 py-0.5 font-mono text-[10px] text-blue-700 dark:text-blue-300"
                >
                  {kw}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Adaptation Rules Applied */}
        <div className="rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-navy-950/70">
          <div className="mb-2 flex items-center gap-1.5 font-semibold text-violet-700 dark:text-violet-300">
            <Sliders className="h-4 w-4" /> 2. Layout & Context Adaptation
          </div>
          <ul className="space-y-1.5 text-slate-700 dark:text-slate-300">
            {adaptationSummary.map((line) => (
              <li key={line} className="leading-relaxed">
                • {line}
              </li>
            ))}
            {preferenceAdjustments.map((line) => (
              <li key={line} className="leading-relaxed text-emerald-700 dark:text-emerald-300">
                • {line}
              </li>
            ))}
          </ul>
        </div>

        {/* Priority Formula Ranking */}
        <div className="rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-navy-950/70">
          <div className="mb-2 flex items-center gap-1.5 font-semibold text-emerald-700 dark:text-emerald-300">
            <Layers className="h-4 w-4" /> 3. Component Priority Ranking
          </div>
          <p className="mb-2 font-mono text-[10px] text-slate-500 dark:text-slate-400">
            Score = Intent×0.40 + Task×0.25 + Urgency×0.15 + Pref×0.10 + Context×0.10
          </p>
          <div className="max-h-36 space-y-1 overflow-y-auto pr-1">
            {widgets.map((w) => (
              <div key={w.widgetId} className="flex items-center justify-between text-[11px]">
                <span className="truncate pr-2 text-slate-800 dark:text-slate-200">
                  #{w.order} {w.definition.name}
                </span>
                <span className="font-mono font-semibold text-blue-600 dark:text-blue-400">
                  {w.priority.finalScore}
                </span>
              </div>
            ))}
            {hiddenWidgets.slice(0, 3).map((hw) => (
              <div key={hw.widgetId} className="flex items-center justify-between text-[11px] text-slate-400 dark:text-slate-500">
                <span className="truncate pr-2 line-through">{hw.name}</span>
                <span className="font-mono">{hw.score} (deferred)</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
