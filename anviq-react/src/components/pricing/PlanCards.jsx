import { useRef, useState } from 'react';
import { PLANS } from '../../data/pricing';
import { cn } from '../../lib/cn';

const BUTTON = {
  default: 'border-white/[.28] bg-white/10 text-white hover:bg-white/20',
  primary: 'border-primary bg-primary text-white hover:bg-primary-hover',
  white: 'border-white bg-white text-onyx hover:brightness-[.92]',
};

/**
 * Dark full-width panel with the 4 Scribe plans.
 * Hovering a card highlights it; clicking a card selects it and scrolls to the comparison table.
 */
export default function PlanCards({ comparisonRef }) {
  const [selected, setSelected] = useState(2); // Hospital
  const [hovered, setHovered] = useState(null);
  const active = hovered ?? selected;
  const sectionRef = useRef(null);

  return (
    <div
      ref={sectionRef}
      className={cn(
        'relative isolate mx-[calc(50%-50vw)] mb-[90px] overflow-hidden rounded-b-lg bg-onyx px-[max(24px,calc(50vw-616px))] pb-[84px] pt-20',
        'max-1024:px-7 max-1024:pb-[60px] max-1024:pt-16 max-768:mb-[60px] max-768:px-4 max-768:pb-10 max-768:pt-12',
        // inner glass frame
        "before:absolute before:inset-x-[max(12px,calc(50vw-664px))] before:inset-y-7 before:-z-[1] before:rounded-lg before:border before:border-white/[.14] before:bg-[linear-gradient(135deg,rgba(255,255,255,.10)_0%,rgba(255,255,255,.03)_60%)] before:content-[''] max-768:before:inset-x-2 max-768:before:inset-y-2.5",
      )}
    >
      <div className="mb-11 text-center">
        <span className="inline-block rounded-btn border border-primary-on-dark/35 bg-primary-on-dark/[.14] px-3.5 py-1.5 text-[13px] font-bold uppercase tracking-[.12em] text-primary-on-dark">
          PRICING
        </span>
        <h2 className="mt-3.5 text-[48px] font-extrabold leading-[58px] text-white max-1200:text-[42px] max-1200:leading-[52px] max-992:text-[36px] max-992:leading-[46px] max-768:text-[30px] max-768:leading-[38px] max-480:text-[26px] max-480:leading-[34px]">
          Choose the perfect plan for your organization
        </h2>
        <p className="mx-auto mt-[18px] max-w-[720px] text-[18px] leading-[30px] text-white/[.72] max-992:text-[16px] max-992:leading-[28px] max-480:text-[15px]">
          Start with a free trial and scale as your healthcare organization grows.
        </p>
      </div>

      <div className="mb-[90px] grid grid-cols-4 items-stretch gap-[26px] max-1200:grid-cols-2 max-1200:gap-6 max-992:grid-cols-1 max-768:flex max-768:snap-x max-768:snap-mandatory max-768:flex-nowrap max-768:gap-5 max-768:overflow-x-auto max-768:overflow-y-hidden max-768:px-4 max-768:pb-4 max-768:[&::-webkit-scrollbar]:hidden">
        {PLANS.map((plan, i) => (
          <div
            key={plan.name}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
            onClick={() => {
              setSelected(i);
              comparisonRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            style={{ animationDelay: `${i * 0.15}s` }}
            className={cn(
              'relative flex flex-1 animate-fade-in flex-col overflow-hidden rounded-lg border px-6 pb-[26px] pt-7 text-white opacity-0',
              'transition-[border-color,box-shadow] duration-[350ms] max-768:m-0 max-768:w-[90%] max-768:min-w-[90%] max-768:max-w-[90%] max-768:flex-[0_0_90%] max-768:snap-start',
              plan.featured ? 'border-[1.5px] bg-white/[.07]' : 'bg-white/[.04]',
              active === i || plan.featured ? 'border-primary' : 'border-white/[.12]',
              hovered === i
                ? 'shadow-[inset_0_1px_0_rgba(255,255,255,.25),0_0_0_1px_color-mix(in_srgb,var(--color-on-dark-accent)_25%,transparent),0_18px_44px_color-mix(in_srgb,var(--color-on-dark-accent)_22%,transparent)]'
                : active === i
                  ? 'shadow-[inset_0_1px_0_rgba(255,255,255,.28),0_24px_56px_rgba(0,0,0,.26)]'
                  : 'shadow-[inset_0_1px_0_rgba(255,255,255,.22),0_16px_40px_rgba(0,0,0,.18)]',
            )}
          >
            {plan.featured && (
              <div className="absolute right-[18px] top-[18px] z-[2] rounded-btn bg-primary px-3 py-[7px] text-[11px] font-bold uppercase tracking-[.8px] text-white max-480:px-2.5 max-480:py-1.5 max-480:text-[10px]">
                MOST POPULAR
              </div>
            )}
            <div className="mb-4 flex h-[34px] items-center justify-center self-start rounded-btn bg-white px-3 py-[5px] text-[.72rem] font-extrabold tracking-[.02em] text-onyx">
              {plan.tag}
            </div>
            <h3 className="mb-1.5 text-[32px] font-extrabold text-white max-768:text-[28px] max-480:text-[24px]">{plan.name}</h3>
            <p className="mt-2.5 text-[15px] text-white/[.72]">{plan.seats}</p>
            <hr className="my-5 border-white/[.16]" />
            <ul className="flex-1">
              {plan.features.map((f) => (
                <li
                  key={f}
                  className="relative mb-3.5 flex items-center gap-2.5 pl-8 text-[.9rem] leading-[1.45] text-white/[.86] before:absolute before:left-0 before:top-0 before:grid before:h-5 before:w-5 before:place-items-center before:rounded-full before:bg-secondary before:text-[.7rem] before:font-black before:text-white before:content-['✓']"
                >
                  {f}
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={plan.buttonStyle === 'primary' ? () => window.open('https://dev.arogyalabs.ai/', '_blank') : undefined}
              className={cn(
                'mt-6 h-[52px] w-full cursor-pointer rounded-btn border px-[18px] py-[13px] text-[15px] font-extrabold leading-[normal] transition-[background,filter] duration-[250ms] max-768:h-12 max-768:text-sm',
                BUTTON[plan.buttonStyle || 'default'],
              )}
            >
              {plan.button}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
