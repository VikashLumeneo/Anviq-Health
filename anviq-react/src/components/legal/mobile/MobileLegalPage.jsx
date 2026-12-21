import { useState } from 'react';
import AccordionItem from '../../mobile/Accordion';
import SwipeRow from '../../mobile/SwipeRow';
import { MobileSection } from '../../mobile/MobileSection';
import { GlanceCard } from '../PageIntro';
import { cn } from '../../../lib/cn';

/** Hero for phones: eyebrow, title, subtitle and the meta chips (date, law, read time) */
export function MobileLegalHero({ eyebrow, title, subtitle, meta }) {
  return (
    <section className="bg-onyx px-5 pb-10 pt-[104px]">
      <div className="mb-4 inline-flex items-center gap-2 rounded-tag border border-secondary/35 bg-secondary/[.16] px-3 py-1.5 text-[.72rem] font-bold uppercase tracking-[.04em] text-secondary-on-dark">
        <span className="h-1.5 w-1.5 animate-blink-dot rounded-full bg-primary" />
        {eyebrow}
      </div>
      <h1 className="text-[2rem] font-black leading-[1.15] text-white">{title}</h1>
      <p className="mt-3.5 text-[.95rem] leading-[1.65] text-white/[.74]">{subtitle}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {meta.map((m) => (
          <span key={m.text} className="inline-flex items-center gap-1.5 rounded-btn border border-white/[.16] bg-white/[.08] px-2.5 py-1.5 text-[.72rem] font-bold text-white/[.88]">
            <i className={cn('bi', m.icon, 'text-primary-on-dark')} aria-hidden="true" /> {m.text}
          </span>
        ))}
      </div>
    </section>
  );
}

/** Body text styles shared by every section (same look as desktop blocks) */
const bodyClass =
  '[&>p]:text-[.92rem] [&>p]:leading-[1.7] [&>p]:text-muted [&_a]:font-bold [&_a]:text-primary-text [&>div+p]:mt-3 [&>p+p]:mt-3 [&>ul+p]:mt-3';

/**
 * Privacy / Terms on phones: "at a glance" cards swipe, every section is an accordion
 * (first one open) instead of the long page + sticky contents. The contact block stays open.
 */
export default function MobileLegalPage({ content }) {
  const sections = content.sections.filter((s) => !s.contact);
  const contact = content.sections.find((s) => s.contact);
  const [open, setOpen] = useState(0);

  return (
    <>
      <MobileLegalHero {...content.hero} />

      <MobileSection className="bg-surface py-8">
        <SwipeRow label="At a glance">
          {content.glance.map((g) => <GlanceCard key={g.title} {...g} />)}
        </SwipeRow>
      </MobileSection>

      <MobileSection className="pt-4">
        <div className="flex flex-col gap-3">
          {sections.map((s, i) => (
            <AccordionItem
              key={s.id}
              open={open === i}
              onToggle={() => setOpen(open === i ? -1 : i)}
              title={s.title}
              icon={
                <span className="grid h-[30px] min-w-[38px] place-items-center rounded-[9px] bg-surface px-2 text-[.78rem] font-black text-onyx">
                  {String(i + 1).padStart(2, '0')}
                </span>
              }
            >
              <div id={s.id} className={bodyClass}>{s.body}</div>
            </AccordionItem>
          ))}
        </div>

        {contact && (
          <article id={contact.id} data-contact="" className={cn('group mt-5 rounded-lg bg-onyx p-5 [&>p]:text-white/75', bodyClass.replace('[&>p]:text-muted ', ''))}>
            <h2 className="mb-3 flex items-center gap-3 text-[1.12rem] font-extrabold text-white">
              <span className="grid h-[30px] min-w-[38px] place-items-center rounded-[9px] bg-white/[.14] px-2 text-[.78rem] font-black text-primary-on-dark">
                {String(sections.length + 1).padStart(2, '0')}
              </span>
              {contact.title}
            </h2>
            {contact.body}
          </article>
        )}
      </MobileSection>
    </>
  );
}
