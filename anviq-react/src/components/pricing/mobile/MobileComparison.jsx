import { forwardRef, useState } from 'react';
import { COMPARISON_COLUMNS, COMPARISON_ROWS, HOSPITAL_COLUMN } from '../../../data/pricing';
import { cn } from '../../../lib/cn';

/** Feature comparison on phones: pick a plan, see every feature's value for it (no sideways table scroll) */
const MobileComparison = forwardRef(function MobileComparison(_, ref) {
  const [plan, setPlan] = useState(HOSPITAL_COLUMN);

  return (
    <div ref={ref} className="scroll-mt-24 pt-12">
      <span className="text-[12px] font-bold uppercase tracking-[1px] text-primary">Compare plans</span>
      <h2 className="mt-2 text-[1.75rem] font-extrabold leading-[1.2] text-onyx">Full feature comparison</h2>

      <div className="-mx-[18px] mt-5 flex gap-2 overflow-x-auto px-[18px] pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" role="tablist">
        {COMPARISON_COLUMNS.map((c, i) => (
          <button
            key={c}
            type="button"
            role="tab"
            aria-selected={plan === i}
            onClick={() => setPlan(i)}
            className={cn(
              'shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-4 py-2 text-[.85rem] font-bold transition-colors duration-200',
              plan === i ? 'border-onyx bg-onyx text-white' : 'border-line-strong bg-white text-ink',
            )}
          >
            {c}
            {i === HOSPITAL_COLUMN && <span className="ml-1.5 text-[.65rem] text-primary-on-dark">★</span>}
          </button>
        ))}
      </div>

      <ul key={plan} className="mt-4 animate-rad-in overflow-hidden rounded-lg border border-[#ECECEC] bg-white" role="tabpanel">
        {COMPARISON_ROWS.map(([feature, ...values]) => (
          <li key={feature} className="flex items-center justify-between gap-4 border-t border-[#ECECEC] px-4 py-3.5 first:border-t-0 even:bg-surface/60">
            <span className="text-[.9rem] font-semibold text-onyx">{feature}</span>
            <span className="text-right text-[.9rem] font-extrabold text-ink">{values[plan]}</span>
          </li>
        ))}
      </ul>
    </div>
  );
});

export default MobileComparison;
