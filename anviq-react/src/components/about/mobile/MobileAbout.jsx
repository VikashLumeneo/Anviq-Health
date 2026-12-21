import { useState } from 'react';
import { MobileHeader, MobileSection } from '../../mobile/MobileSection';
import { PRINCIPLES, STORY, TEAM } from '../../../data/about';
import { cn } from '../../../lib/cn';

/** "Our story" on phones: first paragraph, the rest behind "Read the full story" */
export function MobileStory() {
  const [open, setOpen] = useState(false);
  const [first, ...rest] = STORY;
  return (
    <MobileSection>
      <MobileHeader
        eyebrow="Our Story"
        title="ANVIQ exists to make healthcare work better for the clinicians who deliver it & the patients who depend on it."
      />
      <p className="text-[.95rem] leading-[1.7] text-muted">{first}</p>
      <div className={cn('grid transition-[grid-template-rows] duration-300', open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
        <div className="min-h-0 overflow-hidden" inert={open ? undefined : ''}>
          {rest.map((p) => <p key={p.slice(0, 20)} className="mt-4 text-[.95rem] leading-[1.7] text-muted">{p}</p>)}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="mt-4 inline-flex cursor-pointer items-center gap-1.5 text-[.9rem] font-extrabold text-primary-text"
      >
        {open ? 'Show less' : 'Read the full story'}
        <i className={cn('bi bi-chevron-down transition-transform duration-300', open && 'rotate-180')} aria-hidden="true" />
      </button>
    </MobileSection>
  );
}

/** Principles on phones: compact numbered list on Onyx */
export function MobilePrinciples() {
  return (
    <MobileSection className="bg-onyx">
      <MobileHeader dark eyebrow="Our Principles" title="The values behind every product" />
      <div className="flex flex-col gap-3">
        {PRINCIPLES.map((p, i) => (
          <div key={p.title} className="flex gap-3.5 rounded-md border border-white/15 bg-white/[.08] p-4">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary text-[.85rem] font-extrabold text-white">{i + 1}</span>
            <div>
              <h3 className="text-[1rem] font-bold text-white">{p.title}</h3>
              <p className="mt-1 text-[.88rem] leading-[1.6] text-white/75">{p.text}</p>
            </div>
          </div>
        ))}
      </div>
    </MobileSection>
  );
}

/** Team on phones: 2-column grid of compact cards (tap the photo row's icon for LinkedIn) */
export function MobileTeam() {
  return (
    <MobileSection>
      <MobileHeader
        eyebrow="Meet the Innovators"
        title="The Humans Behind the Intelligent Care"
        text="Healthcare and technology veterans building the future of equitable health, hand-in-hand with health systems."
      />
      <div className="grid grid-cols-2 gap-3">
        {TEAM.map((m) => {
          const { w, h, l, t } = m.crop;
          return (
            <a
              key={m.name}
              href={m.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-md border border-line bg-white p-2 no-underline active:border-primary"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[10px] bg-primary-soft">
                <img
                  src={`/assets/teams/${m.photo}`}
                  alt={m.alt || m.name}
                  loading="lazy"
                  className="absolute block max-w-none grayscale"
                  style={{ width: `${w}%`, height: `${h}%`, left: `${l}%`, top: `${t}%` }}
                />
                <span className="absolute bottom-1.5 right-1.5 grid h-7 w-7 place-items-center rounded-full bg-onyx text-[12px] text-white">
                  <i className="bi bi-linkedin" aria-hidden="true" />
                </span>
              </div>
              <h4 className="mt-2 px-0.5 text-[.88rem] font-extrabold leading-[1.25] text-ink">{m.name}</h4>
              <span className="mt-1 inline-block rounded-btn border border-line px-2 py-0.5 text-[.68rem] font-bold text-onyx">{m.role}</span>
            </a>
          );
        })}
      </div>
    </MobileSection>
  );
}
