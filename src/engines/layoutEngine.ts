import { NAVIGATION_TEMPLATES } from '../data/intentTemplates';
import { WIDGET_REGISTRY } from '../data/widgetRegistry';
import type { IntentCategory, IntentDetectionResult } from '../types/intent';
import type { UserPreferences, WorkspaceConfiguration } from '../types/layout';
import type {
  AccessibilitySettings,
  ConfiguredWidget,
  ContentDensity,
  DeviceType,
  HiddenWidgetReason,
  WidgetDefinition,
  WidgetSize,
  WorkspaceAction,
} from '../types/widget';
import { calculateWidgetPriority } from './priorityEngine';
import { generateWorkflow } from './workflowEngine';

const WORKSPACE_TITLES: Record<IntentCategory, { title: string; subtitle: string }> = {
  default_overview: {
    title: 'Executive Overview Workspace',
    subtitle: 'Balanced multi-domain view. Enter any objective above to reconstruct this interface.',
  },
  transaction_investigation: {
    title: 'Failed Transaction Investigation Workspace',
    subtitle: 'Reconstructed around payment failure diagnostics, root-cause isolation, and recovery.',
  },
  sales_reporting: {
    title: 'Monthly Sales Reporting Workspace',
    subtitle: 'Reconstructed around revenue attainment, regional drivers, top SKUs, and report export.',
  },
  customer_analysis: {
    title: 'Customer Performance Analytics Workspace',
    subtitle: 'Reconstructed around segmentation, cohort retention, lifetime value, and churn risk.',
  },
  urgent_tasks: {
    title: 'Urgent Operations Command Center',
    subtitle: 'Reconstructed for immediate triage — critical alerts & P1 tasks elevated to top hierarchy.',
  },
  business_monitoring: {
    title: 'Anomaly & Business Monitoring Workspace',
    subtitle: 'Reconstructed around unusual activity signals, SLA health, and live incident correlation.',
  },
  product_analysis: {
    title: 'Product Performance Comparison Workspace',
    subtitle: 'Reconstructed around SKU revenue, growth trajectory, margin efficiency, and regional mix.',
  },
  ambiguous: {
    title: 'Intent Clarification Needed',
    subtitle: 'Select the intended business focus to reconstruct your workspace accurately.',
  },
  unknown: {
    title: 'Clarification Needed',
    subtitle: 'Objective outside recognized business workflows — select a supported capability below.',
  },
};

const DEVICE_ORDER: Record<DeviceType, number> = {
  mobile: 1,
  tablet: 2,
  desktop: 3,
};

function resolveColumns(
  device: DeviceType,
  accessibility: AccessibilitySettings
): 1 | 2 | 3 {
  if (device === 'mobile') return 1;
  if (accessibility.simplifiedLayout) return device === 'desktop' ? 2 : 1;
  if (device === 'tablet') return 2;
  if (accessibility.largeText) return 2;
  return 3;
}

function resolveDensity(
  device: DeviceType,
  preferences: UserPreferences,
  accessibility: AccessibilitySettings,
  urgency: IntentDetectionResult['urgency']
): ContentDensity {
  if (accessibility.simplifiedLayout) return 'simplified';
  if (accessibility.largeText) return 'spacious';
  if (preferences.preferredDensity !== 'auto') return preferences.preferredDensity;
  if (device === 'mobile') return 'compact';
  if (urgency === 'critical') return 'compact';
  return 'comfortable';
}

function resolveColSpan(
  size: WidgetSize,
  columns: 1 | 2 | 3,
  isUrgentTop: boolean
): 1 | 2 | 3 {
  if (columns === 1) return 1;
  if (isUrgentTop || size === 'full') return columns;
  if (columns === 2) {
    return size === 'lg' ? 2 : 1;
  }
  // 3-column desktop
  if (size === 'lg') return 2;
  return 1;
}

function resolveMaxWidgets(
  intent: IntentDetectionResult,
  device: DeviceType,
  preferences: UserPreferences,
  accessibility: AccessibilitySettings
): number {
  let base = device === 'desktop' ? 8 : device === 'tablet' ? 5 : 4;
  if (intent.category === 'default_overview') {
    base = device === 'desktop' ? 7 : device === 'tablet' ? 4 : 3;
  }
  if (accessibility.simplifiedLayout) {
    base = Math.min(base, 4);
  }
  if (intent.urgency === 'critical' && intent.category === 'urgent_tasks') {
    base = Math.min(base, device === 'desktop' ? 6 : 4);
  }
  const adjusted = base + preferences.detailLevelBias;
  return Math.max(2, Math.min(9, adjusted));
}

function buildPrimaryActions(category: IntentCategory): WorkspaceAction[] {
  switch (category) {
    case 'transaction_investigation':
      return [
        { id: 'act-compare', label: 'Compare Interface', actionType: 'compare', variant: 'secondary' },
        { id: 'act-step', label: 'Advance Step', actionType: 'complete_step', variant: 'primary' },
      ];
    case 'sales_reporting':
      return [
        { id: 'act-compare', label: 'Compare Interface', actionType: 'compare', variant: 'secondary' },
        { id: 'act-export', label: 'Quick Export CSV', actionType: 'export', variant: 'primary' },
      ];
    case 'urgent_tasks':
      return [
        { id: 'act-compare', label: 'Compare Interface', actionType: 'compare', variant: 'secondary' },
        { id: 'act-urgent', label: 'Focus Critical Only', actionType: 'filter_urgent', variant: 'danger' },
      ];
    default:
      return [
        { id: 'act-compare', label: 'Compare Interface', actionType: 'compare', variant: 'secondary' },
      ];
  }
}

export interface GenerateLayoutInput {
  intent: IntentDetectionResult;
  device: DeviceType;
  preferences: UserPreferences;
  accessibility: AccessibilitySettings;
  completedWorkflowSteps?: string[];
}

export function generateWorkspaceLayout({
  intent,
  device,
  preferences,
  accessibility,
  completedWorkflowSteps = [],
}: GenerateLayoutInput): WorkspaceConfiguration {
  const effectiveCategory: IntentCategory =
    intent.category === 'ambiguous' || intent.category === 'unknown'
      ? 'default_overview'
      : intent.category;

  const effectiveIntent: IntentDetectionResult =
    effectiveCategory === intent.category
      ? intent
      : { ...intent, category: effectiveCategory };

  const columns = resolveColumns(device, accessibility);
  const density = resolveDensity(device, preferences, accessibility, intent.urgency);
  const maxWidgets = resolveMaxWidgets(effectiveIntent, device, preferences, accessibility);

  const scored = WIDGET_REGISTRY.map((def: WidgetDefinition) => {
    const priority = calculateWidgetPriority(
      def,
      effectiveIntent,
      device,
      preferences,
      accessibility
    );
    const isRelevant =
      def.supportedIntents.includes(effectiveCategory) ||
      preferences.pinnedWidgets.includes(def.id) ||
      priority.finalScore >= 65;

    return {
      def,
      priority,
      isRelevant,
    };
  }).sort((a, b) => b.priority.finalScore - a.priority.finalScore);

  const visibleWidgets: ConfiguredWidget[] = [];
  const hiddenWidgets: HiddenWidgetReason[] = [];

  for (const item of scored) {
    const { def, priority, isRelevant } = item;
    const isUserHidden = preferences.hiddenWidgets.includes(def.id);
    const isPinned = preferences.pinnedWidgets.includes(def.id);
    const fitsDevice = DEVICE_ORDER[device] >= DEVICE_ORDER[def.minDevice];

    if (isUserHidden && !isPinned) {
      hiddenWidgets.push({
        widgetId: def.id,
        name: def.name,
        reason: 'Hidden by user preference',
        score: priority.finalScore,
      });
      continue;
    }

    if (!isRelevant) {
      hiddenWidgets.push({
        widgetId: def.id,
        name: def.name,
        reason: 'Low relevance for current intent',
        score: priority.finalScore,
      });
      continue;
    }

    if (!fitsDevice && !isPinned) {
      hiddenWidgets.push({
        widgetId: def.id,
        name: def.name,
        reason: `Deferred on ${device} viewport to preserve clarity`,
        score: priority.finalScore,
      });
      continue;
    }

    if (visibleWidgets.length >= maxWidgets && !isPinned) {
      hiddenWidgets.push({
        widgetId: def.id,
        name: def.name,
        reason: accessibility.simplifiedLayout
          ? 'Omitted in Simplified Layout mode'
          : `Beyond top ${maxWidgets} priority slots for ${device}`,
        score: priority.finalScore,
      });
      continue;
    }

    const highlightUrgent =
      (intent.urgency === 'critical' || intent.urgency === 'high') &&
      def.urgencyBoost >= 75;

    const colSpan = resolveColSpan(
      def.defaultSize,
      columns,
      visibleWidgets.length === 0 && (def.defaultSize === 'full' || highlightUrgent)
    );

    visibleWidgets.push({
      widgetId: def.id,
      definition: def,
      order: visibleWidgets.length + 1,
      colSpan,
      size: def.defaultSize,
      density,
      visible: true,
      pinned: isPinned,
      priority,
      highlightUrgent,
    });
  }

  // Ensure navigation matches active intent, and simplify if urgent/mobile
  const rawNav = NAVIGATION_TEMPLATES[effectiveCategory] ?? NAVIGATION_TEMPLATES.default_overview;
  const navigation =
    device === 'mobile' || accessibility.simplifiedLayout
      ? rawNav.slice(0, 4)
      : rawNav;

  const meta = WORKSPACE_TITLES[effectiveCategory];
  const workflow = generateWorkflow(
    effectiveCategory,
    intent.urgency,
    completedWorkflowSteps
  );

  const adaptationSummary: string[] = [
    `Intent "${effectiveCategory.replace('_', ' ')}" (${Math.round(intent.confidence * 100)}% confidence) selected ${visibleWidgets.length} high-priority components and deferred ${hiddenWidgets.length}.`,
    `Layout adapted for ${device.toUpperCase()} (${columns}-column grid, ${density} density).`,
  ];

  if (intent.urgency === 'critical' || intent.urgency === 'high') {
    adaptationSummary.push(
      `Urgency level "${intent.urgency.toUpperCase()}" elevated critical alerts and action panels to top hierarchy.`
    );
  }
  if (accessibility.simplifiedLayout) {
    adaptationSummary.push('Simplified Layout accessibility mode capped visible widgets and widened columns.');
  }
  if (accessibility.largeText) {
    adaptationSummary.push('Large Text mode switched spacing to spacious density with reduced column crowding.');
  }

  const preferenceAdjustments: string[] = [];
  if (preferences.pinnedWidgets.length > 0) {
    preferenceAdjustments.push(
      `Pinned widgets prioritized: ${preferences.pinnedWidgets.join(', ')}.`
    );
  }
  if (preferences.hiddenWidgets.length > 0) {
    preferenceAdjustments.push(
      `Excluded ${preferences.hiddenWidgets.length} user-hidden widget(s).`
    );
  }
  if (preferences.detailLevelBias !== 0) {
    preferenceAdjustments.push(
      preferences.detailLevelBias > 0
        ? `Detail bias (+${preferences.detailLevelBias}) expanded visible component count.`
        : `Simplification bias (${preferences.detailLevelBias}) reduced component density.`
    );
  }

  return {
    layoutId: `layout-${effectiveCategory}-${Date.now()}`,
    title: meta.title,
    subtitle: meta.subtitle,
    intentCategory: effectiveCategory,
    intentResult: intent,
    device,
    columns,
    density,
    urgency: intent.urgency,
    navigation,
    activeNavId: navigation[0]?.id ?? 'nav-overview',
    widgets: visibleWidgets,
    hiddenWidgets,
    workflow,
    primaryActions: buildPrimaryActions(effectiveCategory),
    adaptationSummary,
    preferenceAdjustments,
    generatedAt: new Date().toISOString(),
  };
}
