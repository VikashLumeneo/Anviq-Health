/** Dark hero + overlapping "at a glance" cards, shared by Privacy, Terms and Contact Support */
import Container from '../ui/Container';
import { cn } from '../../lib/cn';

export function LegalHero({ eyebrow, title, subtitle, meta }) {
  return (
    <section className="relative flex min-h-[72vh] items-center justify-center overflow-hidden bg-onyx pb-[90px] pt-[150px] text-center max-768:min-h-[65vh] max-768:pb-20 max-768:pt-[120px]">
      <Container className="relative z-[1]">
        <div className="mb-6 inline-flex items-center gap-2.5 rounded-tag border border-secondary/35 bg-secondary/[.16] px-3.5 py-1.5 text-[.8125rem] font-bold uppercase tracking-[.04em] text-secondary-on-dark">
          <span className="flex h-2 w-2 animate-blink-dot items-center justify-center rounded-full bg-primary text-[10px] leading-none text-primary">●</span>
          {eyebrow}
        </div>
        <h1 className="mb-3.5 mt-5 text-[clamp(2.2rem,4.5vw,3.4rem)] font-black leading-[1.25] text-white">{title}</h1>
        <p className="mx-auto max-w-[640px] text-[1.05rem] leading-[1.7] text-white/[.74]">{subtitle}</p>
        <div className="mt-7 flex flex-wrap justify-center gap-2.5">
          {meta.map((m) => (
            <span key={m.text} className="inline-flex items-center gap-2 rounded-btn border border-white/[.16] bg-white/[.08] px-3.5 py-2 text-[.82rem] font-bold text-white/[.88]">
              <i className={cn('bi', m.icon, 'text-primary-on-dark')} aria-hidden="true" /> {m.text}
            </span>
          ))}
        </div>
      </Container>
    </section>
  );
}

/** 4-column row of cards pulled up over the bottom of the hero */
export function GlanceGrid({ children }) {
  return (
    <section>
      <Container>
        <div className="relative z-[2] -mt-12 grid grid-cols-4 gap-5 max-1024:grid-cols-2 max-768:-mt-10 max-768:grid-cols-1">
          {children}
        </div>
      </Container>
    </section>
  );
}

export const glanceCardClass =
  'rounded-md border border-line bg-white px-[22px] py-6 transition-[border-color] duration-fast hover:-translate-y-1 hover:border-primary';

export function GlanceIcon({ icon }) {
  return (
    <span className="mb-3.5 grid h-11 w-11 place-items-center rounded-btn bg-[linear-gradient(135deg,#141314,#2A2829)] text-[1.2rem] text-white">
      <i className={cn('bi', icon)} aria-hidden="true" />
    </span>
  );
}

export function GlanceCard({ icon, title, text }) {
  return (
    <div className={glanceCardClass}>
      <GlanceIcon icon={icon} />
      <h4 className="mb-1.5 text-base font-extrabold text-ink">{title}</h4>
      <p className="text-[.88rem] leading-[1.6] text-muted">{text}</p>
    </div>
  );
}
