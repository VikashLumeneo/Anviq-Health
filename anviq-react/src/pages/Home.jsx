import Hero from '../components/home/Hero';
import CareJourney from '../components/home/CareJourney';
import ProductsSection from '../components/home/ProductsSection';
import TrustSection from '../components/home/TrustSection';
import MobileHero from '../components/home/mobile/MobileHero';
import MobileCareJourney from '../components/home/mobile/MobileCareJourney';
import MobileProducts from '../components/home/mobile/MobileProducts';
import MobileTrust from '../components/home/mobile/MobileTrust';
import CtaBanner from '../components/ui/CtaBanner';
import { useIsMobile } from '../hooks/useIsMobile';

/** Phones (≤768px) get their own components; tablets and desktops get the web layout */
export default function Home() {
  const isMobile = useIsMobile();

  return (
    <>
      {isMobile ? (
        <>
          <MobileHero />
          <MobileCareJourney />
          <MobileProducts />
          <MobileTrust />
        </>
      ) : (
        <>
          <Hero />
          <CareJourney />
          <ProductsSection />
          <TrustSection />
        </>
      )}
      <CtaBanner
        title={<>Give physicians time back.<br />Start your free trial.</>}
        text="No credit card required. 14-day free trial includes full access to ANVIQ Scribe and ANVIQ Rx. Set up in under 48 hours."
      />
    </>
  );
}
