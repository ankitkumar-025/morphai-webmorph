import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Command,
  Sparkles,
  X,
} from 'lucide-react';
import { SUGGESTED_COMMANDS } from '../../data/intentTemplates';
import { useIntent } from '../../hooks/useIntent';
import { useWorkspaceStore } from '../../store/workspaceStore';

interface CommandBarProps {
  focusSignal?: number;
}

export const CommandBar: React.FC<CommandBarProps> = ({ focusSignal = 0 }) => {
  const currentCommand = useWorkspaceStore((s) => s.currentCommand);
  const currentWorkspace = useWorkspaceStore((s) => s.currentWorkspace);
  const [input, setInput] = useState(currentCommand);
  const inputRef = useRef<HTMLInputElement>(null);

  const { submitObjective, pendingClarification, dismissClarification, morphStatus } =
    useIntent();

  useEffect(() => {
    setInput(currentCommand);
  }, [currentCommand]);

  useEffect(() => {
    if (focusSignal > 0) {
      inputRef.current?.focus();
    }
  }, [focusSignal]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitObjective(input);
  };

  const isDefault = currentWorkspace.intentCategory === 'default_overview';

  return (
    <div className="rounded-2xl border border-slate-200 bg-white/90 p-5 shadow-sm backdrop-blur dark:border-slate-800/90 dark:bg-navy-900/95">
      <div className="mx-auto max-w-4xl">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 text-white">
              <Sparkles className="h-3.5 w-3.5" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-500">
              WebMorph Intent Command Engine
            </span>
          </div>
          <span className="hidden items-center gap-1 rounded-md border border-slate-200 px-2 py-0.5 font-mono text-[11px] text-slate-400 dark:border-slate-700 sm:inline-flex">
            <Command className="h-3 w-3" /> Ctrl+K
          </span>
        </div>

        <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
          What do you want to accomplish today?
        </h1>
        {isDefault && (
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Stop navigating websites. Let websites navigate around you. Describe an objective to reconstruct this entire workspace.
          </p>
        )}

        <form onSubmit={handleSubmit} className="mt-3.5 flex flex-col gap-2 sm:flex-row">
          <div className="relative flex-1">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder='e.g. "Investigate today&apos;s failed transactions" or "Prepare this month&apos;s sales report"'
              aria-label="What do you want to accomplish today?"
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-blue-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-navy-850 dark:text-white dark:focus:bg-navy-950"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:from-blue-500 hover:to-violet-500"
          >
            Morph Interface
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        {/* Live Morphing Pipeline Indicator */}
        {morphStatus.isMorphing && (
          <div className="mt-3 flex items-center gap-2.5 rounded-xl border border-blue-500/30 bg-blue-500/10 px-3.5 py-2 text-xs text-blue-700 dark:text-blue-300">
            <span className="h-2 w-2 animate-ping rounded-full bg-blue-500 dark:bg-blue-400" />
            <span className="font-semibold">Step {morphStatus.stepIndex}/8:</span>
            <span>{morphStatus.label}</span>
          </div>
        )}

        {/* Clarification Prompt on Low Confidence or Ambiguity */}
        {pendingClarification && (
          <div className="mt-3.5 rounded-xl border border-amber-500/40 bg-amber-500/10 p-4 text-xs">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-2">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500 dark:text-amber-400" />
                <div>
                  <p className="font-semibold text-amber-800 dark:text-amber-200">
                    Clarification Needed (Confidence: {Math.round(pendingClarification.confidence * 100)}%)
                  </p>
                  <p className="mt-1 text-slate-700 dark:text-slate-200">{pendingClarification.clarificationPrompt}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={dismissClarification}
                aria-label="Dismiss clarification"
                className="rounded p-1 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {pendingClarification.alternatives.map((alt) => (
                <button
                  key={alt.category}
                  type="button"
                  onClick={() => submitObjective(alt.suggestedPrompt, alt.category)}
                  className="rounded-lg border border-amber-500/40 bg-white px-3 py-1.5 font-medium text-amber-800 hover:border-blue-500 hover:text-blue-700 dark:bg-navy-900 dark:text-amber-200 dark:hover:border-blue-400 dark:hover:text-white"
                >
                  {alt.label} →
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Suggested Command Chips */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-[11px] font-medium text-slate-400">Try:</span>
          {SUGGESTED_COMMANDS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setInput(item.command);
                submitObjective(item.command);
              }}
              className="rounded-full border border-slate-200 bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-700 transition-colors hover:border-blue-500/50 hover:bg-blue-500/10 hover:text-blue-400 dark:border-slate-700/80 dark:bg-navy-850 dark:text-slate-300"
            >
              {item.command}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
