import Section from '../ui/Section';
import Eyebrow from '../ui/Eyebrow';
import { useReveal } from '../../hooks/useReveal';
import { BENEFITS } from '../../data/receptionist';
import { cn } from '../../lib/cn';

export function BenefitCard({ icon, title, text }) {
  const [ref, revealClass] = useReveal();
  return (
    <div
      ref={ref}
      className={cn(
        'flex h-full items-start gap-[18px] rounded-md border border-line bg-white p-7 transition-all duration-[250ms]',
        'hover:border-primary-on-dark/[.18] hover:shadow-[0_12px_30px_rgba(20,19,20,.08)] max-768:gap-3 max-768:p-4',
        revealClass,
      )}
    >
      <div className="mb-[18px] mt-0.5 flex h-12 w-12 min-w-12 shrink-0 items-center justify-center rounded-[14px] bg-primary-soft text-[1.15rem] text-primary max-768:h-[38px] max-768:w-[38px] max-768:min-w-[38px]">
        <i className={`bi ${icon} text-[20px] text-primary max-768:text-[18px]`} />
      </div>
      <div className="flex-1">
        <h3 className="mb-2.5 text-heading-3 leading-[1.25] max-768:text-base">{title}</h3>
        <p className="text-body-sm leading-[1.75] text-muted">{text}</p>
      </div>
    </div>
  );
}

export function IntroCard() {
  const [ref, revealClass] = useReveal();
  return (
    <div
      ref={ref}
      className={cn(
        'relative mb-[34px] overflow-hidden rounded-md border border-l-4 border-line border-l-primary bg-white px-7 py-6 transition-[border-color] duration-fast hover:border-primary max-768:mb-5 max-768:px-5 max-768:py-[18px]',
        revealClass,
      )}
    >
      <p className="text-body-md leading-[1.8] text-muted">
        <strong className="font-bold text-ink">Every morning, the queue builds before the doors open.</strong> Walk-in patients
        wait while receptionists manually transcribe details from ID cards, one field at a time. The bottleneck delays how
        quickly patients can be seen by doctors. ANVIQ AI Receptionist eliminates that bottleneck entirely.
      </p>
    </div>
  );
}

/** "The bottleneck that slows every OPD, eliminated." */
export default function WhyReceptionist() {
  return (
    <Section className="bg-surface max-768:py-[60px]" containerClassName="max-768:px-4">
      <div className="mx-auto -mt-[50px] mb-14 max-w-[680px] text-center max-768:mb-7 max-768:mt-0">
        <Eyebrow>Why ANVIQ Receptionist?</Eyebrow>
        <h2 className="text-heading-1">
          The bottleneck that slows every OPD, <span className="text-primary">eliminated.</span>
        </h2>
      </div>
      <IntroCard />
      <div className="grid grid-cols-2 items-stretch gap-6 max-768:grid-cols-1 max-768:gap-3.5">
        {BENEFITS.map((b) => <BenefitCard key={b.title} {...b} />)}
      </div>
    </Section>
  );
}
