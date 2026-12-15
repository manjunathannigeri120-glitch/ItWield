import { Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { COST_EXAMPLES, ENTERPRISE_TAGS, type CostExample } from '@/data/plans';

const accentClass: Record<CostExample['accent'], string> = {
  muted: 'text-[#4B5563]',
  brand: 'text-[#0057FF]',
  info: 'text-blue-400',
  success: 'text-emerald-700',
};

/** "See what your plan looks like in practice" + the credits explainer. */
export function CostExamples() {
  return (
    <section className="py-24 px-6 border-b border-slate-100 bg-[#F4F7FF]">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-16">
        <div className="md:w-1/2">
          <h2 className="text-3xl font-bold text-[#111827] mb-6 tracking-tight">
            See what your plan looks like in practice.
          </h2>
          <div className="space-y-4">
            {COST_EXAMPLES.map((example) => (
              <div
                key={example.label}
                className="bg-white shadow-sm border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-4 rounded-xl flex justify-between items-center"
              >
                <div>
                  <div
                    className={`text-xs font-bold uppercase tracking-widest mb-1 ${accentClass[example.accent]}`}
                  >
                    {example.label.toUpperCase()}
                  </div>
                  <div className="text-sm text-[#374151]">{example.detail}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-[#4B5563] mb-1">Total:</div>
                  <div className="text-lg font-bold text-[#111827]">{example.total}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="md:w-1/2">
          <h2 className="text-3xl font-bold text-[#111827] mb-6 tracking-tight">One simple usage system.</h2>
          <div className="prose prose-invert prose-slate">
            <p className="text-[#4B5563]">ItWield uses a simple credit system for execution limits.</p>
            <p className="text-[#4B5563]">
              Usage limits and capacity may apply according to your plan. You don't need to worry about complex
              per-token accounting or hidden AI model fees. Your plan's credits map directly to the operating
              capabilities and capacity of your AI company.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Enterprise trust band (#enterprise — the target of the "Talk to Sales" CTA). */
export function EnterpriseTrust() {
  const { user } = useAuth();
  const ctaDest = user ? '/dashboard' : '/login';

  return (
    <section id="enterprise" className="scroll-mt-24 py-24 px-6 border-b border-slate-100">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-[#111827] mb-8 tracking-tight">
          AI operation your company can control.
        </h2>
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {ENTERPRISE_TAGS.map((tag) => (
            <span
              key={tag}
              className="bg-white shadow-sm border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] text-[#374151] text-sm px-4 py-2 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
        <Link
          to={ctaDest}
          className="inline-flex items-center justify-center font-bold h-12 bg-white text-[#111827] px-8 rounded-full hover:bg-slate-200 transition-colors"
        >
          Start Free
        </Link>
      </div>
    </section>
  );
}
