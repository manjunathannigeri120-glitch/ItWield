export interface PlanEntitlements {
  max_workers: number;
  max_missions: number; // -1 for unlimited
  max_connections: number; // -1 for unlimited
  features: string[];
}

export interface PlanDefinition {
  id: string;
  name: string;
  description: string;
  price: number;
  billing_interval: 'month' | 'year';
  currency: string;
  entitlements: PlanEntitlements;
}

export class PlanCatalog {
  // Prices and limits here mirror the public pricing page. Keep the two in sync:
  // Solo Builder $49 / Professional $199 / Business $299, Enterprise custom.
  private static plans: Record<string, PlanDefinition> = {
    'SOLO_BUILDER': {
      id: 'SOLO_BUILDER',
      name: 'Solo Builder',
      description: 'Perfect for founders ready to automate.',
      price: 49,
      billing_interval: 'month',
      currency: 'USD',
      entitlements: {
        max_workers: 25,
        max_missions: -1,
        max_connections: -1,
        features: ['advanced_workforce', 'advanced_missions', 'command_center']
      }
    },
    'PROFESSIONAL': {
      id: 'PROFESSIONAL',
      name: 'Professional',
      description: 'For growing teams with high-volume automation needs.',
      price: 199,
      billing_interval: 'month',
      currency: 'USD',
      entitlements: {
        max_workers: 25,
        max_missions: -1,
        max_connections: -1,
        features: ['advanced_workforce', 'advanced_missions', 'command_center', 'advanced_company_capabilities']
      }
    },
    'BUSINESS': {
      id: 'BUSINESS',
      name: 'Business',
      description: 'For larger operating workloads.',
      price: 299,
      billing_interval: 'month',
      currency: 'USD',
      entitlements: {
        max_workers: -1,
        max_missions: -1,
        max_connections: -1,
        features: ['advanced_workforce', 'advanced_missions', 'command_center', 'advanced_company_capabilities', 'priority_support']
      }
    },
    'ENTERPRISE': {
      id: 'ENTERPRISE',
      name: 'Enterprise',
      description: 'Custom AI workforce for large organizations.',
      price: 999,
      billing_interval: 'month',
      currency: 'USD',
      entitlements: {
        max_workers: -1,
        max_missions: -1,
        max_connections: -1,
        features: ['advanced_workforce', 'advanced_missions', 'command_center', 'advanced_company_capabilities', 'priority_support', 'sso', 'custom_models']
      }
    }
  };

  // The checkout uses short ids ('solo', 'professional', 'business'); rows written
  // by earlier flows use uppercase ids. Normalise both before lookup.
  private static readonly aliases: Record<string, string> = {
    'SOLO': 'SOLO_BUILDER',
    'SOLO_BUILDER': 'SOLO_BUILDER',
    'PRO': 'PROFESSIONAL',
    'PROFESSIONAL': 'PROFESSIONAL',
    'BUSINESS': 'BUSINESS',
    'ENTERPRISE': 'ENTERPRISE'
  };

  static getPlan(planId: string): PlanDefinition {
    const key = this.aliases[(planId || '').toString().trim().toUpperCase()];
    return (key && this.plans[key]) || this.plans['SOLO_BUILDER'];
  }

  static getAllPlans(): PlanDefinition[] {
    return Object.values(this.plans);
  }
}
