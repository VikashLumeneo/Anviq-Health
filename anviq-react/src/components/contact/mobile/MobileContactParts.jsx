import { MobileHeader, MobileSection } from '../../mobile/MobileSection';
import { HELP_TOPICS, RESPONSE_TIMES } from '../../../data/contact';
import { cn } from '../../../lib/cn';

/** Topic cards on phones: 2×2 tiles, tap one to jump to the form with that topic picked */
export function MobileHelpTopics({ onPick }) {
  return (
    <MobileSection className="bg-surface py-8">
      <p className="mb-3 text-[.8rem] font-extrabold uppercase tracking-[.06em] text-primary-text">What do you need help with?</p>
      <div className="grid grid-cols-2 gap-3">
        {HELP_TOPICS.map((t) => (
          <button
            key={t.topic}
            type="button"
            onClick={() => onPick(t.topic)}
            className="flex cursor-pointer flex-col items-start rounded-md border border-line bg-white p-4 text-left transition-[transform,border-color] duration-150 active:scale-[.97] active:border-primary"
          >
            <span className="mb-3 grid h-10 w-10 place-items-center rounded-btn bg-[linear-gradient(135deg,#141314,#2A2829)] text-[1.05rem] text-white">
              <i className={cn('bi', t.icon)} aria-hidden="true" />
            </span>
            <span className="text-[.92rem] font-extrabold leading-[1.3] text-ink">{t.title}</span>
            <span className="mt-auto inline-flex items-center gap-1 pt-2 text-[.78rem] font-extrabold text-primary-text">
              {t.cta} <i className="bi bi-arrow-right" aria-hidden="true" />
            </span>
          </button>
        ))}
      </div>
    </MobileSection>
  );
}

/** Response times on phones: the three targets side by side */
export function MobileResponseTimes() {
  return (
    <MobileSection className="bg-surface">
      <MobileHeader eyebrow="Support Commitment" title="Fast, reliable assistance" />
      <div className="grid grid-cols-3 gap-2.5">
        {RESPONSE_TIMES.map((t) => (
          <div key={t.title} className="rounded-md border border-line bg-white px-2 py-4 text-center">
            <span className={cn('block text-[1.35rem] font-black leading-[1.2] tracking-[-.02em]', t.hot ? 'text-primary' : 'text-onyx')}>{t.big}</span>
            <span className="mt-1.5 block text-[.75rem] font-extrabold leading-[1.3] text-ink">{t.title}</span>
          </div>
        ))}
      </div>
    </MobileSection>
  );
}
