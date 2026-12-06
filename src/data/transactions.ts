export interface TransactionRecord {
  id: string;
  timestamp: string;
  customer: string;
  email: string;
  amount: number;
  currency: string;
  gateway: 'Stripe US-East' | 'Adyen EU' | 'Razorpay IN' | 'Braintree';
  paymentMethod: 'Visa •••• 4242' | 'Mastercard •••• 8819' | 'UPI' | 'ACH Direct' | 'Apple Pay';
  status: 'failed' | 'succeeded' | 'retrying';
  errorCode: 'ERR_GATEWAY_TIMEOUT' | 'ERR_3DS_CHALLENGE' | 'ERR_INSUFFICIENT_FUNDS' | 'ERR_RISK_BLOCK' | 'NONE';
  errorCategory: 'Gateway Timeout' | '3DS Auth Failure' | 'Insufficient Funds' | 'Fraud Rule Block' | 'None';
  latencyMs: number;
  region: 'North America' | 'Europe' | 'APAC';
  retryable: boolean;
}

export const TRANSACTION_RECORDS: TransactionRecord[] = [
  {
    id: 'TX-90481',
    timestamp: '09:42:18',
    customer: 'Apex Logistics Corp',
    email: 'billing@apexlogistics.io',
    amount: 4820.0,
    currency: 'USD',
    gateway: 'Stripe US-East',
    paymentMethod: 'Visa •••• 4242',
    status: 'failed',
    errorCode: 'ERR_GATEWAY_TIMEOUT',
    errorCategory: 'Gateway Timeout',
    latencyMs: 12480,
    region: 'North America',
    retryable: true,
  },
  {
    id: 'TX-90479',
    timestamp: '09:38:04',
    customer: 'Nordic Retail AB',
    email: 'ap@nordicretail.se',
    amount: 2150.5,
    currency: 'USD',
    gateway: 'Adyen EU',
    paymentMethod: 'Mastercard •••• 8819',
    status: 'failed',
    errorCode: 'ERR_3DS_CHALLENGE',
    errorCategory: '3DS Auth Failure',
    latencyMs: 3120,
    region: 'Europe',
    retryable: false,
  },
  {
    id: 'TX-90474',
    timestamp: '09:29:51',
    customer: 'Veloce Mobility',
    email: 'finance@velocemob.com',
    amount: 8940.0,
    currency: 'USD',
    gateway: 'Stripe US-East',
    paymentMethod: 'ACH Direct',
    status: 'failed',
    errorCode: 'ERR_GATEWAY_TIMEOUT',
    errorCategory: 'Gateway Timeout',
    latencyMs: 14920,
    region: 'North America',
    retryable: true,
  },
  {
    id: 'TX-90468',
    timestamp: '09:17:33',
    customer: 'KitePay Ventures',
    email: 'ops@kitepay.in',
    amount: 1290.0,
    currency: 'USD',
    gateway: 'Razorpay IN',
    paymentMethod: 'UPI',
    status: 'failed',
    errorCode: 'ERR_RISK_BLOCK',
    errorCategory: 'Fraud Rule Block',
    latencyMs: 740,
    region: 'APAC',
    retryable: false,
  },
  {
    id: 'TX-90462',
    timestamp: '09:08:12',
    customer: 'Helios Cloud Labs',
    email: 'accounts@helioscloud.dev',
    amount: 6340.0,
    currency: 'USD',
    gateway: 'Stripe US-East',
    paymentMethod: 'Visa •••• 4242',
    status: 'failed',
    errorCode: 'ERR_GATEWAY_TIMEOUT',
    errorCategory: 'Gateway Timeout',
    latencyMs: 13200,
    region: 'North America',
    retryable: true,
  },
  {
    id: 'TX-90455',
    timestamp: '08:54:47',
    customer: 'Boreal Health Systems',
    email: 'pay@borealhealth.org',
    amount: 3490.0,
    currency: 'USD',
    gateway: 'Braintree',
    paymentMethod: 'Apple Pay',
    status: 'failed',
    errorCode: 'ERR_INSUFFICIENT_FUNDS',
    errorCategory: 'Insufficient Funds',
    latencyMs: 920,
    region: 'North America',
    retryable: false,
  },
  {
    id: 'TX-90449',
    timestamp: '08:41:09',
    customer: 'Solstice Commerce',
    email: 'treasury@solstice.co.uk',
    amount: 5110.0,
    currency: 'USD',
    gateway: 'Adyen EU',
    paymentMethod: 'Mastercard •••• 8819',
    status: 'retrying',
    errorCode: 'ERR_3DS_CHALLENGE',
    errorCategory: '3DS Auth Failure',
    latencyMs: 2890,
    region: 'Europe',
    retryable: true,
  },
  {
    id: 'TX-90443',
    timestamp: '08:25:19',
    customer: 'Meridian Data Inc',
    email: 'billing@meridiandata.ai',
    amount: 7600.0,
    currency: 'USD',
    gateway: 'Stripe US-East',
    paymentMethod: 'Visa •••• 4242',
    status: 'failed',
    errorCode: 'ERR_GATEWAY_TIMEOUT',
    errorCategory: 'Gateway Timeout',
    latencyMs: 15000,
    region: 'North America',
    retryable: true,
  },
  {
    id: 'TX-90438',
    timestamp: '08:12:44',
    customer: 'Zenith Studios',
    email: 'finance@zenithstudios.io',
    amount: 1980.0,
    currency: 'USD',
    gateway: 'Razorpay IN',
    paymentMethod: 'UPI',
    status: 'succeeded',
    errorCode: 'NONE',
    errorCategory: 'None',
    latencyMs: 410,
    region: 'APAC',
    retryable: false,
  },
];

export const TX_SUCCESS_FAILURE_SERIES = [
  { hour: '04:00', succeeded: 412, failed: 9, failureRate: 2.1 },
  { hour: '05:00', succeeded: 465, failed: 11, failureRate: 2.3 },
  { hour: '06:00', succeeded: 530, failed: 14, failureRate: 2.6 },
  { hour: '07:00', succeeded: 618, failed: 28, failureRate: 4.3 },
  { hour: '08:00', succeeded: 690, failed: 67, failureRate: 8.8 },
  { hour: '09:00', succeeded: 642, failed: 94, failureRate: 12.8 },
];

export const ERROR_CATEGORY_DISTRIBUTION = [
  { category: 'Gateway Timeout', count: 112, share: 51, color: '#ef4444' },
  { category: '3DS Auth Failure', count: 54, share: 24, color: '#f59e0b' },
  { category: 'Fraud Rule Block', count: 31, share: 14, color: '#8b5cf6' },
  { category: 'Insufficient Funds', count: 24, share: 11, color: '#3b82f6' },
];

export interface RootCauseItem {
  id: string;
  title: string;
  severity: 'critical' | 'high' | 'medium';
  confidence: number;
  affectedCount: number;
  summary: string;
  evidence: string;
}

export const ROOT_CAUSES: RootCauseItem[] = [
  {
    id: 'rc-1',
    title: 'Stripe US-East Webhook & Tokenization Pool Saturation',
    severity: 'critical',
    confidence: 94,
    affectedCount: 112,
    summary: 'Outbound payment gateway latency spiked from 380ms to 12,900ms at 08:04 UTC following connection-pool exhaustion.',
    evidence: '51% of all today’s failures carry ERR_GATEWAY_TIMEOUT on Stripe US-East endpoints.',
  },
  {
    id: 'rc-2',
    title: 'PSD2 / 3DS2 Challenge Timeout on EU Issuer Bank',
    severity: 'high',
    confidence: 86,
    affectedCount: 54,
    summary: 'Adyen EU 3DS2 challenge iframe redirect failing on mobile Safari 17+ sessions.',
    evidence: '24% failure concentration in Europe region with 3DS timeout signature.',
  },
  {
    id: 'rc-3',
    title: 'Over-aggressive Velocity Threshold on APAC UPI Rule #14',
    severity: 'medium',
    confidence: 78,
    affectedCount: 31,
    summary: 'Recent fraud rule update flagged legitimate B2B burst renewals.',
    evidence: 'False-positive risk blocks increased 3.2x since rule deployment at 06:30 UTC.',
  },
];

export interface RelatedEventItem {
  id: string;
  time: string;
  source: string;
  type: 'deploy' | 'incident' | 'config' | 'alert';
  message: string;
}

export const RELATED_TRANSACTION_EVENTS: RelatedEventItem[] = [
  {
    id: 'ev-1',
    time: '09:15 UTC',
    source: 'Gateway Monitor',
    type: 'alert',
    message: 'P99 latency breached 10s threshold on primary Stripe US-East cluster.',
  },
  {
    id: 'ev-2',
    time: '08:02 UTC',
    source: 'Payment Router v4.18',
    type: 'deploy',
    message: 'Deployment rolled out retry-backoff update; failover route disabled by flag.',
  },
  {
    id: 'ev-3',
    time: '07:45 UTC',
    source: 'Adyen Webhook',
    type: 'incident',
    message: 'EU Issuing Bank #402 reported degraded 3DS ACS response times.',
  },
  {
    id: 'ev-4',
    time: '06:30 UTC',
    source: 'Risk Engine',
    type: 'config',
    message: 'Velocity threshold tightened from 12/hr to 4/hr for APAC UPI transactions.',
  },
];

export interface ResolutionRecommendation {
  id: string;
  title: string;
  impact: string;
  estimatedRecovery: string;
  effort: '1-Click' | '2 mins' | 'Review';
  applied?: boolean;
}

export const RESOLUTION_RECOMMENDATIONS: ResolutionRecommendation[] = [
  {
    id: 'res-1',
    title: 'Enable Automatic Failover to Secondary US-West Gateway',
    impact: 'Routes Stripe US-East timeouts to healthy backup processor.',
    estimatedRecovery: '$27,700 / 112 tx',
    effort: '1-Click',
  },
  {
    id: 'res-2',
    title: 'Queue & Replay Safe Retryable Gateway Timeouts',
    impact: 'Replays idempotent payment intents with exponential backoff.',
    estimatedRecovery: '94% expected recovery',
    effort: '1-Click',
  },
  {
    id: 'res-3',
    title: 'Relax APAC Risk Rule #14 Velocity Cap for Verified Accounts',
    impact: 'Stops false-positive blocks on recurring enterprise UPI renewals.',
    estimatedRecovery: '31 blocked tx/day',
    effort: '2 mins',
  },
];
