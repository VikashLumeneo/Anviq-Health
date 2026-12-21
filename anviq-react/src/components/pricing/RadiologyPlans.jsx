import Section from '../ui/Section';
import { useUi } from '../../context/UiContext';
import { RADIOLOGY_PLANS } from '../../data/pricing';
import { cn } from '../../lib/cn';

function RadiologyPlan({ plan, index }) {
  const { openSignup } = useUi();
  const { light } = plan;

  return (
    <div
      style={{ animationDelay: `${index * 0.15}s` }}
      className={cn(
        'group relative flex flex-1 animate-fade-in flex-col overflow-hidden p-[34px] opacity-0 max-768:w-full max-768:min-w-full max-768:p-6',
        // thin bar on top that appears on hover
        "before:absolute before:top-0 before:h-1 before:content-['']",
        light
          ? 'rounded-md border border-line bg-white transition-[border-color] duration-fast hover:border-primary before:left-0 before:z-[100] before:w-full before:origin-left before:scale-x-0 before:bg-primary before:transition-transform before:duration-[350ms] hover:before:scale-x-100'
          : 'rounded-lg border-2 border-[#e5e7eb] bg-onyx text-white transition-all duration-[350ms] hover:border-primary before:left-1/2 before:z-10 before:w-0 before:-translate-x-1/2 before:rounded-b-lg before:bg-white before:transition-[width] before:duration-[350ms] hover:before:w-full',
      )}
    >
      <h3 className={cn('mb-1.5 mt-6 font-extrabold', light ? 'text-[1.8rem] text-onyx' : 'text-[32px] max-768:text-[28px] max-480:text-[24px]')}>{plan.name}</h3>
      <p className={cn('mb-6 text-sm', light ? 'text-onyx' : 'text-white/75')}>{plan.desc}</p>
      <hr className={cn('my-7', light ? 'border-[#e5e7eb]' : 'border-white/15')} />
      <div className="mb-7 flex flex-grow flex-col gap-3 max-768:gap-2.5">
        {plan.features.map((f) => (
          <div key={f} className={cn('flex items-start gap-2.5 text-sm leading-5 max-768:text-[.85rem]', light ? 'text-onyx' : 'text-white/80')}>
            {/* round tick, same style as the main plan cards */}
            <span
              className={cn(
                'grid h-5 w-5 shrink-0 place-items-center rounded-full text-[.7rem] font-black',
                light ? 'bg-secondary-soft text-secondary-text' : 'bg-secondary text-white',
              )}
              aria-hidden="true"
            >
              ✓
            </span>
            {f}
          </div>
        ))}
      </div>
      <div className="mt-[18px] flex justify-center">
        <button
          type="button"
          onClick={() => openSignup(plan.plan)}
          className="mx-auto mt-[18px] block min-w-[180px] cursor-pointer whitespace-nowrap rounded-btn bg-primary px-7 py-3 text-[.9375rem] font-bold leading-[normal] text-white transition-[filter] duration-fast hover:brightness-[.92]"
        >
          {plan.button}
        </button>
      </div>
    </div>
  );
}

/** ANVIQ Radiologist plans (Early Access / Pro / Department) */
export default function RadiologyPlans() {
  return (
    <Section>
      <div className="flex items-stretch gap-6 max-1200:grid max-1200:grid-cols-[repeat(2,minmax(280px,1fr))] max-992:mx-auto max-992:max-w-[500px] max-992:grid-cols-1 max-768:px-3">
        {RADIOLOGY_PLANS.map((p, i) => <RadiologyPlan key={p.name} plan={p} index={i} />)}
      </div>
    </Section>
  );
}
