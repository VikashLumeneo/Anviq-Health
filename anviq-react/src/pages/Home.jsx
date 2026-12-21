import Hero from '../components/home/Hero';
import CareJourney from '../components/home/CareJourney';
import ProductsSection from '../components/home/ProductsSection';
import TrustSection from '../components/home/TrustSection';
import CtaBanner from '../components/ui/CtaBanner';

export default function Home() {
  return (
    <>
      <Hero />
      <CareJourney />
      <ProductsSection />
      <TrustSection />
      <CtaBanner
        title={<>Give physicians time back.<br />Start your free trial.</>}
        text="No credit card required. 14-day free trial includes full access to ANVIQ Scribe and ANVIQ Rx. Set up in under 48 hours."
      />
    </>
  );
}
