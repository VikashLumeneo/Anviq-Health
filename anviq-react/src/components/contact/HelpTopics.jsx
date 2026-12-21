import { GlanceGrid, GlanceIcon, glanceCardClass } from '../legal/PageIntro';
import { HELP_TOPICS } from '../../data/contact';
import { cn } from '../../lib/cn';

/** Topic cards under the hero: clicking one jumps to the form with that topic selected */
export default function HelpTopics({ onPick }) {
  return (
    <GlanceGrid>
      {HELP_TOPICS.map((t) => (
        <button
          key={t.topic}
          type="button"
          onClick={() => onPick(t.topic)}
          className={cn(
            glanceCardClass,
            'group flex cursor-pointer flex-col items-start text-left focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px]',
          )}
        >
          <GlanceIcon icon={t.icon} />
          <h4 className="mb-1.5 text-base font-extrabold text-ink">{t.title}</h4>
          <p className="flex-1 text-[.88rem] leading-[1.6] text-muted">{t.text}</p>
          <span className="mt-3.5 inline-flex items-center gap-1.5 text-[.85rem] font-extrabold text-primary-text">
            {t.cta} <i className="bi bi-arrow-right transition-transform duration-[250ms] group-hover:translate-x-1" aria-hidden="true" />
          </span>
        </button>
      ))}
    </GlanceGrid>
  );
}
