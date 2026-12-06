import type {
  FeedbackType,
  UserPreferences,
  WorkspaceComparisonDiff,
  WorkspaceConfiguration,
} from '../types/layout';
import type { IntentCategory } from '../types/intent';

export function applyFeedbackToPreferences(
  prefs: UserPreferences,
  feedback: FeedbackType,
  intentCategory: IntentCategory,
  activeWidgetIds: string[]
): { nextPreferences: UserPreferences; changeSummary: string } {
  const next: UserPreferences = {
    ...prefs,
    pinnedWidgets: [...prefs.pinnedWidgets],
    hiddenWidgets: [...prefs.hiddenWidgets],
    widgetOrderBoosts: { ...prefs.widgetOrderBoosts },
    feedbackHistory: [
      {
        id: `fb-${Date.now()}`,
        type: feedback,
        intentCategory,
        note: '',
        timestamp: new Date().toISOString(),
      },
      ...prefs.feedbackHistory.slice(0, 24),
    ],
  };

  let changeSummary = '';

  switch (feedback) {
    case 'useful': {
      // Slightly reinforce top 2 visible widgets for future priority scoring
      activeWidgetIds.slice(0, 2).forEach((id) => {
        next.widgetOrderBoosts[id] = Math.min(3, (next.widgetOrderBoosts[id] ?? 0) + 1);
      });
      changeSummary = 'Reinforced current top components in your priority preferences.';
      break;
    }
    case 'show_more': {
      next.detailLevelBias = Math.min(2, prefs.detailLevelBias + 1);
      next.preferredDensity = 'comfortable';
      changeSummary = 'Increased detail level (+1) to surface additional supporting widgets.';
      break;
    }
    case 'simplify': {
      next.detailLevelBias = Math.max(-2, prefs.detailLevelBias - 1);
      next.preferredDensity = 'simplified';
      changeSummary = 'Simplified layout density and reduced secondary widget clutter.';
      break;
    }
    case 'rearrange': {
      // Promote secondary analytical widgets if user wants a fresh arrangement
      if (activeWidgetIds.length >= 3) {
        const promoted = activeWidgetIds[2];
        next.widgetOrderBoosts[promoted] = Math.min(3, (next.widgetOrderBoosts[promoted] ?? 0) + 2);
        changeSummary = `Promoted "${promoted}" priority weight and regenerated arrangement.`;
      } else {
        changeSummary = 'Recalculated component ordering weights.';
      }
      break;
    }
    case 'hide_irrelevant': {
      if (activeWidgetIds.length > 2) {
        const lowestId = activeWidgetIds[activeWidgetIds.length - 1];
        if (!next.hiddenWidgets.includes(lowestId) && !next.pinnedWidgets.includes(lowestId)) {
          next.hiddenWidgets.push(lowestId);
          changeSummary = `Hid lowest-priority widget "${lowestId}" from future layouts.`;
        } else {
          changeSummary = 'Trimmed lowest-relevance widget slot.';
        }
      } else {
        changeSummary = 'Layout already at minimum focused widget count.';
      }
      break;
    }
  }

  next.feedbackHistory[0].note = changeSummary;
  return { nextPreferences: next, changeSummary };
}

export function computeWorkspaceDiff(
  before: WorkspaceConfiguration,
  after: WorkspaceConfiguration
): WorkspaceComparisonDiff {
  const beforeMap = new Map(
    before.widgets.map((w, idx) => [w.widgetId, { rank: idx + 1, score: w.priority.finalScore, name: w.definition.name }])
  );
  const afterMap = new Map(
    after.widgets.map((w, idx) => [w.widgetId, { rank: idx + 1, score: w.priority.finalScore, name: w.definition.name }])
  );

  const widgetsAdded: string[] = [];
  const widgetsRemoved: string[] = [];
  const widgetsReordered: WorkspaceComparisonDiff['widgetsReordered'] = [];

  for (const [id, info] of afterMap.entries()) {
    const prev = beforeMap.get(id);
    if (!prev) {
      widgetsAdded.push(info.name);
    } else if (prev.rank !== info.rank || prev.score !== info.score) {
      widgetsReordered.push({
        widgetId: id,
        name: info.name,
        beforeRank: prev.rank,
        afterRank: info.rank,
        scoreDelta: info.score - prev.score,
      });
    }
  }

  for (const [id, info] of beforeMap.entries()) {
    if (!afterMap.has(id)) {
      widgetsRemoved.push(info.name);
    }
  }

  return {
    beforeTitle: before.title,
    afterTitle: after.title,
    widgetsAdded,
    widgetsRemoved,
    widgetsReordered,
    navigationBefore: before.navigation.map((n) => n.label),
    navigationAfter: after.navigation.map((n) => n.label),
    workflowBefore: before.workflow.steps.map((s) => s.title),
    workflowAfter: after.workflow.steps.map((s) => s.title),
    densityBefore: before.density,
    densityAfter: after.density,
  };
}
