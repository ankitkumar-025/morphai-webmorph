import React from 'react';
import {
  HelpCircle,
  Laptop,
  Play,
  Smartphone,
  Tablet,
} from 'lucide-react';
import { HACKATHON_DEMO_SCENARIOS } from '../../data/intentTemplates';
import { useIntent } from '../../hooks/useIntent';
import { useViewport } from '../../hooks/useViewport';
import { useWorkspaceStore } from '../../store/workspaceStore';
import type { PreviewDeviceMode } from '../../types/widget';

export const HackathonDemoBar: React.FC = () => {
  const { submitObjective } = useIntent();
  const { activeDevice, previewDeviceMode, setPreviewDeviceMode } = useViewport();
  const currentCategory = useWorkspaceStore((s) => s.currentWorkspace.intentCategory);
  const showWhyPanel = useWorkspaceStore((s) => s.showWhyPanel);
  const setShowWhyPanel = useWorkspaceStore((s) => s.setShowWhyPanel);

  const deviceOptions: Array<{ mode: PreviewDeviceMode; label: string; icon: React.ReactNode }> = [
    { mode: 'auto', label: `Auto (${activeDevice})`, icon: <Laptop className="h-3.5 w-3.5" /> },
    { mode: 'desktop', label: 'Desktop', icon: <Laptop className="h-3.5 w-3.5" /> },
    { mode: 'tablet', label: 'Tablet', icon: <Tablet className="h-3.5 w-3.5" /> },
    { mode: 'mobile', label: 'Mobile', icon: <Smartphone className="h-3.5 w-3.5" /> },
  ];

  return (
    <div className="rounded-2xl border border-violet-500/30 bg-gradient-to-r from-blue-50 via-white to-violet-50 px-4 py-3 text-xs dark:from-blue-950/35 dark:via-navy-900 dark:to-violet-950/35">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Judge Scenario Triggers */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-violet-500/15 px-2.5 py-1 font-semibold text-violet-700 dark:bg-violet-500/20 dark:text-violet-300">
            <Play className="h-3 w-3" /> Hackathon Demo Mode
          </span>
          {HACKATHON_DEMO_SCENARIOS.map((sc) => {
            const active = currentCategory === sc.category;
            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => {
                  submitObjective(sc.command);
                  setShowWhyPanel(true);
                }}
                className={`rounded-xl border px-3 py-1.5 font-medium transition-all ${
                  active
                    ? 'border-blue-400 bg-blue-600 text-white shadow-sm'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-blue-500/60 hover:text-blue-600 dark:border-slate-700 dark:bg-navy-850/90 dark:text-slate-200 dark:hover:text-white'
                }`}
              >
                {sc.label}
              </button>
            );
          })}
        </div>

        {/* Device Preview Switcher & Why Panel Toggle */}
        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Preview Device Mode"
            className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-100 p-0.5 dark:border-slate-700 dark:bg-navy-950/70"
          >
            {deviceOptions.map((opt) => (
              <button
                key={opt.mode}
                type="button"
                onClick={() => setPreviewDeviceMode(opt.mode)}
                className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 font-medium transition-colors ${
                  previewDeviceMode === opt.mode
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                {opt.icon}
                <span className="hidden sm:inline">{opt.label}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowWhyPanel(!showWhyPanel)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-semibold transition-colors ${
              showWhyPanel
                ? 'border-violet-400 bg-violet-600 text-white'
                : 'border-slate-200 bg-white text-violet-700 hover:border-violet-400 dark:border-slate-700 dark:bg-navy-850 dark:text-violet-300'
            }`}
          >
            <HelpCircle className="h-3.5 w-3.5" />
            Why this layout?
          </button>
        </div>
      </div>
    </div>
  );
};
