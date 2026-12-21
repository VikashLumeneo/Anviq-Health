import Section from '../ui/Section';
import SectionHeader from '../ui/SectionHeader';
import Tag from '../ui/Tag';
import InfoCard, { cardFrame } from '../ui/InfoCard';
import { JOURNEY } from '../../data/home';
import { cn } from '../../lib/cn';

/** Card in the 2×2 grid: title / text / tags rows line up across cards (CSS subgrid) */
function RxCard({ title, text, tags }) {
  return (
    <article className={cn(cardFrame, 'row-span-3 grid grid-rows-subgrid gap-y-0 px-6 pb-6 pt-[26px] max-768:p-[22px]')}>
      <h4 className="mb-2.5 text-[1.05rem] font-extrabold leading-[1.35] text-ink">{title}</h4>
      <p className="mb-5 text-[.9rem] leading-[1.65] text-muted">{text}</p>
      <div className="mt-auto flex flex-wrap content-start gap-1.5 self-start border-t border-onyx/[.14] pt-[18px]">
        {tags.map((t) => <Tag key={t} className="px-[11px] py-[5px] text-[.74rem]">{t}</Tag>)}
      </div>
    </article>
  );
}

export default function CareJourney() {
  return (
    <Section id="journey" className="relative bg-surface">
      <SectionHeader title="Every step of care, powered by AI">
        ANVIQ connects every moment in the patient journey, from first symptom to follow-up, so nothing falls
        through the cracks.
      </SectionHeader>

      {JOURNEY.map((phase) => (
        <div key={phase.title} className="mb-20 last:mb-0">
          <div className="mb-8 flex items-center gap-5 max-768:items-start max-768:gap-3.5">
            <span className="relative inline-block h-[50px] w-[50px] flex-[0_0_50px] rounded-sm bg-primary-soft" role="img" aria-label={phase.title}>
              <span
                className="absolute inset-0 bg-primary [mask-position:center] [mask-repeat:no-repeat] [mask-size:100%_100%]"
                style={{ maskImage: `url('/assets/icons/journey/${phase.icon}.svg')`, WebkitMaskImage: `url('/assets/icons/journey/${phase.icon}.svg')` }}
              />
            </span>
            <div>
              <h3 className="text-heading-2">{phase.title}</h3>
            </div>
          </div>

          {phase.twoColumns ? (
            <div className="grid grid-cols-2 items-stretch gap-6 max-768:grid-cols-1">
              {phase.cards.map((c) => <RxCard key={c.title} {...c} />)}
            </div>
          ) : (
            <div className="grid grid-cols-3 gap-6 max-1024:grid-cols-2 max-768:grid-cols-1">
              {phase.cards.map((c) => <InfoCard key={c.title} {...c} />)}
            </div>
          )}
        </div>
      ))}
    </Section>
  );
}
