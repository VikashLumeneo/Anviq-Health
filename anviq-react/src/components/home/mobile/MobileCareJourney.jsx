import { useState } from 'react';
import AccordionItem from '../../mobile/Accordion';
import SwipeRow from '../../mobile/SwipeRow';
import { MobileHeader, MobileSection } from '../../mobile/MobileSection';
import InfoCard from '../../ui/InfoCard';
import { JOURNEY } from '../../../data/home';

const PhaseIcon = ({ icon, title }) => (
  <span className="relative h-11 w-11 shrink-0 rounded-sm bg-primary-soft" role="img" aria-label={title}>
    <span
      className="absolute inset-[7px] bg-primary [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain]"
      style={{ maskImage: `url('/assets/icons/journey/${icon}.svg')`, WebkitMaskImage: `url('/assets/icons/journey/${icon}.svg')` }}
    />
  </span>
);

/** Care journey on phones: one accordion per phase, cards inside swipe sideways */
export default function MobileCareJourney() {
  const [open, setOpen] = useState(0);

  return (
    <MobileSection id="journey" className="bg-surface">
      <MobileHeader
        title="Every step of care, powered by AI"
        text="From first symptom to follow-up, so nothing falls through the cracks."
      />
      <div className="flex flex-col gap-3">
        {JOURNEY.map((phase, i) => (
          <AccordionItem
            key={phase.title}
            open={open === i}
            onToggle={() => setOpen(open === i ? -1 : i)}
            title={phase.title}
            meta={`${phase.cards.length} features`}
            icon={<PhaseIcon icon={phase.icon} title={phase.title} />}
          >
            <SwipeRow label={phase.title} inset={16} itemClassName="w-[88%]">
              {phase.cards.map((c) => <InfoCard key={c.title} {...c} className="bg-surface/60" />)}
            </SwipeRow>
          </AccordionItem>
        ))}
      </div>
    </MobileSection>
  );
}
