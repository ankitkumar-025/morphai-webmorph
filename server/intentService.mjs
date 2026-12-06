const RULES = [
  {
    category: 'transaction_investigation',
    phrases: ['failed transactions', 'payment errors', 'payments failing', 'gateway timeout'],
    keywords: ['failed', 'failure', 'failing', 'transaction', 'transactions', 'payment', 'payments', 'error', 'timeout', 'stripe', 'adyen'],
    urgency: 'high',
    primaryTask: 'Investigate failed transactions & isolate payment root causes',
  },
  {
    category: 'sales_reporting',
    phrases: ['sales report', 'monthly sales', 'revenue growth', 'regional sales', 'revenue opportunities'],
    keywords: ['sales', 'report', 'revenue', 'monthly', 'regional', 'quota', 'growth', 'export'],
    urgency: 'medium',
    primaryTask: 'Compile revenue performance & generate exportable sales report',
  },
  {
    category: 'customer_analysis',
    phrases: ['customer performance', 'customer retention', 'inactive customers', 'high-value customers'],
    keywords: ['customer', 'customers', 'retention', 'churn', 'inactive', 'clv', 'segment', 'segmentation'],
    urgency: 'medium',
    primaryTask: 'Evaluate customer retention, segmentation, CLV, and churn risk',
  },
  {
    category: 'urgent_tasks',
    phrases: ['urgent business', 'most urgent', 'urgent issues', 'urgent tasks', 'critical activities'],
    keywords: ['urgent', 'critical', 'emergency', 'prioritize', 'priority', 'issues', 'alerts', 'pending', 'tasks'],
    urgency: 'critical',
    primaryTask: 'Surface critical operational issues & prioritize immediate actions',
  },
  {
    category: 'business_monitoring',
    phrases: ['unusual business', 'unusual activities', 'monitor business'],
    keywords: ['monitor', 'monitoring', 'unusual', 'anomaly', 'anomalies', 'operations', 'sla', 'incidents'],
    urgency: 'high',
    primaryTask: 'Monitor live business health & detect unusual operational activities',
  },
  {
    category: 'product_analysis',
    phrases: ['product performance', 'compare product', 'best-selling products'],
    keywords: ['product', 'products', 'sku', 'margin', 'compare'],
    urgency: 'low',
    primaryTask: 'Compare product revenue, unit growth, and margin contribution',
  },
];

export async function analyzeIntentOnServer(command) {
  const trimmed = String(command || '').trim();
  const apiKey = process.env.GEMINI_API_KEY;

  // Optional external Gemini API integration when GEMINI_API_KEY is configured
  if (apiKey && trimmed) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: `Classify this user business objective into exactly one category from [transaction_investigation, sales_reporting, customer_analysis, urgent_tasks, business_monitoring, product_analysis, unknown] and urgency from [low, medium, high, critical]. Return compact JSON {"category","confidence","urgency","primaryTask"}. Objective: "${trimmed}"`,
                  },
                ],
              },
            ],
          }),
        }
      );

      if (response.ok) {
        const data = await response.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const parsed = JSON.parse(jsonMatch[0]);
          if (parsed.category) {
            return {
              ...parsed,
              providerName: 'Gemini REST API (Backend Integration)',
              analyzedAt: new Date().toISOString(),
            };
          }
        }
      }
    } catch {
      // Fall back cleanly to deterministic rule engine
    }
  }

  const lower = trimmed.toLowerCase();
  const tokens = lower.replace(/[^a-z0-9\s-]/g, ' ').split(/\s+/).filter(Boolean);

  const scored = RULES.map((r) => {
    let score = 0;
    for (const p of r.phrases) {
      if (lower.includes(p)) score += 0.55;
    }
    for (const kw of r.keywords) {
      if (tokens.includes(kw)) score += 0.24;
    }
    const confidence = Math.min(0.98, Number((1 - Math.exp(-score * 1.15)).toFixed(2)));
    return { rule: r, confidence };
  }).sort((a, b) => b.confidence - a.confidence);

  const top = scored[0];
  return {
    category: top.confidence >= 0.34 ? top.rule.category : 'unknown',
    confidence: top.confidence,
    urgency: top.rule.urgency,
    primaryTask: top.rule.primaryTask,
    providerName: 'MorphAI Express API Hybrid Classifier',
    analyzedAt: new Date().toISOString(),
  };
}
