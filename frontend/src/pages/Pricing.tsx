import { Link } from 'react-router-dom';
import { usePageMeta } from '@/hooks/usePageMeta';
import { useJsonLd } from '@/hooks/useJsonLd';
import { pricingStructuredData } from '@/lib/structuredData';
import { LandingNav } from '@/components/landing/LandingNav';
import { LandingFooter } from '@/components/landing/LandingFooter';
import { PlanCards } from '@/components/pricing/PlanCards';
import { PlanComparison } from '@/components/pricing/PlanComparison';
import { CostExamples, EnterpriseTrust } from '@/components/pricing/PricingExtras';

/**
 * Full pricing page. Every plan, price, comparison row and cost example comes
 * from @/data/plans — the same module the landing page section renders — so the
 * two pages can never disagree again.
 */
export function Pricing() {
  usePageMeta({
    path: '/pricing',
    title: 'Pricing — ItWield plans, credits and limits',
    description:
      'Every ItWield plan side by side: Free, Solo Builder $49, Professional $199, Business $299 and Enterprise. Credits, AI workers, seats and limits compared.',
  });
  useJsonLd(pricingStructuredData());

  return (
    <div className="min-h-screen bg-[#F4F7FF] text-[#4B5563] font-sans antialiased selection:bg-[#3B3690]/30">
      <LandingNav />

      <main className="pt-32 pb-8">
        <section id="pricing" className="scroll-mt-24 px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h1 className="text-[40px] md:text-[56px] font-extrabold tracking-tight text-[#111827] mb-6">
              Pricing that scales with your AI company.
            </h1>
            <p className="text-xl text-[#4B5563]">
              Free forever to start. Paid plans add AI workers, credits and seats as your operating needs grow.
            </p>
            <p className="mt-6 text-sm text-[#4B5563]">
              Every plan includes your AI executive team (CEO, COO, CMO, CTO, CFO), the Business Outcome Engine and
              outcome verification.
            </p>
          </div>
        </section>

        <section className="px-6 pb-24">
          <PlanCards />
        </section>

        <PlanComparison />
        <CostExamples />
        <EnterpriseTrust />

        <section className="py-24 px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-6xl font-extrabold text-[#111827] mb-6 tracking-tight">
              Give your company a direction.
            </h2>
            <p className="text-xl md:text-2xl text-[#4B5563] mb-10">
              Let your AI company handle the operating work.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to="/login"
                className="inline-flex items-center justify-center font-bold h-14 bg-[#0057FF] text-white px-10 text-lg rounded-full shadow-[0_8px_24px_rgba(0,87,255,0.3)] hover:bg-[#004DE6] hover:-translate-y-1 transition-all duration-300 w-full sm:w-auto"
              >
                Start Building Your AI Company
              </Link>
              <Link
                to="/#how-it-works"
                className="inline-flex items-center justify-center font-semibold h-14 border border-slate-100 text-[#111827] px-8 text-lg rounded-full bg-white shadow-sm hover:bg-slate-50 transition-all w-full sm:w-auto"
              >
                See How It Works
              </Link>
            </div>
          </div>
        </section>
      </main>

      <LandingFooter />
    </div>
  );
}
