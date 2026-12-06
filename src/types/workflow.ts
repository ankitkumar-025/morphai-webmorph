import type { IntentCategory, UrgencyLevel } from './intent';

export type WorkflowStepStatus = 'completed' | 'active' | 'pending';

export interface WorkflowStep {
  id: string;
  order: number;
  title: string;
  description: string;
  targetSectionId: string;
  actionLabel: string;
  status: WorkflowStepStatus;
  completedAt?: string;
}

export interface WorkflowState {
  id: string;
  intentCategory: IntentCategory;
  title: string;
  urgency: UrgencyLevel;
  steps: WorkflowStep[];
  progressPercent: number;
}
