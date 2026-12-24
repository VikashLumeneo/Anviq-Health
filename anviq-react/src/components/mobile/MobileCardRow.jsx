import SwipeRow from './SwipeRow';
import { MobileHeader, MobileSection } from './MobileSection';
import InfoCard from '../ui/InfoCard';

/** Section with a title and InfoCards that swipe sideways (phone version of a 3-column card grid) */
export default function MobileCardRow({ eyebrow, title, text, cards, className = 'bg-fade' }) {
  return (
    <MobileSection className={className}>
      <MobileHeader eyebrow={eyebrow} title={title} text={text} />
      <SwipeRow label={typeof title === 'string' ? title : 'Cards'}>
        {cards.map((c) => <InfoCard key={c.title} {...c} />)}
      </SwipeRow>
    </MobileSection>
  );
}
