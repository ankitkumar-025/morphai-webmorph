import { create } from 'zustand';
import { INITIAL_CRITICAL_ALERTS, INITIAL_OPERATIONAL_TASKS, type CriticalAlert, type OperationalTask } from '../data/operations';
import { detectIntent } from '../engines/intentEngine';
import { generateWorkspaceLayout } from '../engines/layoutEngine';
import { generateWorkflow } from '../engines/workflowEngine';
import type { IntentCategory, IntentDetectionResult } from '../types/intent';
import type { WorkspaceConfiguration } from '../types/layout';
import type { DeviceType } from '../types/widget';
import { loadFromStorage, saveToStorage } from '../utils/persistence';
import { apiClient, getStoredToken } from '../utils/apiClient';
import { usePreferenceStore } from './preferenceStore';

const WORKFLOW_STORAGE_KEY = 'morphai_workflow_progress_v1';

interface MorphPhaseStatus {
  isMorphing: boolean;
  stepIndex: number;
  label: string;
}

interface WorkspaceStoreState {
  currentCommand: string;
  currentWorkspace: WorkspaceConfiguration;
  defaultWorkspaceSnapshot: WorkspaceConfiguration;
  undoStack: WorkspaceConfiguration[];
  savedLayouts: WorkspaceConfiguration[];
  completedStepsByIntent: Record<string, string[]>;
  pendingClarification: IntentDetectionResult | null;
  activeSidebarSection: 'workspace' | 'history' | 'saved' | 'settings';
  showCompareModal: boolean;
  showWhyPanel: boolean;
  morphStatus: MorphPhaseStatus;

  // Interactive operational data state (for live demo actions)
  alerts: CriticalAlert[];
  tasks: OperationalTask[];
  appliedResolutions: string[];
  retriedTxIds: string[];
  urgentFilterOnly: boolean;
  spotlightSectionId: string | null;

  executeCommand: (command: string, device: DeviceType, forceCategory?: IntentCategory) => void;
  rebuildCurrentLayout: (device: DeviceType) => void;
  undoTransformation: () => void;
  restoreDefaultWorkspace: (device: DeviceType) => void;
  restoreWorkspaceSnapshot: (workspace: WorkspaceConfiguration) => void;
  saveCurrentLayout: () => void;
  setActiveNav: (navId: string) => void;
  toggleWorkflowStep: (stepId: string) => void;
  advanceWorkflowStep: () => void;
  setActiveSidebarSection: (section: 'workspace' | 'history' | 'saved' | 'settings') => void;
  setShowCompareModal: (open: boolean) => void;
  setShowWhyPanel: (open: boolean) => void;
  dismissClarification: () => void;

  // Live domain actions
  acknowledgeAlert: (alertId: string) => void;
  toggleTaskResolved: (taskId: string) => void;
  applyResolution: (resolutionId: string) => void;
  retryTransaction: (txId: string) => void;
  toggleUrgentFilter: () => void;
  setSpotlightSection: (sectionId: string | null) => void;
}

function createDefaultWorkspace(device: DeviceType = 'desktop'): WorkspaceConfiguration {
  const { preferences, accessibility } = usePreferenceStore.getState();
  const intent = detectIntent('');
  return generateWorkspaceLayout({
    intent,
    device,
    preferences,
    accessibility,
    completedWorkflowSteps: [],
  });
}

const INITIAL_WORKSPACE = createDefaultWorkspace('desktop');

export const useWorkspaceStore = create<WorkspaceStoreState>((set, get) => ({
  currentCommand: '',
  currentWorkspace: INITIAL_WORKSPACE,
  defaultWorkspaceSnapshot: INITIAL_WORKSPACE,
  undoStack: [],
  savedLayouts: [],
  completedStepsByIntent: loadFromStorage<Record<string, string[]>>(WORKFLOW_STORAGE_KEY, {}),
  pendingClarification: null,
  activeSidebarSection: 'workspace',
  showCompareModal: false,
  showWhyPanel: false,
  morphStatus: { isMorphing: false, stepIndex: 0, label: '' },

  alerts: INITIAL_CRITICAL_ALERTS,
  tasks: INITIAL_OPERATIONAL_TASKS,
  appliedResolutions: [],
  retriedTxIds: [],
  urgentFilterOnly: false,
  spotlightSectionId: null,

  executeCommand: (command, device, forceCategory) => {
    const prefState = usePreferenceStore.getState();
    let intent = detectIntent(command);

    if (forceCategory) {
      intent = {
        ...intent,
        category: forceCategory,
        needsClarification: false,
        clarificationPrompt: null,
        confidence: Math.max(intent.confidence, 0.88),
        primaryTask: `Focused ${forceCategory.replace('_', ' ')} workspace`,
      };
    }

    if (intent.needsClarification) {
      set({
        currentCommand: command,
        pendingClarification: intent,
        activeSidebarSection: 'workspace',
      });
      return;
    }

    const prevWorkspace = get().currentWorkspace;
    const completed = get().completedStepsByIntent[intent.category] ?? [];

    const nextWorkspace = generateWorkspaceLayout({
      intent,
      device,
      preferences: prefState.preferences,
      accessibility: prefState.accessibility,
      completedWorkflowSteps: completed,
    });

    prefState.addHistoryEntry({
      id: `hist-${Date.now()}`,
      command: command.trim() || nextWorkspace.title,
      intentCategory: nextWorkspace.intentCategory,
      confidence: intent.confidence,
      workspaceTitle: nextWorkspace.title,
      device,
      timestamp: new Date().toISOString(),
      workflowProgress: nextWorkspace.workflow.progressPercent,
    });

    const reducedMotion = prefState.accessibility.reducedMotion;

    if (reducedMotion) {
      set({
        currentCommand: command,
        currentWorkspace: nextWorkspace,
        undoStack: [prevWorkspace, ...get().undoStack].slice(0, 10),
        pendingClarification: null,
        activeSidebarSection: 'workspace',
      });
      return;
    }

    // Brief live morph pipeline visualization
    set({
      currentCommand: command,
      pendingClarification: null,
      activeSidebarSection: 'workspace',
      morphStatus: {
        isMorphing: true,
        stepIndex: 1,
        label: 'Analyzing objective & detecting intent...',
      },
    });

    setTimeout(() => {
      set({
        morphStatus: {
          isMorphing: true,
          stepIndex: 4,
          label: 'Scoring components & generating adaptive layout...',
        },
      });
    }, 180);

    setTimeout(() => {
      set((state) => ({
        currentWorkspace: nextWorkspace,
        undoStack: [prevWorkspace, ...state.undoStack].slice(0, 10),
        morphStatus: { isMorphing: false, stepIndex: 8, label: 'Workspace morphed' },
      }));
    }, 420);
  },

  rebuildCurrentLayout: (device) => {
    const { currentWorkspace, completedStepsByIntent } = get();
    const { preferences, accessibility } = usePreferenceStore.getState();
    const completed = completedStepsByIntent[currentWorkspace.intentCategory] ?? [];

    const next = generateWorkspaceLayout({
      intent: currentWorkspace.intentResult,
      device,
      preferences,
      accessibility,
      completedWorkflowSteps: completed,
    });
    next.activeNavId =
      next.navigation.find((n) => n.id === currentWorkspace.activeNavId)?.id ??
      next.navigation[0]?.id ??
      'nav-overview';

    set({
      currentWorkspace: next,
      defaultWorkspaceSnapshot:
        currentWorkspace.intentCategory === 'default_overview'
          ? next
          : get().defaultWorkspaceSnapshot,
    });
  },

  undoTransformation: () => {
    const [previous, ...rest] = get().undoStack;
    if (!previous) return;
    set({
      currentWorkspace: previous,
      currentCommand: previous.intentResult.rawCommand,
      undoStack: rest,
      pendingClarification: null,
    });
  },

  restoreDefaultWorkspace: (device) => {
    const prev = get().currentWorkspace;
    const { preferences, accessibility } = usePreferenceStore.getState();
    const freshDefault = generateWorkspaceLayout({
      intent: detectIntent(''),
      device,
      preferences,
      accessibility,
      completedWorkflowSteps: [],
    });
    set({
      currentCommand: '',
      currentWorkspace: freshDefault,
      defaultWorkspaceSnapshot: freshDefault,
      undoStack: prev.intentCategory !== 'default_overview' ? [prev, ...get().undoStack].slice(0, 10) : get().undoStack,
      pendingClarification: null,
    });
  },

  restoreWorkspaceSnapshot: (workspace) => {
    const prev = get().currentWorkspace;
    set({
      currentWorkspace: workspace,
      currentCommand: workspace.intentResult.rawCommand,
      undoStack: [prev, ...get().undoStack].slice(0, 10),
      activeSidebarSection: 'workspace',
    });
  },

  saveCurrentLayout: () => {
    const current = get().currentWorkspace;
    const exists = get().savedLayouts.some((l) => l.layoutId === current.layoutId);
    if (exists) return;
    if (getStoredToken()) {
      void apiClient.saveWorkspace(current).catch(() => {});
    }
    set({ savedLayouts: [current, ...get().savedLayouts].slice(0, 12) });
  },

  setActiveNav: (navId) => {
    set((s) => ({
      currentWorkspace: {
        ...s.currentWorkspace,
        activeNavId: navId,
      },
    }));
  },

  toggleWorkflowStep: (stepId) => {
    const { currentWorkspace, completedStepsByIntent } = get();
    const cat = currentWorkspace.intentCategory;
    const prevList = completedStepsByIntent[cat] ?? [];
    const nextList = prevList.includes(stepId)
      ? prevList.filter((id) => id !== stepId)
      : [...prevList, stepId];

    const updatedMap = { ...completedStepsByIntent, [cat]: nextList };
    saveToStorage(WORKFLOW_STORAGE_KEY, updatedMap);

    const updatedWorkflow = generateWorkflow(cat, currentWorkspace.urgency, nextList);
    set({
      completedStepsByIntent: updatedMap,
      currentWorkspace: {
        ...currentWorkspace,
        workflow: updatedWorkflow,
      },
    });
  },

  advanceWorkflowStep: () => {
    const active = get().currentWorkspace.workflow.steps.find((s) => s.status === 'active');
    if (active) {
      get().toggleWorkflowStep(active.id);
    }
  },

  setActiveSidebarSection: (section) => set({ activeSidebarSection: section }),
  setShowCompareModal: (open) => set({ showCompareModal: open }),
  setShowWhyPanel: (open) => set({ showWhyPanel: open }),
  dismissClarification: () => set({ pendingClarification: null }),

  acknowledgeAlert: (alertId) =>
    set((s) => ({
      alerts: s.alerts.map((a) =>
        a.id === alertId ? { ...a, acknowledged: !a.acknowledged } : a
      ),
    })),

  toggleTaskResolved: (taskId) =>
    set((s) => ({
      tasks: s.tasks.map((t) =>
        t.id === taskId ? { ...t, resolved: !t.resolved } : t
      ),
    })),

  applyResolution: (resolutionId) =>
    set((s) => ({
      appliedResolutions: s.appliedResolutions.includes(resolutionId)
        ? s.appliedResolutions
        : [...s.appliedResolutions, resolutionId],
    })),

  retryTransaction: (txId) =>
    set((s) => ({
      retriedTxIds: s.retriedTxIds.includes(txId)
        ? s.retriedTxIds
        : [...s.retriedTxIds, txId],
    })),

  toggleUrgentFilter: () =>
    set((s) => ({ urgentFilterOnly: !s.urgentFilterOnly })),

  setSpotlightSection: (sectionId) => {
    set({ spotlightSectionId: sectionId });
    if (sectionId) {
      setTimeout(() => {
        if (get().spotlightSectionId === sectionId) {
          set({ spotlightSectionId: null });
        }
      }, 2200);
    }
  },
}));
