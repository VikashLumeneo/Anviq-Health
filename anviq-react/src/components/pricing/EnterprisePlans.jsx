import Section from '../ui/Section';
import Button from '../ui/Button';
import { useReveal } from '../../hooks/useReveal';
import { openSignupTab } from '../../lib/constants';
import { ENTERPRISE_FEATURES } from '../../data/pricing';
import { cn } from '../../lib/cn';

function FeatureCard({ title, text }) {
  const [ref, revealClass] = useReveal();
  return (
    <div ref={ref} className={cn('relative overflow-hidden rounded-md border border-line bg-white p-8 text-center transition-[border-color] duration-fast hover:border-primary max-768:p-5', revealClass)}>
      <h4 className="font-bold">{title}</h4>
      <p className="mt-1 text-body-sm text-muted">{text}</p>
    </div>
  );
}

export default function EnterprisePlans() {
  return (
    <Section containerClassName="max-w-[800px] text-center">
      <h2 className="text-heading-1">Enterprise &amp; Health System Pricing</h2>
      <p className="mx-auto mt-3 max-w-[500px] text-body-lg text-muted">
        Custom contracts for large health systems, IDNs, and enterprise deployments. Volume pricing, custom SLAs, dedicated
        infrastructure.
      </p>
      <div className="mx-auto my-10 grid max-w-[600px] grid-cols-[1fr_1fr] gap-5">
        {ENTERPRISE_FEATURES.map((f) => <FeatureCard key={f.title} {...f} />)}
      </div>
      <Button size="lg" onClick={openSignupTab}>Talk to Enterprise Sales ➟</Button>
    </Section>
  );
}
