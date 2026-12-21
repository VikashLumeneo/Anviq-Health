import ProductHero from '../components/product/ProductHero';
import HowItWorks from '../components/product/HowItWorks';
import TrustStrip from '../components/product/TrustStrip';
import { ScribeMock } from '../components/product/mocks';
import { DocVisual, RecordVisual, SendVisual } from '../components/product/StepVisuals';
import Section from '../components/ui/Section';
import SectionHeader from '../components/ui/SectionHeader';
import InfoCard from '../components/ui/InfoCard';
import Button from '../components/ui/Button';
import CtaBanner, { CtaButton, CtaSecondaryButton } from '../components/ui/CtaBanner';
import { openSignupTab } from '../lib/constants';
import { useNavigate } from 'react-router-dom';
import { SCRIBE_FEATURES, SCRIBE_INTRO } from '../data/scribe';

const STEPS = [
  {
    label: 'RECORD',
    title: 'Record the consultation',
    text: 'Open ANVIQ and tap Record. Consult exactly as you normally would. ANVIQ listens in the background across 10+ Indian languages. No typing, no interruption.',
    time: 'Live',
    timeIcon: 'bi-mic-fill',
    visual: () => <RecordVisual />,
  },
  {
    label: 'REVIEW',
    title: 'Review the generated document',
    text: 'The moment the visit ends, ANVIQ generates the complete SOAP note and prescription with drug interactions flagged, referrals, investigations, and follow-up instructions. Review and edit anything in seconds.',
    time: 'Seconds',
    timeIcon: 'bi-stars',
    visual: (play) => <DocVisual play={play} rows={[{ tag: 'S', width: '82%' }, { tag: 'O', width: '64%' }, { tag: 'A', width: '74%' }, { tag: 'P', width: '56%' }]} />,
  },
  {
    label: 'SEND',
    title: 'Send to the patient',
    text: "One tap sends the complete document to the patient via SMS or WhatsApp. They have everything they need on their phone before they've left the clinic.",
    time: 'One tap',
    timeIcon: 'bi-hand-index-thumb-fill',
    visual: (play) => <SendVisual play={play} icon="bi-file-earmark-medical-fill" text="Your visit summary & prescription" />,
  },
];

export default function Scribe() {
  const navigate = useNavigate();
  return (
    <>
      <ProductHero
        badge="✦ Available Now · Free Trial"
        title="Everything you write on the Rx slip today. Generated automatically from the consultation."
        subtitle="Record the visit. ANVIQ generates prescriptions, referrals, and follow-up instructions ready to review and send before the patient leaves the room."
        actions={<Button size="lg" onClick={openSignupTab}>Start Free 14-Day Trial</Button>}
        trust={['No credit card', 'DPDP Compliant', '10+ Indian Languages']}
        visual={<ScribeMock />}
      />

      <Section>
        <SectionHeader title="You're already doing the hard part." titleClassName="min-769:whitespace-nowrap" />
        <div className="grid grid-cols-3 gap-7 max-768:grid-cols-1">
          {SCRIBE_INTRO.map((c) => <InfoCard key={c.title} {...c} />)}
        </div>
      </Section>

      <HowItWorks
        title="How ANVIQ Scribe works"
        subtitle="From conversation to patient's phone, without typing a single line."
        steps={STEPS}
      />

      <Section>
        <SectionHeader title="What Changes When You Record Every Visit" />
        <div className="grid grid-cols-3 gap-7 max-768:grid-cols-1">
          {SCRIBE_FEATURES.map((c) => <InfoCard key={c.title} {...c} />)}
        </div>
      </Section>

      <TrustStrip
        title="For Clinic Owners & Administrators"
        heading="Every recorded visit results in structured data."
        text="Over time, ANVIQ builds a clear picture of the patients you serve: demographics, common conditions, prescribing patterns, and follow-up rates. The foundation for designing better programs, identifying community health needs, and making decisions based on evidence rather than instinct."
        chips={['Patient Demographics', 'Community Health Insights', 'Program Design']}
      />

      <CtaBanner
        title="The consultation was always the most important part. Now everything that follows is taken care of."
        text="Start Free 14-Day Trial · No credit card required · Set up in under 48 hours"
        actions={
          <>
            <CtaButton onClick={openSignupTab}>Start Free Trial</CtaButton>
            <CtaSecondaryButton onClick={() => navigate('/pricing')}>View Plans</CtaSecondaryButton>
          </>
        }
      />
    </>
  );
}
