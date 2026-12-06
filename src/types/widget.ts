import type { IntentCategory, UrgencyLevel } from './intent';

export type DeviceType = 'desktop' | 'tablet' | 'mobile';
export type PreviewDeviceMode = 'auto' | DeviceType;

export type WidgetSize = 'sm' | 'md' | 'lg' | 'full';
export type ContentDensity = 'compact' | 'comfortable' | 'spacious' | 'simplified';

export interface WidgetAction {
  id: string;
  label: string;
  description: string;
  variant?: 'primary' | 'secondary' | 'danger';
}

export interface WidgetDefinition {
  id: string;
  name: string;
  description: string;
  category: 'transactions' | 'sales' | 'customers' | 'operations' | 'products' | 'overview';
  supportedIntents: IntentCategory[];
  baseImportance: number; // 0 - 100
  urgencyBoost: number; // 0 - 100
  minDevice: DeviceType;
  defaultSize: WidgetSize;
  navSection: string;
  tags: string[];
  availableActions: WidgetAction[];
}

export interface PriorityBreakdown {
  intentScore: number; // 0 - 100 (weight 0.40)
  importanceScore: number; // 0 - 100 (weight 0.25)
  urgencyScore: number; // 0 - 100 (weight 0.15)
  preferenceScore: number; // 0 - 100 (weight 0.10)
  contextScore: number; // 0 - 100 (weight 0.10)
  finalScore: number; // 0 - 100 weighted total
  explanation: string;
}

export interface ConfiguredWidget {
  widgetId: string;
  definition: WidgetDefinition;
  order: number;
  colSpan: 1 | 2 | 3;
  size: WidgetSize;
  density: ContentDensity;
  visible: boolean;
  pinned: boolean;
  priority: PriorityBreakdown;
  highlightUrgent: boolean;
}

export interface HiddenWidgetReason {
  widgetId: string;
  name: string;
  reason: string;
  score: number;
}

export interface DynamicNavItem {
  id: string;
  label: string;
  sectionId: string;
  badge?: string | number;
  urgency?: UrgencyLevel;
  description: string;
}

export interface WorkspaceAction {
  id: string;
  label: string;
  actionType: 'export' | 'filter_urgent' | 'reset' | 'compare' | 'complete_step';
  variant: 'primary' | 'secondary' | 'danger';
}

export interface AccessibilitySettings {
  largeText: boolean;
  highContrast: boolean;
  reducedMotion: boolean;
  simplifiedLayout: boolean;
  keyboardHints: boolean;
}
