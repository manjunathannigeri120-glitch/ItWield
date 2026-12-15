import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { LandingNav } from '@/components/landing/LandingNav';
import { LandingHero } from '@/components/landing/LandingHero';
import { LandingCore } from '@/components/landing/LandingCore';
import { LandingFeatures } from '@/components/landing/LandingFeatures';
import { LandingTrust } from '@/components/landing/LandingTrust';
import { LandingPricing } from '@/components/landing/LandingPricing';
import { usePageMeta } from '@/hooks/usePageMeta';
import { useJsonLd } from '@/hooks/useJsonLd';
import { landingStructuredData } from '@/lib/structuredData';
import { LandingFAQ } from '@/components/landing/LandingFAQ';

export function Landing() {
  const location = useLocation();

  useJsonLd(landingStructuredData());

  usePageMeta({
    path: '/',
    title: 'ItWield — Run your business with an autonomous AI workforce',
    description: 'Give ItWield an outcome. It plans the work, coordinates your AI executives and workers, executes authorized actions, verifies the result and keeps operating. Start free.',
  });
  
  // Section links from other pages arrive as "/#section". The landing page is
  // still laying out at that moment, so the target can move underneath the
  // smooth scroll — check where it ended up and snap if it fell short.
  useEffect(() => {
    const id = location.hash.substring(1);
    if (!id) return;

    const scrollToSection = (behavior: ScrollBehavior) => {
      const element = document.getElementById(id);
      if (element) element.scrollIntoView({ behavior, block: 'start' });
    };

    const timers = [
      window.setTimeout(() => scrollToSection('smooth'), 100),
      window.setTimeout(() => {
        const element = document.getElementById(id);
        if (!element) return;
        if (Math.abs(element.getBoundingClientRect().top) > 140) scrollToSection('auto');
      }, 1200),
    ];

    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [location.hash]);

  return (
    <div className="min-h-screen bg-white text-[#4B5563] font-sans antialiased selection:bg-[#3B3690]/30">
      <LandingNav />
      <main>
        <LandingHero />
        <LandingCore />
        <LandingFeatures />
        <LandingTrust />
        <LandingPricing />
        <LandingFAQ />
      </main>
    </div>
  );
}