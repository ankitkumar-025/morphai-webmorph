export type IntentCategory =
  | 'default_overview'
  | 'transaction_investigation'
  | 'sales_reporting'
  | 'customer_analysis'
  | 'business_monitoring'
  | 'product_analysis'
  | 'urgent_tasks'
  | 'ambiguous'
  | 'unknown';

export type UrgencyLevel = 'low' | 'medium' | 'high' | 'critical';

export type TimePeriod =
  | 'today'
  | 'yesterday'
  | 'this_week'
  | 'this_month'
  | 'this_quarter'
  | 'last_30_days'
  | 'unspecified';

export interface IntentEntity {
  type: 'metric' | 'gateway' | 'region' | 'segment' | 'product' | 'error_code' | 'time';
  value: string;
}

export interface IntentAlternative {
  category: IntentCategory;
  label: string;
  confidence: number;
  suggestedPrompt: string;
}

export interface IntentDetectionResult {
  rawCommand: string;
  primaryTask: string;
  secondaryTask: string | null;
  category: IntentCategory;
  confidence: number;
  urgency: UrgencyLevel;
  timePeriod: TimePeriod;
  keywords: string[];
  entities: IntentEntity[];
  requiredInformation: string[];
  expectedOutput: string;
  needsClarification: boolean;
  clarificationPrompt: string | null;
  alternatives: IntentAlternative[];
  providerName: string;
  analyzedAt: string;
}

export interface IntentProvider {
  name: string;
  detect(command: string): IntentDetectionResult;
}
