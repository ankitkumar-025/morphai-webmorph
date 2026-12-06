import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  EyeOff,
  HelpCircle,
  Pin,
  PinOff,
} from 'lucide-react';
import { usePreferenceStore } from '../../store/preferenceStore';
import { useWorkspaceStore } from '../../store/workspaceStore';
import type { ConfiguredWidget } from '../../types/widget';

interface WidgetCardShellProps {
  config: ConfiguredWidget;
  children: React.ReactNode;
}

const DENSITY_PADDING: Record<ConfiguredWidget['density'], string> = {
  compact: 'p-3.5',
  comfortable: 'p-5',
  spacious: 'p-6',
  simplified: 'p-5',
};

export const WidgetCardShell: React.FC<WidgetCardShellProps> = ({ config, children }) => {
  const [showWhy, setShowWhy] = useState(false);

  const togglePinWidget = usePreferenceStore((s) => s.togglePinWidget);
  const hideWidget = usePreferenceStore((s) => s.hideWidget);
  const moveWidgetBoost = usePreferenceStore((s) => s.moveWidgetBoost);
  const spotlightSectionId = useWorkspaceStore((s) => s.spotlightSectionId);

  const { definition, priority, pinned, highlightUrgent, density, order } = config;
  const isSpotlighted = spotlightSectionId === definition.navSection;

  return (
    <section
      id={definition.navSection}
      aria-label={definition.name}
      className={`morph-card relative rounded-2xl border transition-all duration-200 ${
        DENSITY_PADDING[density]
      } ${
        isSpotlighted
          ? 'ring-2 ring-blue-500 ring-offset-2 ring-offset-slate-100 dark:ring-offset-navy-950 '
          : ''
      }${
        highlightUrgent
          ? 'border-red-500/60 bg-gradient-to-br from-red-500/10 via-white to-white shadow-lg shadow-red-950/10 dark:from-red-950/30 dark:via-slate-900/95 dark:to-slate-900 dark:shadow-red-950/20'
          : 'border-slate-200 bg-white shadow-sm dark:border-slate-800/90 dark:bg-navy-900/90'
      }`}
    >
      {/* Header Bar */}
      <div className="mb-3.5 flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex h-5 items-center rounded-md bg-slate-100 px-1.5 font-mono text-[11px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              #{order}
            </span>
            <h3 className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
              {definition.name}
            </h3>
            {highlightUrgent && (
              <span className="inline-flex items-center gap-1 rounded-full bg-red-500/15 px-2 py-0.5 text-[11px] font-medium text-red-400">
                <AlertTriangle className="h-3 w-3" />
                Urgent Priority
              </span>
            )}
            {pinned && (
              <span className="inline-flex items-center gap-1 rounded-full bg-blue-500/15 px-2 py-0.5 text-[11px] font-medium text-blue-400">
                Pinned
              </span>
            )}
          </div>
          {density !== 'compact' && (
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {definition.description}
            </p>
          )}
        </div>

        {/* Widget Adaptive Controls */}
        <div className="flex items-center gap-1">
          <span
            title="Algorithmic Priority Score"
            className="mr-1 rounded-lg bg-blue-500/10 px-2 py-1 font-mono text-[11px] font-semibold text-blue-600 dark:text-blue-400"
          >
            Score {priority.finalScore}
          </span>

          <button
            type="button"
            onClick={() => setShowWhy((v) => !v)}
            title="Why am I seeing this?"
            aria-label={`Explain priority for ${definition.name}`}
            className={`rounded-lg p-1.5 text-xs transition-colors ${
              showWhy
                ? 'bg-violet-500/20 text-violet-400'
                : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200'
            }`}
          >
            <HelpCircle className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => moveWidgetBoost(definition.id, 1)}
            title="Boost priority upward"
            aria-label={`Move ${definition.name} up`}
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => moveWidgetBoost(definition.id, -1)}
            title="Lower priority"
            aria-label={`Move ${definition.name} down`}
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          >
            <ArrowDown className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => togglePinWidget(definition.id)}
            title={pinned ? 'Unpin widget' : 'Pin widget to prioritize'}
            aria-label={pinned ? `Unpin ${definition.name}` : `Pin ${definition.name}`}
            className={`rounded-lg p-1.5 transition-colors ${
              pinned
                ? 'bg-blue-500/15 text-blue-400'
                : 'text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200'
            }`}
          >
            {pinned ? <PinOff className="h-3.5 w-3.5" /> : <Pin className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={() => hideWidget(definition.id)}
            title="Hide widget from future layouts"
            aria-label={`Hide ${definition.name}`}
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-red-500/10 hover:text-red-400"
          >
            <EyeOff className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Transparent Priority Explanation Panel */}
      {showWhy && (
        <div className="mb-4 rounded-xl border border-violet-500/30 bg-violet-500/5 p-3 text-xs">
          <div className="mb-1.5 flex items-center justify-between font-semibold text-violet-700 dark:text-violet-300">
            <span>Why am I seeing this?</span>
            <span className="font-mono">Final Score: {priority.finalScore}/100</span>
          </div>
          <p className="mb-2 text-slate-600 dark:text-slate-300">{priority.explanation}</p>
          <div className="grid grid-cols-2 gap-1.5 font-mono text-[11px] text-slate-500 dark:text-slate-400 sm:grid-cols-5">
            <div className="rounded bg-slate-100 px-2 py-1 dark:bg-slate-800/80">
              Intent (40%): <strong className="text-slate-900 dark:text-white">{priority.intentScore}</strong>
            </div>
            <div className="rounded bg-slate-100 px-2 py-1 dark:bg-slate-800/80">
              Task (25%): <strong className="text-slate-900 dark:text-white">{priority.importanceScore}</strong>
            </div>
            <div className="rounded bg-slate-100 px-2 py-1 dark:bg-slate-800/80">
              Urgency (15%): <strong className="text-slate-900 dark:text-white">{priority.urgencyScore}</strong>
            </div>
            <div className="rounded bg-slate-100 px-2 py-1 dark:bg-slate-800/80">
              Pref (10%): <strong className="text-slate-900 dark:text-white">{priority.preferenceScore}</strong>
            </div>
            <div className="rounded bg-slate-100 px-2 py-1 dark:bg-slate-800/80">
              Context (10%): <strong className="text-slate-900 dark:text-white">{priority.contextScore}</strong>
            </div>
          </div>
        </div>
      )}

      {/* Widget Body */}
      <div>{children}</div>
    </section>
  );
};
