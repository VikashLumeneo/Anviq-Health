import { useState } from 'react';
import Section from '../ui/Section';
import Eyebrow from '../ui/Eyebrow';
import { MODALITIES } from '../../data/radiology';
import { cn } from '../../lib/cn';
import { useReveal } from '../../hooks/useReveal';

export const STATUS = {
  available: { label: 'Available', className: 'border-primary bg-primary-soft text-primary' },
  new: { label: 'New', className: 'border-primary-on-dark/40 bg-primary-on-dark/[.18] text-primary-on-dark' },
};

export function ModalityCard({ status, title, text }) {
  const [ref, revealClass] = useReveal();
  return (
    <div
      ref={ref}
      className={cn(
        revealClass,
        'relative flex flex-col overflow-hidden rounded-lg border border-white/[.16] px-6 py-[26px] transition-[transform,border-color,background] duration-300',
        'bg-[linear-gradient(160deg,rgba(255,255,255,.14)_0%,rgba(255,255,255,.05)_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,.2),0_14px_36px_rgba(0,0,0,.18)]',
        'hover:-translate-y-1.5 hover:border-primary-on-dark/55 hover:bg-[linear-gradient(160deg,rgba(255,255,255,.2)_0%,rgba(255,255,255,.08)_100%)]',
        'hover:shadow-[inset_0_1px_0_rgba(255,255,255,.25),0_0_0_1px_color-mix(in_srgb,var(--color-on-dark-accent)_25%,transparent),0_18px_44px_color-mix(in_srgb,var(--color-on-dark-accent)_22%,transparent)]',
        // light sweep on hover
        "before:pointer-events-none before:absolute before:inset-y-0 before:-left-[70%] before:w-1/2 before:skew-x-[-18deg] before:bg-[linear-gradient(105deg,transparent_0%,rgba(255,255,255,.22)_50%,transparent_100%)] before:transition-[left] before:duration-[800ms] before:content-[''] hover:before:left-[130%]",
      )}
    >
      <div className={cn('mb-4 flex items-center self-start rounded-btn border px-3 py-1 text-[.72rem] font-extrabold uppercase leading-none tracking-[.03em]', STATUS[status].className)}>
        {STATUS[status].label}
      </div>
      <h3 className="mb-2.5 mt-3.5 text-[1.15rem] font-bold leading-[1.35] text-white">{title}</h3>
      <p className="mt-1.5 text-body-sm leading-[1.65] text-white/[.72]">{text}</p>
    </div>
  );
}

/** "Coverage across imaging modalities" – tabs + glass cards on Onyx */
export default function Modalities() {
  const [active, setActive] = useState(MODALITIES[0].id);
  const current = MODALITIES.find((m) => m.id === active);

  return (
    <Section className="relative overflow-hidden bg-onyx max-768:py-[60px]" containerClassName="max-768:px-[18px] max-480:px-[18px]">
      <div className="mx-auto -mt-[50px] mb-14 max-w-[680px] text-center">
        <Eyebrow>Supported Modalities</Eyebrow>
        <h2 className="text-heading-1 text-white">Coverage across imaging modalities</h2>
      </div>

      <div className="mx-auto mb-10 flex w-max max-w-full gap-1.5 overflow-auto rounded-btn border border-white/[.16] bg-white/[.08] p-1.5 max-768:w-full max-768:overflow-x-auto max-768:rounded-lg" role="tablist">
        {MODALITIES.map((m) => (
          <button
            key={m.id}
            type="button"
            role="tab"
            aria-selected={m.id === active}
            onClick={() => setActive(m.id)}
            className={cn(
              '-mb-0.5 flex flex-none cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-btn px-[22px] py-2.5 text-[.92rem] font-extrabold leading-[normal] transition-[background,color] duration-[250ms] max-768:px-4 max-768:py-[9px]',
              m.id === active ? 'bg-white text-ink' : 'text-white/75 hover:bg-white/[.08] hover:text-white',
            )}
          >
            {m.label}
            {m.isNew && (
              <span className="ml-0.5 flex items-center rounded-btn bg-primary px-2 py-0.5 text-[.62rem] font-extrabold leading-none text-white">New</span>
            )}
          </button>
        ))}
      </div>

      <div key={active} className="animate-rad-in" role="tabpanel">
        <div className="grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-5">
          {current.items.map((item) => <ModalityCard key={item.title} {...item} />)}
        </div>
      </div>
    </Section>
  );
}
