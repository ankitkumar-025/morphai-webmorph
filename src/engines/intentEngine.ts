import type {
  IntentAlternative,
  IntentCategory,
  IntentDetectionResult,
  IntentEntity,
  IntentProvider,
  TimePeriod,
  UrgencyLevel,
} from '../types/intent';

interface CategoryRule {
  category: IntentCategory;
  label: string;
  primaryTask: string;
  expectedOutput: string;
  requiredInformation: string[];
  strongPhrases: string[];
  keywords: Array<{ word: string; weight: number }>;
  defaultUrgency: UrgencyLevel;
  suggestedPrompt: string;
}

const CATEGORY_RULES: CategoryRule[] = [
  {
    category: 'transaction_investigation',
    label: 'Transaction Investigation',
    primaryTask: 'Investigate failed transactions & isolate payment root causes',
    expectedOutput: 'Error distribution, failed transaction table, root causes, and recovery actions',
    requiredInformation: ['Failed transaction count', 'Gateway latency', 'Error categories', 'Root causes'],
    strongPhrases: [
      'failed transactions',
      'failed transaction',
      'payment errors',
      'payments failing',
      'why payments are failing',
      'transaction failures',
      'gateway timeout',
      'declined payments',
    ],
    keywords: [
      { word: 'failed', weight: 0.28 },
      { word: 'failure', weight: 0.26 },
      { word: 'failing', weight: 0.26 },
      { word: 'transaction', weight: 0.24 },
      { word: 'transactions', weight: 0.24 },
      { word: 'payment', weight: 0.22 },
      { word: 'payments', weight: 0.22 },
      { word: 'investigate', weight: 0.16 },
      { word: 'error', weight: 0.18 },
      { word: 'errors', weight: 0.18 },
      { word: 'gateway', weight: 0.16 },
      { word: 'timeout', weight: 0.18 },
      { word: 'declined', weight: 0.18 },
      { word: 'stripe', weight: 0.14 },
      { word: 'adyen', weight: 0.14 },
      { word: '3ds', weight: 0.16 },
    ],
    defaultUrgency: 'high',
    suggestedPrompt: "Investigate today's failed transactions.",
  },
  {
    category: 'sales_reporting',
    label: 'Sales Reporting',
    primaryTask: 'Compile revenue performance & generate exportable sales report',
    expectedOutput: 'Revenue overview, sales trends, regional breakdown, top products, and exportable report',
    requiredInformation: ['Total revenue', 'YoY growth', 'Regional revenue', 'Top-selling products'],
    strongPhrases: [
      'sales report',
      'monthly sales',
      'revenue growth',
      'revenue opportunities',
      'regional sales',
      'compare this month',
      'prepare report',
      'sales performance',
    ],
    keywords: [
      { word: 'sales', weight: 0.28 },
      { word: 'report', weight: 0.24 },
      { word: 'reporting', weight: 0.24 },
      { word: 'revenue', weight: 0.26 },
      { word: 'monthly', weight: 0.16 },
      { word: 'regional', weight: 0.18 },
      { word: 'regions', weight: 0.18 },
      { word: 'quota', weight: 0.18 },
      { word: 'growth', weight: 0.16 },
      { word: 'opportunities', weight: 0.14 },
      { word: 'export', weight: 0.15 },
      { word: 'prepare', weight: 0.12 },
    ],
    defaultUrgency: 'medium',
    suggestedPrompt: "Prepare this month's sales report.",
  },
  {
    category: 'customer_analysis',
    label: 'Customer Performance Analysis',
    primaryTask: 'Evaluate customer retention, segmentation, CLV, and churn risk',
    expectedOutput: 'Segment breakdown, retention cohort curves, inactive account alerts, and customer directory',
    requiredInformation: ['Retention rate', 'Customer segments', 'Lifetime value', 'Inactive accounts'],
    strongPhrases: [
      'customer performance',
      'customer retention',
      'high-value customers',
      'high value customers',
      'inactive customers',
      'customer segmentation',
      'customer churn',
      'lifetime value',
    ],
    keywords: [
      { word: 'customer', weight: 0.28 },
      { word: 'customers', weight: 0.28 },
      { word: 'retention', weight: 0.25 },
      { word: 'churn', weight: 0.24 },
      { word: 'inactive', weight: 0.22 },
      { word: 'clv', weight: 0.22 },
      { word: 'segment', weight: 0.18 },
      { word: 'segments', weight: 0.18 },
      { word: 'segmentation', weight: 0.2 },
      { word: 'returning', weight: 0.14 },
      { word: 'accounts', weight: 0.12 },
    ],
    defaultUrgency: 'medium',
    suggestedPrompt: 'Analyse customer performance.',
  },
  {
    category: 'urgent_tasks',
    label: 'Urgent Operations & Task Triage',
    primaryTask: 'Surface critical operational issues & prioritize immediate actions',
    expectedOutput: 'Critical alerts banner, priority-sorted task queue, incident feed, and immediate remediations',
    requiredInformation: ['Critical alerts', 'Pending tasks', 'Priority distribution', 'SLA health'],
    strongPhrases: [
      'urgent business',
      'most urgent',
      'urgent issues',
      'urgent tasks',
      'critical activities',
      'pending critical',
      'prioritize today',
      'immediate attention',
    ],
    keywords: [
      { word: 'urgent', weight: 0.34 },
      { word: 'critical', weight: 0.3 },
      { word: 'emergency', weight: 0.3 },
      { word: 'prioritize', weight: 0.22 },
      { word: 'priority', weight: 0.2 },
      { word: 'issues', weight: 0.18 },
      { word: 'alerts', weight: 0.2 },
      { word: 'pending', weight: 0.18 },
      { word: 'tasks', weight: 0.2 },
      { word: 'asap', weight: 0.24 },
      { word: 'immediately', weight: 0.22 },
    ],
    defaultUrgency: 'critical',
    suggestedPrompt: 'Show me the most urgent business issues.',
  },
  {
    category: 'business_monitoring',
    label: 'Business & Anomaly Monitoring',
    primaryTask: 'Monitor live business health & detect unusual operational activities',
    expectedOutput: 'Anomaly alerts, operational SLA trends, payment signals, and incident timeline',
    requiredInformation: ['Unusual activities', 'SLA health', 'Incident load', 'Gateway signals'],
    strongPhrases: [
      'unusual business',
      'unusual activities',
      'unusual activity',
      'monitor business',
      'business performance',
      'important business metrics',
      'detect anomalies',
    ],
    keywords: [
      { word: 'monitor', weight: 0.26 },
      { word: 'monitoring', weight: 0.26 },
      { word: 'unusual', weight: 0.28 },
      { word: 'anomaly', weight: 0.28 },
      { word: 'anomalies', weight: 0.28 },
      { word: 'activities', weight: 0.18 },
      { word: 'operations', weight: 0.18 },
      { word: 'operational', weight: 0.18 },
      { word: 'sla', weight: 0.2 },
      { word: 'metrics', weight: 0.16 },
      { word: 'incidents', weight: 0.2 },
    ],
    defaultUrgency: 'high',
    suggestedPrompt: 'Identify unusual business activities.',
  },
  {
    category: 'product_analysis',
    label: 'Product Performance Analysis',
    primaryTask: 'Compare product revenue, unit growth, and margin contribution',
    expectedOutput: 'Product comparison matrix, top-selling SKUs, regional demand, and export summary',
    requiredInformation: ['Product revenue', 'Growth rate', 'Gross margin', 'Units sold'],
    strongPhrases: [
      'product performance',
      'compare product',
      'compare products',
      'best-selling products',
      'best selling products',
      'product revenue',
      'top products',
    ],
    keywords: [
      { word: 'product', weight: 0.3 },
      { word: 'products', weight: 0.3 },
      { word: 'sku', weight: 0.24 },
      { word: 'margin', weight: 0.2 },
      { word: 'best-selling', weight: 0.24 },
      { word: 'compare', weight: 0.18 },
      { word: 'performance', weight: 0.12 },
    ],
    defaultUrgency: 'low',
    suggestedPrompt: 'Compare product performance.',
  },
];

const URGENCY_BOOST_WORDS = [
  'urgent',
  'critical',
  'immediately',
  'asap',
  'emergency',
  'outage',
  'broken',
  'down',
  'now',
  'today',
  'alert',
];

function extractTimePeriod(lower: string): TimePeriod {
  if (/\btoday\b|\bnow\b|\bcurrent hour\b/.test(lower)) return 'today';
  if (/\byesterday\b/.test(lower)) return 'yesterday';
  if (/\bthis week\b|\bweekly\b/.test(lower)) return 'this_week';
  if (/\bthis month\b|\bmonthly\b/.test(lower)) return 'this_month';
  if (/\bquarter\b|\bq[1-4]\b/.test(lower)) return 'this_quarter';
  if (/\blast 30\b|\b30 days\b/.test(lower)) return 'last_30_days';
  return 'unspecified';
}

function extractEntities(lower: string): IntentEntity[] {
  const entities: IntentEntity[] = [];
  if (/stripe|adyen|razorpay|braintree|gateway/.test(lower)) {
    entities.push({ type: 'gateway', value: 'Payment Gateways' });
  }
  if (/revenue|sales|arr|clv|margin|failure rate/.test(lower)) {
    entities.push({ type: 'metric', value: 'Revenue & Performance KPIs' });
  }
  if (/north america|europe|emea|apac|latam|regional|region/.test(lower)) {
    entities.push({ type: 'region', value: 'Geographic Regions' });
  }
  if (/enterprise|smb|mid-market|inactive|high-value/.test(lower)) {
    entities.push({ type: 'segment', value: 'Customer Segments' });
  }
  if (/timeout|3ds|risk|fraud|insufficient/.test(lower)) {
    entities.push({ type: 'error_code', value: 'Gateway & Auth Errors' });
  }
  const period = extractTimePeriod(lower);
  if (period !== 'unspecified') {
    entities.push({ type: 'time', value: period.replace('_', ' ') });
  }
  return entities;
}

function computeUrgency(lower: string, baseUrgency: UrgencyLevel): UrgencyLevel {
  const hits = URGENCY_BOOST_WORDS.filter((w) => lower.includes(w)).length;
  if (lower.includes('critical') || lower.includes('emergency') || lower.includes('urgent') || hits >= 3) {
    return 'critical';
  }
  if (hits >= 2 || lower.includes('failing') || lower.includes('failed')) {
    return baseUrgency === 'critical' ? 'critical' : 'high';
  }
  return baseUrgency;
}

export class HybridRuleIntentProvider implements IntentProvider {
  name = 'MorphAI Hybrid Intent Classifier v2 (Local Zero-API)';

  detect(command: string): IntentDetectionResult {
    const trimmed = command.trim();
    const lower = trimmed.toLowerCase();
    const analyzedAt = new Date().toISOString();

    if (!trimmed) {
      return {
        rawCommand: command,
        primaryTask: 'Default Executive Workspace',
        secondaryTask: null,
        category: 'default_overview',
        confidence: 1,
        urgency: 'low',
        timePeriod: 'unspecified',
        keywords: [],
        entities: [],
        requiredInformation: ['Overview KPIs', 'Revenue Snapshot', 'System Health'],
        expectedOutput: 'Balanced multi-domain workspace',
        needsClarification: false,
        clarificationPrompt: null,
        alternatives: [],
        providerName: this.name,
        analyzedAt,
      };
    }

    const tokens = lower.replace(/[^a-z0-9\s-]/g, ' ').split(/\s+/).filter(Boolean);

    const scored = CATEGORY_RULES.map((rule) => {
      let rawScore = 0;
      const matchedKeywords: string[] = [];

      for (const phrase of rule.strongPhrases) {
        if (lower.includes(phrase)) {
          rawScore += 0.55;
          matchedKeywords.push(phrase);
        }
      }

      for (const kw of rule.keywords) {
        if (tokens.includes(kw.word) || (kw.word.includes('-') && lower.includes(kw.word))) {
          rawScore += kw.weight;
          if (!matchedKeywords.includes(kw.word)) {
            matchedKeywords.push(kw.word);
          }
        }
      }

      // Normalize to 0 - 0.99 range smoothly
      const confidence = Math.min(0.98, Number((1 - Math.exp(-rawScore * 1.15)).toFixed(2)));
      return {
        rule,
        confidence,
        matchedKeywords,
      };
    }).sort((a, b) => b.confidence - a.confidence);

    const top = scored[0];
    const runnerUp = scored[1];
    const timePeriod = extractTimePeriod(lower);
    const entities = extractEntities(lower);

    // Guard against unrelated / off-domain commands
    if (top.confidence < 0.34) {
      return {
        rawCommand: command,
        primaryTask: 'Clarification Required — Unrecognized Objective',
        secondaryTask: null,
        category: 'unknown',
        confidence: top.confidence,
        urgency: 'low',
        timePeriod,
        keywords: top.matchedKeywords,
        entities,
        requiredInformation: [],
        expectedOutput: 'User clarification before reconstructing workspace',
        needsClarification: true,
        clarificationPrompt:
          `I couldn't reliably map "${trimmed}" to a MorphAI business workspace (${Math.round(top.confidence * 100)}% confidence). Choose a focus area below or rephrase your business objective:`,
        alternatives: scored.slice(0, 4).map((item) => ({
          category: item.rule.category,
          label: item.rule.label,
          confidence: item.confidence,
          suggestedPrompt: item.rule.suggestedPrompt,
        })),
        providerName: this.name,
        analyzedAt,
      };
    }

    // Ambiguity check: close tie between top two categories with moderate confidence
    const margin = top.confidence - runnerUp.confidence;
    if (top.confidence < 0.62 && margin < 0.08) {
      return {
        rawCommand: command,
        primaryTask: `Clarify between ${top.rule.label} and ${runnerUp.rule.label}`,
        secondaryTask: runnerUp.rule.primaryTask,
        category: 'ambiguous',
        confidence: top.confidence,
        urgency: computeUrgency(lower, top.rule.defaultUrgency),
        timePeriod,
        keywords: Array.from(new Set([...top.matchedKeywords, ...runnerUp.matchedKeywords])),
        entities,
        requiredInformation: top.rule.requiredInformation,
        expectedOutput: 'Clarified workspace reconstruction',
        needsClarification: true,
        clarificationPrompt:
          `Your request "${trimmed}" matches multiple workspaces closely (${top.rule.label} vs ${runnerUp.rule.label}). Which workspace would you like MorphAI to construct?`,
        alternatives: scored.slice(0, 3).map((item) => ({
          category: item.rule.category,
          label: item.rule.label,
          confidence: item.confidence,
          suggestedPrompt: item.rule.suggestedPrompt,
        })),
        providerName: this.name,
        analyzedAt,
      };
    }

    const urgency = computeUrgency(lower, top.rule.defaultUrgency);
    const secondaryTask =
      runnerUp.confidence >= 0.42 ? runnerUp.rule.primaryTask : null;

    return {
      rawCommand: command,
      primaryTask: top.rule.primaryTask,
      secondaryTask,
      category: top.rule.category,
      confidence: top.confidence,
      urgency,
      timePeriod,
      keywords: top.matchedKeywords,
      entities,
      requiredInformation: top.rule.requiredInformation,
      expectedOutput: top.rule.expectedOutput,
      needsClarification: false,
      clarificationPrompt: null,
      alternatives: scored.slice(1, 3).map((item): IntentAlternative => ({
        category: item.rule.category,
        label: item.rule.label,
        confidence: item.confidence,
        suggestedPrompt: item.rule.suggestedPrompt,
      })),
      providerName: this.name,
      analyzedAt,
    };
  }
}

let activeProvider: IntentProvider = new HybridRuleIntentProvider();

export function setIntentProvider(provider: IntentProvider): void {
  activeProvider = provider;
}

export function detectIntent(command: string): IntentDetectionResult {
  return activeProvider.detect(command);
}
