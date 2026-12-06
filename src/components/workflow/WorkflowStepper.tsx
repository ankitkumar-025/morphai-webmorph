import React from 'react';
import { CheckCircle2, Circle, PlayCircle } from 'lucide-react';
import { useWorkspaceStore } from '../../store/workspaceStore';

export const WorkflowStepper: React.FC = () => {
  const workflow = useWorkspaceStore((s) => s.currentWorkspace.workflow);
  const toggleWorkflowStep = useWorkspaceStore((s) => s.toggleWorkflowStep);
  const setSpotlightSection = useWorkspaceStore((s) => s.setSpotlightSection);

  if (!workflow.steps.length) return null;

  const focusStepSection = (sectionId: string) => {
    setSpotlightSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white/90 p-4 dark:border-slate-800 dark:bg-navy-900/90">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-blue-400">
            Task-Specific Interaction Sequence
          </span>
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">{workflow.title}</h2>
        </div>

        <div className="flex items-center gap-3">
          <div className="h-2 w-28 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-blue-500 to-emerald-500 transition-all duration-300"
              style={{ width: `${workflow.progressPercent}%` }}
            />
          </div>
          <span className="font-mono text-xs font-semibold text-emerald-400">
            {workflow.progressPercent}% complete
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2 xl:grid-cols-5">
        {workflow.steps.map((step) => {
          const isCompleted = step.status === 'completed';
          const isActive = step.status === 'active';

          return (
            <div
              key={step.id}
              className={`flex flex-col justify-between rounded-xl border p-3 text-xs transition-all ${
                isCompleted
                  ? 'border-emerald-500/40 bg-emerald-500/10'
                  : isActive
                  ? 'border-blue-500/60 bg-blue-500/10 shadow-sm'
                  : 'border-slate-200 bg-slate-50/70 opacity-80 dark:border-slate-800 dark:bg-navy-850/70'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold text-slate-400">
                    STEP {step.order}
                  </span>
                  {isCompleted ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  ) : isActive ? (
                    <PlayCircle className="h-4 w-4 text-blue-400" />
                  ) : (
                    <Circle className="h-4 w-4 text-slate-500" />
                  )}
                </div>
                <p className="mt-1.5 font-semibold text-slate-900 dark:text-white">
                  {step.title}
                </p>
                <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                  {step.description}
                </p>
              </div>

              <div className="mt-3 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    focusStepSection(step.targetSectionId);
                    toggleWorkflowStep(step.id);
                  }}
                  className={`w-full rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
                    isCompleted
                      ? 'bg-emerald-500/20 text-emerald-700 hover:bg-emerald-500/30 dark:text-emerald-300'
                      : isActive
                      ? 'bg-blue-600 text-white hover:bg-blue-500'
                      : 'bg-slate-200 text-slate-700 hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {isCompleted ? 'Completed ✓' : step.actionLabel}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
