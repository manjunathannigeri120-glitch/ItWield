import { LandingNav } from '@/components/landing/LandingNav';
import { LandingPricing } from '@/components/landing/LandingPricing';
import { usePageMeta } from '@/hooks/usePageMeta';
import { LandingFooter } from '@/components/landing/LandingFooter';

/**
 * /pricing renders the same pricing section as the landing page, so the two
 * can never drift apart again (the old page here sold "Solo Builder" at $299).
 */
export function Pricing() {
  usePageMeta({
    path: '/pricing',
    title: 'Pricing — ItWield plans, credits and limits',
    description: 'Every ItWield plan side by side: Free, Solo Builder $49, Professional $199, Business $299 and Enterprise. Credits, AI workers, seats and limits compared.',
  });

  return (
    <div className="min-h-screen bg-white text-[#4B5563] font-sans antialiased selection:bg-[#3B3690]/30">
      <LandingNav />
      <main className="pt-16">
        <h1 className="sr-only">Pricing — every ItWield plan side by side</h1>
        <LandingPricing />
      </main>
      <LandingFooter />
    </div>
  );
}
