import { useNavigate } from 'react-router-dom';
import Button from '../../ui/Button';
import Badge from '../../ui/Badge';
import SwipeRow from '../../mobile/SwipeRow';
import { MobileHeader, MobileSection } from '../../mobile/MobileSection';
import { useUi } from '../../../context/UiContext';
import { openSignupTab } from '../../../lib/constants';
import { PRODUCTS } from '../../../data/home';
import { cn } from '../../../lib/cn';

function MobileProductCard({ product }) {
  const navigate = useNavigate();
  const { openSignup } = useUi();
  const { to, name, text, features, action, soon } = product;

  const open = () => to && navigate(to);
  // buttons inside the card do their own thing, without also opening the product page
  const runAction = (e) => {
    e.stopPropagation();
    if (action === 'trial') openSignupTab();
    if (action === 'request') openSignup(name);
  };

  return (
    <article
      onClick={open}
      onKeyDown={(e) => e.key === 'Enter' && open()}
      tabIndex={to ? 0 : undefined}
      role={to ? 'link' : undefined}
      aria-label={to ? `Open ${name}` : undefined}
      className={cn(
        'flex h-full flex-col rounded-lg border border-line bg-white p-5 transition-[transform,border-color] duration-150',
        to && 'cursor-pointer active:scale-[.98] active:border-primary',
      )}
    >
      <Badge tone={soon ? 'soon' : 'live'} className="mb-3 self-start">{soon ? 'Coming soon' : '✦ Available Now'}</Badge>
      <h3 className="text-[1.35rem] font-extrabold leading-[1.25] text-ink">{name}</h3>
      <p className="mt-2 text-[.9rem] leading-[1.6] text-muted">{text}</p>
      <ul className="mb-5 mt-4 flex flex-1 flex-col gap-2">
        {features.map((f) => (
          <li key={f} className="flex items-start gap-2 text-[.85rem] text-muted before:shrink-0 before:font-extrabold before:text-secondary before:content-['✓']">
            {f}
          </li>
        ))}
      </ul>
      {soon ? (
        <Button variant="secondary" disabled className="w-full">Join Waitlist</Button>
      ) : (
        <div className={cn('grid gap-2', to && 'grid-cols-2')}>
          {to && <Button variant="secondary" onClick={(e) => { e.stopPropagation(); open(); }}>Learn more</Button>}
          <Button onClick={runAction}>{action === 'request' ? 'Request Access' : 'Free Trial'}</Button>
        </div>
      )}
    </article>
  );
}

/** Products on phones: one card per swipe, with "Learn more" + action buttons */
export default function MobileProducts() {
  return (
    <MobileSection aria-label="Products">
      <MobileHeader
        eyebrow="✦ Platform Products"
        title="AI built for every clinical workflow"
        text="One intelligence layer that works with your existing EHR."
      />
      <SwipeRow label="Products">
        {PRODUCTS.map((p) => <MobileProductCard key={p.name} product={p} />)}
      </SwipeRow>
    </MobileSection>
  );
}
