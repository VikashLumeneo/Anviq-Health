import Section from './Section';
import SectionHeader from './SectionHeader';
import InfoCard from './InfoCard';
import MobileCardRow from '../mobile/MobileCardRow';
import { useIsMobile } from '../../hooks/useIsMobile';

/** Title + 3-column grid of InfoCards; on phones the cards swipe sideways instead */
export default function CardGridSection({ title, cards, titleClassName }) {
  const isMobile = useIsMobile();
  if (isMobile) return <MobileCardRow title={title} cards={cards} />;
  return (
    <Section className="bg-fade">
      <SectionHeader title={title} titleClassName={titleClassName} />
      <div className="grid grid-cols-3 gap-7 max-768:grid-cols-1">
        {cards.map((c) => <InfoCard key={c.title} {...c} />)}
      </div>
    </Section>
  );
}
