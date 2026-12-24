import Section from '../ui/Section';
import Eyebrow from '../ui/Eyebrow';
import InfoCard from '../ui/InfoCard';
import { CAPABILITIES } from '../../data/radiology';
import { useReveal } from '../../hooks/useReveal';

export default function Capabilities() {
  return (
    <Section className="bg-fade max-768:py-[60px]" containerClassName="max-768:px-[18px] max-480:px-[18px]">
      <div className="mx-auto -mt-[50px] mb-14 max-w-[680px] text-center">
        <Eyebrow>Capabilities</Eyebrow>
        <h2 className="text-heading-1">The AI second opinion radiologists trust</h2>
        <p className="whitespace-nowrap max-768:whitespace-normal max-768:text-center max-768:text-sm max-768:leading-[1.6]">
          Purpose-built features for radiology workflow integration, from first scan to signed report.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-7 max-768:grid-cols-1 max-768:gap-5">
        {CAPABILITIES.map((c) => (
          <CapabilityCard key={c.title} {...c} />
        ))}
      </div>
    </Section>
  );
}

/** Same white card as the Scribe / Rx feature cards, fading in when scrolled into view */
function CapabilityCard({ title, text }) {
  const [ref, revealClass] = useReveal();
  return (
    <div ref={ref} className={revealClass}>
      <InfoCard title={title} text={text} />
    </div>
  );
}
