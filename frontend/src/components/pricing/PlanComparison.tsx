import { Check, Minus } from 'lucide-react';
import { COMPARISON_COLUMNS, COMPARISON_ROWS } from '@/data/plans';

/**
 * "Every plan, side by side." — shared by the home pricing section and /pricing.
 */
export function PlanComparison() {
  return (
    <section className="px-6 pb-24 border-b border-slate-100">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-[#111827] mb-8">Every plan, side by side.</h2>
        <div className="overflow-x-auto pb-4">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr>
                <th className="p-4 border-b border-slate-100 text-sm font-bold text-[#4B5563] w-1/4">Features</th>
                {COMPARISON_COLUMNS.map((column) => (
                  <th key={column} className="p-4 border-b border-slate-100 text-sm font-bold text-[#111827]">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="text-sm text-[#374151]">
              {COMPARISON_ROWS.map((row) => (
                <tr
                  key={row.label}
                  className="hover:bg-white/80 backdrop-blur shadow-sm border border-slate-100 transition-colors"
                >
                  <td className="p-4 border-b border-slate-100 font-medium">{row.label}</td>
                  {row.values.map((value, index) => (
                    <td key={`${row.label}-${index}`} className="p-4 border-b border-slate-100 text-[#4B5563]">
                      {value === '✓' ? (
                        <Check className="w-4 h-4 text-[#0057FF]" />
                      ) : value === '—' ? (
                        <Minus className="w-4 h-4 text-[#4B5563]" />
                      ) : (
                        value
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
