import React from 'react';
import { Accessibility, RotateCcw } from 'lucide-react';
import { usePreferenceStore } from '../../store/preferenceStore';
import type { AccessibilitySettings } from '../../types/widget';

export const AccessibilityControls: React.FC = () => {
  const accessibility = usePreferenceStore((s) => s.accessibility);
  const updateAccessibility = usePreferenceStore((s) => s.updateAccessibility);
  const resetPreferences = usePreferenceStore((s) => s.resetPreferences);

  const toggles: Array<{
    key: keyof AccessibilitySettings;
    label: string;
    description: string;
  }> = [
    {
      key: 'largeText',
      label: 'Large Text & Spacious Mode',
      description: 'Scales typography and widens layout cards to reduce crowding.',
    },
    {
      key: 'highContrast',
      label: 'High Contrast Mode',
      description: 'Maximizes border, surface, and focus-ring contrast.',
    },
    {
      key: 'reducedMotion',
      label: 'Reduced Motion Mode',
      description: 'Disables transition springs and applies instant layout morphing.',
    },
    {
      key: 'simplifiedLayout',
      label: 'Simplified Layout Mode',
      description: 'Caps workspace to top 4 highest-priority widgets and simplifies navigation.',
    },
    {
      key: 'keyboardHints',
      label: 'Keyboard Navigation Hints',
      description: 'Shows keyboard shortcut indicators and enhanced focus states.',
    },
  ];

  return (
    <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-navy-900">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
        <div className="flex items-center gap-2.5">
          <Accessibility className="h-5 w-5 text-blue-400" />
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Accessibility & Adaptive Preferences
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Accessibility settings actively alter MorphAI&apos;s component density, column count, and hierarchy.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={resetPreferences}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset All Preferences
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {toggles.map((t) => {
          const enabled = accessibility[t.key];
          return (
            <label
              key={t.key}
              className="flex cursor-pointer items-start justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-navy-850/80"
            >
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">{t.label}</p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{t.description}</p>
              </div>
              <input
                type="checkbox"
                checked={enabled}
                onChange={(e) => updateAccessibility({ [t.key]: e.target.checked })}
                className="mt-1 h-4 w-4 accent-blue-600"
              />
            </label>
          );
        })}
      </div>
    </div>
  );
};
