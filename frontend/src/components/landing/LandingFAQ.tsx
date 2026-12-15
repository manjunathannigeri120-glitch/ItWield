import { LogoIcon } from '@/components/ui/LogoIcon';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { ChevronDown, Terminal } from 'lucide-react';
import { LandingFooter } from '@/components/landing/LandingFooter';
import { FAQS } from '@/data/faqs';

export function LandingFAQ() {
  const { user } = useAuth();
  const ctaDest = user ? "/dashboard" : "/login";
  


  return (
    <div className="bg-[#F4F7FF]">
      
      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 py-24 px-6 border-b border-slate-100">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-[#111827] mb-12 text-center tracking-tight">Frequently asked questions.</h2>
          
          <div className="space-y-4">
            {FAQS.map((faq, i) => (
              <FAQItem key={i} question={faq.q} answer={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-32 px-6 bg-[#F4F7FF] text-center border-b border-slate-100 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-[#0057FF]/10 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-3xl mx-auto relative z-10">
          <h2 className="text-4xl md:text-6xl font-extrabold text-[#111827] mb-6 tracking-tight">Give your company a direction.</h2>
          <p className="text-xl md:text-2xl text-[#4B5563] mb-10">Let your AI company handle the operating work.</p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-10">
            <Link to={ctaDest} className="inline-flex items-center justify-center font-bold h-14 bg-[#0057FF] text-white hover:bg-[#004DE6] hover:-translate-y-1 transition-all duration-300 shadow-[0_8px_24px_rgba(0,87,255,0.3)] hover:bg-[#0057FF] px-10 text-lg rounded-full shadow-xl shadow-indigo-900/20 transition-all w-full sm:w-auto">
              Start Building Your AI Company
            </Link>
            <a href="#how-it-works" className="inline-flex items-center justify-center font-semibold h-14 border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] text-[#111827] px-8 text-lg rounded-full bg-white shadow-sm border border-slate-100 hover:bg-white shadow-sm border border-slate-100 transition-all w-full sm:w-auto">
              See How It Works
            </a>
          </div>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-6 text-sm font-bold tracking-widest text-[#4B5563] uppercase">
            <span>Start with a business objective.</span>
            <span className="hidden sm:inline">•</span>
            <span>Stay in control.</span>
            <span className="hidden sm:inline">•</span>
            <span>Scale when you're ready.</span>
          </div>
        </div>
      </section>

      <LandingFooter />

    </div>
  );
}

function FAQItem({ question, answer }: { question: string, answer: string }) {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-[32px] bg-white shadow-sm overflow-hidden transition-colors hover:border-slate-600">
      <button 
        className="w-full px-6 py-4 text-left flex justify-between items-center focus:outline-none"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <span className="font-bold text-[#111827] pr-4">{question}</span>
        <ChevronDown className={`w-5 h-5 text-[#4B5563] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && (
        <div className="px-6 pb-4">
          <p className="text-[#4B5563] leading-relaxed text-sm">
            {answer}
          </p>
        </div>
      )}
    </div>
  );
}
