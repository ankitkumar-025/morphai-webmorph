import React from 'react';
import {
  Bookmark,
  Columns2,
  Home,
  RotateCcw,
  Undo2,
} from 'lucide-react';
import { useViewport } from '../../hooks/useViewport';
import { useWorkspaceStore } from '../../store/workspaceStore';

export const DynamicTaskNav: React.FC = () => {
  const { activeDevice } = useViewport();
  const currentWorkspace = useWorkspaceStore((s) => s.currentWorkspace);
  const undoStack = useWorkspaceStore((s) => s.undoStack);
  const setActiveNav = useWorkspaceStore((s) => s.setActiveNav);
  const undoTransformation = useWorkspaceStore((s) => s.undoTransformation);
  const restoreDefaultWorkspace = useWorkspaceStore((s) => s.restoreDefaultWorkspace);
  const saveCurrentLayout = useWorkspaceStore((s) => s.saveCurrentLayout);
  const setShowCompareModal = useWorkspaceStore((s) => s.setShowCompareModal);
  const setSpotlightSection = useWorkspaceStore((s) => s.setSpotlightSection);
  const alerts = useWorkspaceStore((s) => s.alerts);
  const tasks = useWorkspaceStore((s) => s.tasks);
  const retriedTxIds = useWorkspaceStore((s) => s.retriedTxIds);

  const isMorphed = currentWorkspace.intentCategory !== 'default_overview';

  const getDynamicBadge = (id: string, fallback?: string | number) => {
    if (id === 'nav-ops-alerts') return alerts.filter((a) => !a.acknowledged).length;
    if (id === 'nav-ops-tasks') return tasks.filter((t) => !t.resolved).length;
    if (id === 'nav-tx-list') return Math.max(0, 8 - retriedTxIds.length);
    return fallback;
  };

  const handleNavClick = (navId: string, sectionId: string) => {
    setActiveNav(navId);
    setSpotlightSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav
      aria-label="Task-specific dynamic navigation"
      className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white/90 px-4 py-2.5 dark:border-slate-800 dark:bg-navy-900/90"
    >
      {/* Dynamic Intent-Driven Links */}
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="mr-1 rounded-md bg-blue-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-blue-400">
          {isMorphed ? 'Adaptive Nav' : 'Default Nav'}
        </span>

        {currentWorkspace.navigation.map((item) => {
          const active = currentWorkspace.activeNavId === item.id;
          const badgeValue = getDynamicBadge(item.id, item.badge);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id, item.sectionId)}
              title={item.description}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium transition-all ${
                active
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white'
              }`}
            >
              <span>{item.label}</span>
              {badgeValue !== undefined && (
                <span
                  className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] font-semibold ${
                    item.urgency === 'critical'
                      ? 'bg-red-500 text-white'
                      : active
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200'
                  }`}
                >
                  {badgeValue}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Workspace State Controls */}
      <div className="flex flex-wrap items-center gap-1.5">
        {isMorphed && (
          <button
            type="button"
            onClick={() => setShowCompareModal(true)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-violet-500/40 bg-violet-500/10 px-3 py-1.5 text-xs font-semibold text-violet-700 hover:bg-violet-500/20 dark:text-violet-300"
          >
            <Columns2 className="h-3.5 w-3.5" />
            Compare Interface
          </button>
        )}

        <button
          type="button"
          onClick={saveCurrentLayout}
          title="Save current layout snapshot"
          className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          <Bookmark className="h-3.5 w-3.5" />
          <span className="hidden md:inline">Save</span>
        </button>

        {undoStack.length > 0 && (
          <button
            type="button"
            onClick={undoTransformation}
            title="Undo last transformation"
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <Undo2 className="h-3.5 w-3.5" />
            Undo
          </button>
        )}

        {isMorphed && (
          <button
            type="button"
            onClick={() => restoreDefaultWorkspace(activeDevice)}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <Home className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Default</span>
            <RotateCcw className="h-3 w-3 sm:hidden" />
          </button>
        )}
      </div>
    </nav>
  );
};
