import { PLANS } from '@/data/plans';
import { FAQS } from '@/data/faqs';

/**
 * schema.org structured data for the public pages.
 *
 * Prices and FAQ copy come from the same modules the pages render, so the
 * markup can never disagree with what a visitor sees.
 */

export const SITE_URL = 'https://www.itwield.com';

const ORG_NAME = 'ItWield';
const LOGO_URL = `${SITE_URL}/og-image.png`;

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: ORG_NAME,
    url: `${SITE_URL}/`,
    logo: LOGO_URL,
    description:
      'ItWield runs an AI company of executives — CEO, COO, CMO, CTO and CFO — that takes a business outcome and operates until the result is verified.',
    sameAs: [] as string[],
  };
}

/** SoftwareApplication with one Offer per plan (Enterprise is custom priced). */
export function softwareApplicationSchema() {
  const offers = PLANS.map((plan) => {
    if (plan.id === 'enterprise') {
      return {
        '@type': 'Offer',
        name: plan.name,
        description: 'Custom pricing scoped to your company.',
        url: `${SITE_URL}/pricing`,
        availability: 'https://schema.org/InStock',
        priceCurrency: 'USD',
        priceSpecification: {
          '@type': 'PriceSpecification',
          priceCurrency: 'USD',
          valueAddedTaxIncluded: false,
        },
      };
    }

    return {
      '@type': 'Offer',
      name: plan.name,
      description: plan.tagline,
      url: `${SITE_URL}/pricing`,
      availability: 'https://schema.org/InStock',
      price: plan.price.replace(/[^0-9.]/g, ''),
      priceCurrency: 'USD',
    };
  });

  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: ORG_NAME,
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'AI business operating platform',
    operatingSystem: 'Web',
    url: `${SITE_URL}/`,
    description:
      'Give ItWield a business outcome and its AI executives plan, delegate to AI workers, execute authorized actions and verify the result.',
    offers,
  };
}

export function faqSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}

/** Everything the landing page should publish. */
export function landingStructuredData() {
  return [organizationSchema(), softwareApplicationSchema(), faqSchema()];
}

/** Pricing page: no FAQ there, so no FAQPage markup. */
export function pricingStructuredData() {
  return [organizationSchema(), softwareApplicationSchema()];
}
