import type { IntentDetectionResult, IntentCategory, UrgencyLevel } from './intent';
import type {
  ConfiguredWidget,
  ContentDensity,
  DeviceType,
  DynamicNavItem,
  HiddenWidgetReason,
  WorkspaceAction,
} from './widget';
import type { WorkflowState } from './workflow';

export interface WorkspaceConfiguration {
  layoutId: string;
  title: string;
  subtitle: string;
  intentCategory: IntentCategory;
  intentResult: IntentDetectionResult;
  device: DeviceType;
  columns: 1 | 2 | 3;
  density: ContentDensity;
  urgency: UrgencyLevel;
  navigation: DynamicNavItem[];
  activeNavId: string;
  widgets: ConfiguredWidget[];
  hiddenWidgets: HiddenWidgetReason[];
  workflow: WorkflowState;
  primaryActions: WorkspaceAction[];
  adaptationSummary: string[];
  preferenceAdjustments: string[];
  generatedAt: string;
}

export type FeedbackType =
  | 'useful'
  | 'show_more'
  | 'simplify'
  | 'rearrange'
  | 'hide_irrelevant';

export interface InteractionHistoryEntry {
  id: string;
  command: string;
  intentCategory: IntentCategory;
  confidence: number;
  workspaceTitle: string;
  device: DeviceType;
  timestamp: string;
  feedback?: FeedbackType;
  workflowProgress: number;
}

export interface UserPreferences {
  pinnedWidgets: string[];
  hiddenWidgets: string[];
  widgetOrderBoosts: Record<string, number>;
  preferredDensity: ContentDensity | 'auto';
  detailLevelBias: number; // -2 (more simplified) to +2 (more detailed)
  feedbackHistory: Array<{
    id: string;
    type: FeedbackType;
    intentCategory: IntentCategory;
    note: string;
    timestamp: string;
  }>;
}

export interface WorkspaceComparisonDiff {
  beforeTitle: string;
  afterTitle: string;
  widgetsAdded: string[];
  widgetsRemoved: string[];
  widgetsReordered: Array<{
    widgetId: string;
    name: string;
    beforeRank: number;
    afterRank: number;
    scoreDelta: number;
  }>;
  navigationBefore: string[];
  navigationAfter: string[];
  workflowBefore: string[];
  workflowAfter: string[];
  densityBefore: ContentDensity;
  densityAfter: ContentDensity;
}
