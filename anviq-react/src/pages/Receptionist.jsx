import { useNavigate } from 'react-router-dom';
import ReceptionistHero from '../components/receptionist/ReceptionistHero';
import HowItWorksSteps from '../components/receptionist/HowItWorksSteps';
import TrialBand from '../components/receptionist/TrialBand';
import WhyReceptionist from '../components/receptionist/WhyReceptionist';
import RegistrationStats from '../components/receptionist/RegistrationStats';
import MobileReceptionistHero from '../components/receptionist/mobile/MobileReceptionistHero';
import MobileWhyReceptionist from '../components/receptionist/mobile/MobileWhyReceptionist';
import { useIsMobile } from '../hooks/useIsMobile';
import CtaBanner, { CtaButton, CtaSecondaryButton } from '../components/ui/CtaBanner';
import { openSignupTab } from '../lib/constants';

export default function Receptionist() {
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  // "Request a Demo" goes to the About page (as on the original site)
  const toAbout = () => navigate('/about');

  return (
    <div className="max-768:overflow-x-hidden">
      {isMobile ? <MobileReceptionistHero onDemo={toAbout} /> : <ReceptionistHero onDemo={toAbout} />}
      <HowItWorksSteps />
      <TrialBand onDemo={toAbout} />
      {isMobile ? <MobileWhyReceptionist /> : <WhyReceptionist />}
      <RegistrationStats />
      <CtaBanner
        label="Receptionist CTA"
        eyebrow="Free Trial"
        actionsClassName="max-768:flex-col max-768:gap-3"
        title="Your front desk deserves a better first 60 seconds."
        text="Join hospitals and clinics across India who have eliminated registration bottlenecks with ANVIQ AI Receptionist."
        actions={
          <>
            <CtaButton onClick={openSignupTab}>Start Free Trial</CtaButton>
            <CtaSecondaryButton onClick={() => navigate('/pricing')}>Request a Demo</CtaSecondaryButton>
          </>
        }
      />
    </div>
  );
}
