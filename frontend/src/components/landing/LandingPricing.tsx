import { Link } from 'react-router-dom';
import { PlanCards } from '@/components/pricing/PlanCards';
import { PlanComparison } from '@/components/pricing/PlanComparison';
import { CostExamples, EnterpriseTrust } from '@/components/pricing/PricingExtras';

/**
 * Home page pricing section. Plan data lives in @/data/plans so this section
 * and the /pricing page always show the same prices.
 */
export function LandingPricing() {
  return (
    <div className="bg-[#F4F7FF]">
      {/* PRICING HEADER */}
      <section id="pricing" className="scroll-mt-24 pt-24 px-6">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-[40px] md:text-[56px] font-extrabold tracking-tight text-[#111827] mb-8">
            Choose how you want to build your AI company.
          </h2>
          <p className="text-xl text-[#4B5563]">
            Start free. Scale your AI workforce as your operating needs grow.
          </p>
          <p className="mt-4">
            <Link to="/pricing" className="text-sm font-bold text-[#0057FF] hover:underline">
              Compare every plan in detail →
            </Link>
          </p>
        </div>
      </section>

      {/* PRICING CARDS */}
      <section className="px-6 pb-24">
        <PlanCards />
      </section>

      <PlanComparison />
      <CostExamples />
      <EnterpriseTrust />
    </div>
  );
}
