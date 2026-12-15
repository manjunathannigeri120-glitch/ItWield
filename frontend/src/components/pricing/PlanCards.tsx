import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { PLANS, type Plan } from '@/data/plans';

const cardAccentClass: Record<Plan['accent'], string> = {
  default:
    'bg-white shadow-sm border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-[32px] p-6 flex flex-col hover:border-slate-500 transition-colors',
  featured:
    'bg-white shadow-sm border-2 border-indigo-500/50 rounded-[32px] p-6 flex flex-col relative shadow-xl shadow-indigo-900/20 hover:border-indigo-400 transition-colors lg:-mt-4 lg:mb-4',
  enterprise:
    'bg-white border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-[32px] p-6 flex flex-col hover:border-slate-300 transition-colors',
};

const ctaClass: Record<Plan['cta']['style'], string> = {
  soft: 'w-full py-2.5 bg-white shadow-sm border border-slate-100 hover:bg-emerald-100 text-emerald-700 text-sm font-bold text-center rounded-xl mb-6 transition-colors',
  primary:
    'w-full py-2.5 bg-[#0057FF] shadow-sm border border-[#0057FF] hover:bg-[#004DE6] text-white text-sm font-bold text-center rounded-xl mb-6 transition-colors',
  outline:
    'w-full py-2.5 bg-white shadow-sm border border-[#0057FF] hover:bg-[#0057FF] hover:text-white text-[#0057FF] text-sm font-bold text-center rounded-xl mb-6 transition-colors',
};

function PlanCard({ plan, ctaDest }: { plan: Plan; ctaDest: string }) {
  const checkClass = plan.accent === 'enterprise' ? 'text-[#4B5563]' : 'text-[#0057FF]';
  const priceClass = plan.id === 'enterprise' ? 'text-3xl' : 'text-4xl';

  return (
    <div className={cardAccentClass[plan.accent]}>
      {plan.accent === 'featured' && (
        <div className="absolute top-0 right-6 -translate-y-1/2 bg-emerald-100 text-emerald-700 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-widest">
          Popular
        </div>
      )}

      <h3 className="text-lg font-bold text-[#111827] mb-2">{plan.name.toUpperCase()}</h3>

      <div className="flex items-baseline gap-1 mb-2">
        <span className={`${priceClass} font-extrabold text-[#111827]`}>{plan.price}</span>
        {plan.period && <span className="text-sm text-[#4B5563]">{plan.period}</span>}
      </div>

      <p className="text-xs text-[#4B5563] mb-6 min-h-[40px]">{plan.tagline}</p>

      {plan.cta.href ? (
        <a href={plan.cta.href} className={ctaClass[plan.cta.style]}>
          {plan.cta.label}
        </a>
      ) : (
        <Link to={ctaDest} className={ctaClass[plan.cta.style]}>
          {plan.cta.label}
        </Link>
      )}

      <ul className="space-y-3 text-sm text-[#374151] mt-auto">
        {plan.features.map((feature) => (
          <li key={feature} className="flex gap-2">
            <Check className={`w-4 h-4 shrink-0 ${checkClass}`} />
            {feature}
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * The five plan cards. Rendered by the home pricing section and by /pricing
 * from the same data, so the two pages can never show different prices.
 */
export function PlanCards() {
  const { user } = useAuth();
  const ctaDest = user ? '/dashboard' : '/login';

  return (
    <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-5 gap-6">
      {PLANS.map((plan) => (
        <PlanCard key={plan.id} plan={plan} ctaDest={ctaDest} />
      ))}
    </div>
  );
}
