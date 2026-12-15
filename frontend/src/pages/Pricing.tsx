import { LandingNav } from '@/components/landing/LandingNav';
import { LandingPricing } from '@/components/landing/LandingPricing';

/**
 * /pricing renders the same pricing section as the landing page, so the two
 * can never drift apart again (the old page here sold "Solo Builder" at $299).
 */
export function Pricing() {
  return (
    <div className="min-h-screen bg-white text-[#4B5563] font-sans antialiased selection:bg-[#3B3690]/30">
      <LandingNav />
      <main className="pt-16">
        <LandingPricing />
      </main>
    </div>
  );
}
