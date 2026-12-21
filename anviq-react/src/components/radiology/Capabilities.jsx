import Section from '../ui/Section';
import Eyebrow from '../ui/Eyebrow';
import { CAPABILITIES } from '../../data/radiology';
import { useReveal } from '../../hooks/useReveal';

export default function Capabilities() {
  return (
    <Section className="bg-white max-768:py-[60px]" containerClassName="max-768:px-[18px] max-480:px-[18px]">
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

function CapabilityCard({ title, text }) {
  const [ref, revealClass] = useReveal();
  return (
    <div
      ref={ref}
      className={`${revealClass} relative overflow-hidden rounded-lg p-8 transition-[transform,box-shadow,border-color] duration-300 hover:shadow-[0_20px_48px_rgba(20,19,20,.16),inset_0_1px_0_#fff,inset_0_-1px_0_rgba(255,255,255,.4)] max-768:p-[22px] before:absolute before:left-0 before:top-0 before:h-1 before:w-full before:bg-primary before:opacity-0 before:transition-opacity before:duration-300 before:content-[''] hover:before:opacity-100`}
    >
      <h3 className="relative z-[1] mb-2.5 text-heading-3 max-768:text-base">{title}</h3>
      <p className="relative z-[1] mt-2 text-body-sm text-muted">{text}</p>
    </div>
  );
}
