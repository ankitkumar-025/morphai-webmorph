import { create } from 'zustand';
import { applyFeedbackToPreferences } from '../engines/adaptationEngine';
import type { IntentCategory } from '../types/intent';
import type { FeedbackType, InteractionHistoryEntry, UserPreferences } from '../types/layout';
import type { AccessibilitySettings, PreviewDeviceMode } from '../types/widget';
import { apiClient, getStoredToken } from '../utils/apiClient';
import { loadFromStorage, removeFromStorage, saveToStorage } from '../utils/persistence';

function syncPrefsToServer(nextPrefs: UserPreferences) {
  if (!getStoredToken()) return;
  void apiClient.savePreferences(nextPrefs).catch(() => {});
}

const PREFS_KEY = 'morphai_preferences_v1';
const HISTORY_KEY = 'morphai_history_v1';
const A11Y_KEY = 'morphai_accessibility_v1';

export const DEFAULT_PREFERENCES: UserPreferences = {
  pinnedWidgets: [],
  hiddenWidgets: [],
  widgetOrderBoosts: {},
  preferredDensity: 'auto',
  detailLevelBias: 0,
  feedbackHistory: [],
};

export const DEFAULT_ACCESSIBILITY: AccessibilitySettings = {
  largeText: false,
  highContrast: false,
  reducedMotion: false,
  simplifiedLayout: false,
  keyboardHints: true,
};

interface PreferenceStoreState {
  preferences: UserPreferences;
  accessibility: AccessibilitySettings;
  history: InteractionHistoryEntry[];
  previewDeviceMode: PreviewDeviceMode;
  theme: 'dark' | 'light';
  lastPreferenceChangeNote: string | null;

  togglePinWidget: (widgetId: string) => void;
  hideWidget: (widgetId: string) => void;
  unhideWidget: (widgetId: string) => void;
  moveWidgetBoost: (widgetId: string, delta: number) => void;
  submitFeedback: (
    feedback: FeedbackType,
    intentCategory: IntentCategory,
    activeWidgetIds: string[]
  ) => string;
  updateAccessibility: (patch: Partial<AccessibilitySettings>) => void;
  setPreviewDeviceMode: (mode: PreviewDeviceMode) => void;
  toggleTheme: () => void;
  addHistoryEntry: (entry: InteractionHistoryEntry) => void;
  clearPreferenceNote: () => void;
  resetPreferences: () => void;
}

export const usePreferenceStore = create<PreferenceStoreState>((set, get) => ({
  preferences: loadFromStorage<UserPreferences>(PREFS_KEY, DEFAULT_PREFERENCES),
  accessibility: loadFromStorage<AccessibilitySettings>(A11Y_KEY, DEFAULT_ACCESSIBILITY),
  history: loadFromStorage<InteractionHistoryEntry[]>(HISTORY_KEY, []),
  previewDeviceMode: 'auto',
  theme: 'dark',
  lastPreferenceChangeNote: null,

  togglePinWidget: (widgetId) => {
    const prefs = get().preferences;
    const isPinned = prefs.pinnedWidgets.includes(widgetId);
    const nextPrefs: UserPreferences = {
      ...prefs,
      pinnedWidgets: isPinned
        ? prefs.pinnedWidgets.filter((id) => id !== widgetId)
        : [...prefs.pinnedWidgets, widgetId],
      hiddenWidgets: prefs.hiddenWidgets.filter((id) => id !== widgetId),
    };
    saveToStorage(PREFS_KEY, nextPrefs);
    syncPrefsToServer(nextPrefs);
    set({
      preferences: nextPrefs,
      lastPreferenceChangeNote: isPinned
        ? `Unpinned "${widgetId}" — priority returned to algorithmic baseline.`
        : `Pinned "${widgetId}" — prioritized across relevant future workspaces.`,
    });
  },

  hideWidget: (widgetId) => {
    const prefs = get().preferences;
    if (prefs.hiddenWidgets.includes(widgetId)) return;
    const nextPrefs: UserPreferences = {
      ...prefs,
      hiddenWidgets: [...prefs.hiddenWidgets, widgetId],
      pinnedWidgets: prefs.pinnedWidgets.filter((id) => id !== widgetId),
    };
    saveToStorage(PREFS_KEY, nextPrefs);
    syncPrefsToServer(nextPrefs);
    set({
      preferences: nextPrefs,
      lastPreferenceChangeNote: `Hid "${widgetId}" — MorphAI will suppress it in future generations.`,
    });
  },

  unhideWidget: (widgetId) => {
    const prefs = get().preferences;
    const nextPrefs: UserPreferences = {
      ...prefs,
      hiddenWidgets: prefs.hiddenWidgets.filter((id) => id !== widgetId),
    };
    saveToStorage(PREFS_KEY, nextPrefs);
    syncPrefsToServer(nextPrefs);
    set({
      preferences: nextPrefs,
      lastPreferenceChangeNote: `Restored "${widgetId}" to eligible components.`,
    });
  },

  moveWidgetBoost: (widgetId, delta) => {
    const prefs = get().preferences;
    const current = prefs.widgetOrderBoosts[widgetId] ?? 0;
    const nextBoost = Math.max(-3, Math.min(4, current + delta));
    const nextPrefs: UserPreferences = {
      ...prefs,
      widgetOrderBoosts: {
        ...prefs.widgetOrderBoosts,
        [widgetId]: nextBoost,
      },
    };
    saveToStorage(PREFS_KEY, nextPrefs);
    syncPrefsToServer(nextPrefs);
    set({
      preferences: nextPrefs,
      lastPreferenceChangeNote: `Adjusted priority weight for "${widgetId}" (${delta > 0 ? '+' : ''}${delta}).`,
    });
  },

  submitFeedback: (feedback, intentCategory, activeWidgetIds) => {
    const prefs = get().preferences;
    const { nextPreferences, changeSummary } = applyFeedbackToPreferences(
      prefs,
      feedback,
      intentCategory,
      activeWidgetIds
    );
    saveToStorage(PREFS_KEY, nextPreferences);
    syncPrefsToServer(nextPreferences);
    set({
      preferences: nextPreferences,
      lastPreferenceChangeNote: changeSummary,
    });
    return changeSummary;
  },

  updateAccessibility: (patch) => {
    const next = { ...get().accessibility, ...patch };
    saveToStorage(A11Y_KEY, next);
    set({ accessibility: next });
  },

  setPreviewDeviceMode: (mode) => set({ previewDeviceMode: mode }),

  toggleTheme: () =>
    set((s) => ({ theme: s.theme === 'dark' ? 'light' : 'dark' })),

  addHistoryEntry: (entry) => {
    const next = [entry, ...get().history].slice(0, 20);
    saveToStorage(HISTORY_KEY, next);
    if (getStoredToken()) {
      void apiClient.saveHistoryEntry(entry).catch(() => {});
    }
    set({ history: next });
  },

  clearPreferenceNote: () => set({ lastPreferenceChangeNote: null }),

  resetPreferences: () => {
    removeFromStorage(PREFS_KEY);
    removeFromStorage(A11Y_KEY);
    set({
      preferences: DEFAULT_PREFERENCES,
      accessibility: DEFAULT_ACCESSIBILITY,
      lastPreferenceChangeNote: 'All user preferences and accessibility overrides reset to defaults.',
    });
  },
}));
