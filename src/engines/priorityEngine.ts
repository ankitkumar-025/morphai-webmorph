import type { IntentDetectionResult, UrgencyLevel } from '../types/intent';
import type { UserPreferences } from '../types/layout';
import type {
  AccessibilitySettings,
  DeviceType,
  PriorityBreakdown,
  WidgetDefinition,
} from '../types/widget';

const URGENCY_MULTIPLIER: Record<UrgencyLevel, number> = {
  low: 0.25,
  medium: 0.55,
  high: 0.85,
  critical: 1.0,
};

function clampScore(value: number): number {
  return Math.max(0, Math.min(100, Math.round(value)));
}

function buildExplanation(
  widget: WidgetDefinition,
  intent: IntentDetectionResult,
  intentScore: number,
  urgencyScore: number,
  preferenceScore: number,
  pinned: boolean
): string {
  const parts: string[] = [];

  if (intentScore >= 85) {
    parts.push(
      `${widget.name} is prioritized because it directly supports "${intent.primaryTask}".`
    );
  } else if (intentScore >= 55) {
    parts.push(`${widget.name} provides supporting context for this objective.`);
  } else {
    parts.push(`${widget.name} serves as secondary background reference.`);
  }

  if (urgencyScore >= 75) {
    parts.push(`Elevated urgency (${intent.urgency}) boosted its placement.`);
  }

  if (pinned) {
    parts.push('Pinned by your saved preference.');
  } else if (preferenceScore >= 70) {
    parts.push('Boosted based on your interaction & feedback history.');
  }

  return parts.join(' ');
}

export function calculateWidgetPriority(
  widget: WidgetDefinition,
  intent: IntentDetectionResult,
  device: DeviceType,
  preferences: UserPreferences,
  accessibility: AccessibilitySettings
): PriorityBreakdown {
  // 1. Intent Relevance (0 - 100, weight 0.40)
  let intentScore = 10;
  const primaryIndex = widget.supportedIntents.indexOf(intent.category);
  if (primaryIndex === 0) {
    intentScore = 96;
  } else if (primaryIndex > 0) {
    intentScore = 76;
  } else if (
    intent.secondaryTask &&
    widget.tags.some((t) => intent.secondaryTask!.toLowerCase().includes(t))
  ) {
    intentScore = 52;
  }

  // Keyword overlap bonus
  const keywordHits = widget.tags.filter((tag) =>
    intent.keywords.some((kw) => kw.includes(tag) || tag.includes(kw))
  ).length;
  intentScore = clampScore(intentScore + keywordHits * 4);

  // 2. Task Importance (0 - 100, weight 0.25)
  const importanceScore = clampScore(widget.baseImportance);

  // 3. Urgency (0 - 100, weight 0.15)
  const urgencyFactor = URGENCY_MULTIPLIER[intent.urgency];
  const urgencyScore = clampScore(widget.urgencyBoost * urgencyFactor);

  // 4. User Preference (0 - 100, weight 0.10)
  const isPinned = preferences.pinnedWidgets.includes(widget.id);
  const orderBoost = preferences.widgetOrderBoosts[widget.id] ?? 0;
  let preferenceScore = 50 + orderBoost * 15;
  if (isPinned) {
    preferenceScore = 100;
  }
  if (preferences.detailLevelBias > 0 && widget.defaultSize === 'full') {
    preferenceScore += 10;
  }
  preferenceScore = clampScore(preferenceScore);

  // 5. Context Relevance (Screen Space, Device & Accessibility) (0 - 100, weight 0.10)
  let contextScore = 75;
  if (device === 'mobile') {
    if (widget.minDevice === 'mobile') contextScore = 92;
    else if (widget.minDevice === 'tablet') contextScore = 40;
    else contextScore = 20;
  } else if (device === 'tablet') {
    contextScore = widget.minDevice === 'desktop' ? 45 : 85;
  } else {
    contextScore = 88;
  }

  if (accessibility.simplifiedLayout && widget.baseImportance < 85) {
    contextScore -= 28;
  }
  contextScore = clampScore(contextScore);

  // Weighted formula:
  // Final = Intent*0.40 + Importance*0.25 + Urgency*0.15 + Preference*0.10 + Context*0.10
  const weighted =
    intentScore * 0.4 +
    importanceScore * 0.25 +
    urgencyScore * 0.15 +
    preferenceScore * 0.1 +
    contextScore * 0.1;

  // Pinned widgets get a gentle deterministic bump so they rise to top tier
  const finalScore = clampScore(isPinned ? Math.max(weighted, 88) + 8 : weighted);

  return {
    intentScore,
    importanceScore,
    urgencyScore,
    preferenceScore,
    contextScore,
    finalScore,
    explanation: buildExplanation(
      widget,
      intent,
      intentScore,
      urgencyScore,
      preferenceScore,
      isPinned
    ),
  };
}
