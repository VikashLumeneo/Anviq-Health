import Section from '../ui/Section';
import SectionHeader from '../ui/SectionHeader';
import { useReveal } from '../../hooks/useReveal';
import { FAQS } from '../../data/pricing';
import { cn } from '../../lib/cn';

function FaqCard({ q, a }) {
  const [ref, revealClass] = useReveal();
  return (
    <div ref={ref} className={cn('relative overflow-hidden rounded-md border border-line bg-white px-6 py-5 transition-[border-color] duration-fast hover:border-primary', revealClass)}>
      <h4 className="mb-2 font-bold">{q}</h4>
      <p className="text-body-sm text-muted">{a}</p>
    </div>
  );
}

export default function PricingFaq() {
  return (
    <Section className="bg-surface" containerClassName="max-w-[800px]">
      <SectionHeader eyebrow="FAQ" title="Common questions" />
      <div className="flex flex-col gap-4">
        {FAQS.map((f) => <FaqCard key={f.q} {...f} />)}
      </div>
    </Section>
  );
}
