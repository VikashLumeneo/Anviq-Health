import ProductHero from '../components/product/ProductHero';
import { RadiologyMock } from '../components/product/mocks';
import Capabilities from '../components/radiology/Capabilities';
import SampleReport from '../components/radiology/SampleReport';
import Modalities from '../components/radiology/Modalities';
import MobileCardRow from '../components/mobile/MobileCardRow';
import MobileSampleReport from '../components/radiology/mobile/MobileSampleReport';
import MobileModalities from '../components/radiology/mobile/MobileModalities';
import Button from '../components/ui/Button';
import { useIsMobile } from '../hooks/useIsMobile';
import { CAPABILITIES } from '../data/radiology';
import CtaBanner, { CtaButton, CtaSecondaryButton } from '../components/ui/CtaBanner';
import { useUi } from '../context/UiContext';
import { useNavigate } from 'react-router-dom';

export default function Radiology() {
  const { openSignup } = useUi();
  const isMobile = useIsMobile();
  const navigate = useNavigate();
  const requestAccess = () => openSignup('ANVIQ Radiologist');

  return (
    <>
      <ProductHero
        badge="✦ Available Now · Early Access"
        title={<>AI-Powered Diagnostic<br /><span>Imaging Intelligence</span></>}
        subtitle="ANVIQ Radiologist applies deep learning to CT, X-ray, and MRI studies, surfacing findings in minutes, auto-generating structured reports, and flagging abnormal results before they're missed."
        actions={<Button size="lg" onClick={requestAccess}>Request Early Access</Button>}
        trust={['Structured Reports', 'Abnormal Finding Alerts', 'CT, X-ray & MRI Analysis']}
        visual={<RadiologyMock />}
        containerClassName="max-768:px-[18px] max-480:px-[18px]"
        titleClassName="max-768:text-[2rem] max-768:leading-[1.2] max-520:text-[2rem]"
        subtitleClassName="max-768:text-[15px] max-768:text-center"
        trustClassName="max-768:gap-3"
      />
      {isMobile ? (
        <>
          <MobileCardRow eyebrow="Capabilities" title="The AI second opinion radiologists trust" cards={CAPABILITIES} />
          <MobileSampleReport />
          <MobileModalities />
        </>
      ) : (
        <>
          <Capabilities />
          <SampleReport />
          <Modalities />
        </>
      )}
      <CtaBanner
        title="Catch more. Report faster. Reduce risk."
        text="Join radiology departments already using ANVIQ for first-pass triage and report assistance."
        boxClassName="max-768:px-[18px] max-768:py-0"
        textClassName="max-768:text-[15px]"
        actions={
          <>
            <CtaButton onClick={requestAccess}>Request Early Access</CtaButton>
            <CtaSecondaryButton onClick={() => navigate('/pricing')}>View Plans</CtaSecondaryButton>
          </>
        }
      />
    </>
  );
}
