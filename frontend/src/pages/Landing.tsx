import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { LandingNav } from '@/components/landing/LandingNav';
import { LandingHero } from '@/components/landing/LandingHero';
import { LandingCore } from '@/components/landing/LandingCore';
import { LandingFeatures } from '@/components/landing/LandingFeatures';
import { LandingTrust } from '@/components/landing/LandingTrust';
import { LandingPricing } from '@/components/landing/LandingPricing';
import { usePageMeta } from '@/hooks/usePageMeta';
import { LandingFAQ } from '@/components/landing/LandingFAQ';

export function Landing() {
  const location = useLocation();

  usePageMeta({
    path: '/',
    title: 'ItWield — Run your business with an autonomous AI workforce',
    description: 'Give ItWield an outcome. It plans the work, coordinates your AI executives and workers, executes authorized actions, verifies the result and keeps operating. Start free.',
  });
  
  useEffect(() => {
    if (location.hash) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const element = document.getElementById(location.hash.substring(1));
          if (element) {
            element.scrollIntoView({
              behavior: 'smooth',
              block: 'start',
            });
          }
        }, 100);
      });
    }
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