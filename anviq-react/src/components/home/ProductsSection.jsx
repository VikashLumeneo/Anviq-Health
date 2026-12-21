import { useNavigate } from 'react-router-dom';
import Section from '../ui/Section';
import SectionHeader from '../ui/SectionHeader';
import Button from '../ui/Button';
import Badge from '../ui/Badge';
import { useUi } from '../../context/UiContext';
import { useReveal } from '../../hooks/useReveal';
import { openSignupTab } from '../../lib/constants';
import { PRODUCTS } from '../../data/home';
import { cn } from '../../lib/cn';

function ProductCard({ product }) {
  const navigate = useNavigate();
  const { openSignup } = useUi();
  const [ref, revealClass] = useReveal();
  const { to, name, text, features, action, soon } = product;

  const go = () => to && navigate(to);
  const runAction = (e) => {
    e.stopPropagation();
    if (action === 'trial') openSignupTab();
    if (action === 'request') openSignup(name);
  };

  return (
    <div
      ref={ref}
      onClick={go}
      onKeyDown={(e) => e.key === 'Enter' && go()}
      tabIndex={to ? 0 : undefined}
      role={to ? 'button' : undefined}
      aria-label={to ? `Learn about ${name}` : undefined}
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-md border border-line bg-white transition-[border-color] duration-fast hover:border-primary',
        // soft tint on hover
        "before:pointer-events-none before:absolute before:inset-0 before:bg-[linear-gradient(135deg,rgba(20,19,20,.08),color-mix(in_srgb,var(--color-action-primary)_6%,transparent),transparent_60%)] before:opacity-0 before:transition-all before:duration-[350ms] before:content-[''] hover:before:opacity-100",
        to ? 'cursor-pointer' : 'cursor-default',
        revealClass,
      )}
    >
      <div className="px-9 pb-7 pt-9">
        <Badge tone={soon ? 'soon' : 'live'} className="transition-all duration-[350ms] group-hover:-translate-y-0.5">
          {soon ? 'Coming soon' : '✦ Available Now'}
        </Badge>
        <h2 className="text-heading-2 transition-all duration-[350ms] group-hover:text-primary">{name}</h2>
        <p className="mt-2.5 text-muted">{text}</p>
      </div>

      <div className="flex flex-1 flex-col px-9 pb-9">
        <ul className="flex flex-grow flex-col gap-2.5">
          {features.map((f) => (
            <li
              key={f}
              className="flex items-start gap-2.5 text-[.9rem] text-muted before:mt-px before:shrink-0 before:font-extrabold before:text-secondary before:content-['✓']"
            >
              {f}
            </li>
          ))}
        </ul>
        <div className="mt-6">
          {soon ? (
            <Button as="span" variant="secondary" disabled className="w-full">
              Join Waitlist
            </Button>
          ) : (
            <Button
              as="span"
              onClick={runAction}
              className="w-full transition-all duration-[350ms] group-hover:-translate-y-0.5 hover:!translate-y-0"
            >
              {action === 'request' ? 'Request Access ➟' : 'Start Free Trial ➟'}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProductsSection() {
  return (
    <Section aria-label="Products">
      <SectionHeader eyebrow="✦ Platform Products" title="AI built for every clinical workflow">
        A unified intelligence layer that integrates with your existing EHR and works the way clinicians work.
      </SectionHeader>
      <div className="grid grid-cols-3 gap-7 max-768:grid-cols-1">
        {PRODUCTS.map((p) => <ProductCard key={p.name} product={p} />)}
      </div>
    </Section>
  );
}
