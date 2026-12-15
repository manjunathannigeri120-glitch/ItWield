import { useState } from 'react';
import { Button } from './ui/button';
import { getConsent, initAnalytics, setConsent, type ConsentChoice } from '@/lib/analytics';

export function CookieBanner() {
  // Shown only until the visitor makes a choice; the choice is remembered.
  const [isVisible, setIsVisible] = useState(() => !getConsent());

  const choose = (choice: ConsentChoice) => {
    setConsent(choice);
    setIsVisible(false);
    if (choice === 'all') initAnalytics();
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 p-4 bg-slate-900 border-t border-slate-800 z-50 animate-in slide-in-from-bottom-5 duration-500">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-sm text-slate-300">
          <p>
            We use essential cookies to make our platform work and analytics cookies to help us improve it.
            You can accept analytics cookies or keep essential cookies only.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <Button
            variant="outline"
            className="text-slate-900 bg-transparent border-slate-600 text-slate-200 hover:bg-slate-800 hover:text-white"
            onClick={() => choose('necessary')}
          >
            Necessary only
          </Button>
          <Button variant="outline" className="text-slate-900 bg-white hover:bg-slate-100" onClick={() => choose('all')}>
            Accept All
          </Button>
        </div>
      </div>
    </div>
  );
}
