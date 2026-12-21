import { useRef, useState } from 'react';
import PageHero from '../components/ui/PageHero';
import PlanCards from '../components/pricing/PlanCards';
import ComparisonTable from '../components/pricing/ComparisonTable';
import RadiologyPlans from '../components/pricing/RadiologyPlans';
import EnterprisePlans from '../components/pricing/EnterprisePlans';
import PricingFaq from '../components/pricing/PricingFaq';
import MobileComparison from '../components/pricing/mobile/MobileComparison';
import { useIsMobile } from '../hooks/useIsMobile';
import { cn } from '../lib/cn';

const TABS = [
  { id: 'scribe', label: 'ANVIQ Scribe' },
  { id: 'radiology', label: 'ANVIQ Radiologist' },
  { id: 'enterprise', label: 'Enterprise' },
];

export default function Pricing() {
  const [tab, setTab] = useState('scribe');
  const isMobile = useIsMobile();
  const comparisonRef = useRef(null);

  return (
    <>
      <PageHero
        eyebrow="Plans"
        title="Simple, transparent pricing"
        extra={
          <div
            className={cn(
              'mt-8 flex w-full flex-wrap items-center justify-center gap-4 max-768:gap-2.5',
              // phones: one row of pills that scrolls sideways
              isMobile && '-mx-5 mt-6 w-auto flex-nowrap justify-start overflow-x-auto px-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
            )}
          >
            {TABS.map((t) => (
              <span
                key={t.id}
                role="tab"
                tabIndex={0}
                aria-selected={tab === t.id}
                onClick={() => setTab(t.id)}
                onKeyDown={(e) => e.key === 'Enter' && setTab(t.id)}
                className={cn(
                  'flex cursor-pointer items-center justify-center rounded-tag border px-6 py-3 text-[15px] font-bold transition-all duration-300 hover:border-primary hover:bg-primary hover:text-white max-768:w-full max-768:max-w-[280px]',
                  tab === t.id ? 'border-primary bg-primary text-white' : 'border-[#E5E7EB] bg-white text-ink',
                  isMobile && 'shrink-0 whitespace-nowrap rounded-full px-4 py-2.5 text-[14px] max-768:w-auto',
                )}
              >
                {t.label}
              </span>
            ))}
          </div>
        }
      >
        Start free. Scale as you grow. No surprise fees, no annual lock-in required.
      </PageHero>

      {tab === 'scribe' && (
        <section className="overflow-x-clip bg-white px-5 pb-[110px] max-992:pb-20 max-768:px-0 max-768:pb-[60px]">
          <div className="mx-auto max-w-[1280px] max-768:px-[18px]">
            <PlanCards comparisonRef={comparisonRef} />
            {isMobile ? <MobileComparison ref={comparisonRef} /> : <ComparisonTable ref={comparisonRef} />}
          </div>
        </section>
      )}
      {tab === 'radiology' && <RadiologyPlans />}
      {tab === 'enterprise' && <EnterprisePlans />}

      <PricingFaq />
    </>
  );
}
