/**
 * Single source of truth for ItWield pricing.
 *
 * Both the home page section (components/landing/LandingPricing.tsx) and the
 * /pricing page (pages/Pricing.tsx) render from this module, so the two can
 * never show different prices again.
 *
 * Ground truth (live home page): Free $0 forever, Solo Builder $49/mo,
 * Professional $199/mo, Business $299/mo, Enterprise custom.
 */

export type PlanId = 'free' | 'solo' | 'professional' | 'business' | 'enterprise';

/** Visual weight of a plan card. Only one plan may be `featured` (the "Popular" badge). */
export type PlanAccent = 'default' | 'featured' | 'enterprise';

/** Card CTA styling. */
export type PlanCtaStyle = 'soft' | 'primary' | 'outline';

export interface Plan {
  id: PlanId;
  /** Card headline (rendered uppercase by the card). */
  name: string;
  /** Column header used in the comparison table. */
  tableName: string;
  /** Price as displayed, e.g. "$49" or "Custom". */
  price: string;
  /** Text after the price, e.g. "/ month". Empty for custom pricing. */
  period: string;
  tagline: string;
  cta: {
    label: string;
    /** In-page anchor or absolute/mailto URL. Signed-in CTAs are resolved by the card. */
    href?: string;
    style: PlanCtaStyle;
  };
  features: string[];
  accent: PlanAccent;
}

export const PLANS: Plan[] = [
  {
    id: 'free',
    name: 'Free',
    tableName: 'Free',
    price: '$0',
    period: '/ forever',
    tagline: 'Learning, testing, and your first AI company.',
    cta: { label: 'Start Free', style: 'soft' },
    accent: 'default',
    features: [
      '1 workspace',
      'Up to 5 AI workers',
      '200 credits (one-time)',
      '1 seat',
      'Core AI company capabilities',
      'Multi-agent / multi-worker operation where supported',
      'Basic execution capabilities',
    ],
  },
  {
    id: 'solo',
    name: 'Solo Builder',
    tableName: 'Solo Builder',
    price: '$49',
    period: '/ month',
    tagline: 'Builders shipping real workloads.',
    cta: { label: 'Start with Solo', style: 'primary' },
    accent: 'featured',
    features: [
      'Unlimited workspaces',
      'Up to 25 AI workers',
      '5,000 credits / month',
      'Additional credits at $10 / 1,000',
      '1 seat',
      'Production operation',
      'Multi-agent / multi-worker workflows',
      'API access',
      'Evaluation / preview capabilities',
    ],
  },
  {
    id: 'professional',
    name: 'Professional',
    tableName: 'Professional',
    price: '$199',
    period: '/ month',
    tagline: 'For growing teams with high-volume automation needs.',
    cta: { label: 'Start with Professional', style: 'primary' },
    accent: 'default',
    features: [
      'Unlimited workspaces',
      'Up to 25 AI workers',
      '10,000 credits / month',
      'Additional credits at $10 / 1,000',
      '2 seats',
      'Additional seats at $10/mo',
      'Production operation',
      'Multi-worker workflows',
      'API access',
      'Advanced company capabilities',
    ],
  },
  {
    id: 'business',
    name: 'Business',
    tableName: 'Business',
    price: '$299',
    period: '/ month',
    tagline: 'For larger operating workloads.',
    cta: { label: 'Start with Business', style: 'outline' },
    accent: 'default',
    features: [
      'Unlimited workspaces',
      'Unlimited AI workers',
      '20,000 credits / month',
      'Additional credits at $10 / 1,000',
      '2 seats',
      'Additional seats at $10/mo',
      'Production operation',
      'Multi-worker workflows',
      'API access',
      'Priority support & SLA',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    tableName: 'Enterprise',
    price: 'Custom',
    period: '',
    tagline: 'Scoped to your company.',
    cta: { label: 'Talk to Sales', href: '#enterprise', style: 'primary' },
    accent: 'enterprise',
    features: [
      'Unlimited workspaces',
      'Unlimited AI workers',
      'Unlimited seats',
      'Custom usage volume',
      'Custom pricing',
      'Advanced security controls',
      'Enterprise support',
      'Custom operating requirements',
      'Deployment support',
      'Enterprise SLA where applicable',
    ],
  },
];

/** Column headers of the "Every plan, side by side" table, in plan order. */
export const COMPARISON_COLUMNS: string[] = PLANS.map((plan) => plan.tableName);

export interface ComparisonRow {
  label: string;
  /** One value per plan, in the same order as PLANS. */
  values: string[];
}

/** Rows of the "Every plan, side by side" table. Values align with PLANS. */
export const COMPARISON_ROWS: ComparisonRow[] = [
  { label: 'Workspaces', values: ['1', 'Unlimited', 'Unlimited', 'Unlimited', 'Unlimited'] },
  { label: 'AI workers', values: ['Up to 5', 'Up to 25', 'Up to 25', 'Unlimited', 'Unlimited'] },
  { label: 'Credits', values: ['200 (one-time)', '5,000 / mo', '10,000 / mo', '20,000 / mo', 'Custom'] },
  { label: 'Additional credits', values: ['—', '$10 / 1,000', '$10 / 1,000', '$10 / 1,000', 'Custom'] },
  { label: 'Seats', values: ['1', '1', '2', '2', 'Unlimited'] },
  { label: 'Production operation', values: ['—', '✓', '✓', '✓', '✓'] },
  { label: 'Multi-worker workflows', values: ['Basic', '✓', '✓', '✓', '✓'] },
  { label: 'API access', values: ['—', '✓', '✓', '✓', '✓'] },
  { label: 'Company Brain', values: ['Basic', '✓', 'Advanced', 'Advanced', 'Custom isolated'] },
  { label: 'Founder Control Center', values: ['✓', '✓', '✓', '✓', '✓'] },
  { label: 'Outcome verification', values: ['✓', '✓', '✓', '✓', '✓'] },
  { label: 'Controlled autonomy', values: ['✓', '✓', '✓', '✓', '✓'] },
  { label: 'Priority support', values: ['—', '—', '—', '✓', 'Enterprise'] },
  { label: 'SLA', values: ['—', '—', '—', '✓', 'Enterprise'] },
];

export interface CostExample {
  label: string;
  detail: string;
  total: string;
  accent: 'muted' | 'brand' | 'info' | 'success';
}

/** "See what your plan looks like in practice" examples. Totals mirror PLANS. */
export const COST_EXAMPLES: CostExample[] = [
  { label: 'Starter company', detail: 'Free plan • Small AI workforce', total: '$0 / month', accent: 'muted' },
  { label: 'Growing company', detail: 'Solo Builder • 25 AI workers', total: '$49 / month', accent: 'brand' },
  { label: 'Operating team', detail: 'Professional • 25 AI workers', total: '$199 / month', accent: 'info' },
  { label: 'Larger operation', detail: 'Business • Unlimited AI workers', total: '$299 / month', accent: 'success' },
];

/** Enterprise trust chips, shared by the home section and /pricing. */
export const ENTERPRISE_TAGS: string[] = [
  'Tenant isolation',
  'Authorization',
  'Risk controls',
  'Auditability',
  'Company Brain isolation',
  'Controlled execution',
  'Approvals',
  'Verification',
  'Emergency controls',
];
