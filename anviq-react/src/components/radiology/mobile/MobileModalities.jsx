import { useState } from 'react';
import SwipeRow from '../../mobile/SwipeRow';
import { MobileHeader, MobileSection } from '../../mobile/MobileSection';
import { MODALITIES } from '../../../data/radiology';
import { STATUS } from '../Modalities';
import { cn } from '../../../lib/cn';

/** Modalities on phones: scrollable tabs, the cards of the selected tab swipe sideways */
export default function MobileModalities() {
  const [active, setActive] = useState(MODALITIES[0].id);
  const current = MODALITIES.find((m) => m.id === active);

  return (
    <MobileSection className="bg-onyx">
      <MobileHeader dark eyebrow="Supported Modalities" title="Coverage across imaging modalities" />

      <div className="-mx-5 mb-6 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" role="tablist">
        {MODALITIES.map((m) => (
          <button
            key={m.id}
            type="button"
            role="tab"
            aria-selected={m.id === active}
            onClick={() => setActive(m.id)}
            className={cn(
              'flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border px-4 py-2 text-[.85rem] font-extrabold transition-[background,color,border-color] duration-200',
              m.id === active ? 'border-white bg-white text-ink' : 'border-white/20 text-white/75',
            )}
          >
            {m.label}
            {m.isNew && <span className="rounded-full bg-primary px-1.5 py-0.5 text-[.6rem] text-white">New</span>}
          </button>
        ))}
      </div>

      <div key={active} className="animate-rad-in" role="tabpanel">
        <SwipeRow label={current.label} dark>
          {current.items.map((item) => (
            <div key={item.title} className="flex h-full flex-col rounded-lg border border-white/[.16] bg-[linear-gradient(160deg,rgba(255,255,255,.14),rgba(255,255,255,.05))] p-5">
              <span className={cn('mb-3 self-start rounded-btn border px-2.5 py-1 text-[.68rem] font-extrabold uppercase leading-none', STATUS[item.status].className)}>
                {STATUS[item.status].label}
              </span>
              <h3 className="mb-2 text-[1.08rem] font-bold leading-[1.35] text-white">{item.title}</h3>
              <p className="text-[.88rem] leading-[1.6] text-white/[.72]">{item.text}</p>
            </div>
          ))}
        </SwipeRow>
      </div>
    </MobileSection>
  );
}
