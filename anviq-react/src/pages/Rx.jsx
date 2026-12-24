import ProductHero from '../components/product/ProductHero';
import HowItWorks from '../components/product/HowItWorks';
import TrustStrip from '../components/product/TrustStrip';
import { RxMock } from '../components/product/mocks';
import { DocVisual, SendVisual, TalkVisual } from '../components/product/StepVisuals';
import Section from '../components/ui/Section';
import CardGridSection from '../components/ui/CardGridSection';
import Button from '../components/ui/Button';
import CtaBanner from '../components/ui/CtaBanner';
import { openSignupTab } from '../lib/constants';
import { RX_FEATURES, RX_POINTS } from '../data/rx';
import { MobileSection } from '../components/mobile/MobileSection';
import { useIsMobile } from '../hooks/useIsMobile';

const STEPS = [
  {
    label: 'CONSULT',
    title: 'Consult normally',
    text: 'ANVIQ Scribe listens in the background while you see your patient, across 10+ Indian languages. No typing, no interruption.',
    time: 'Live',
    timeIcon: 'bi-mic-fill',
    visual: (play) => <TalkVisual play={play} />,
  },
  {
    label: 'REVIEW',
    title: 'Review the complete document.',
    text: 'The moment the recording stops, ANVIQ generates the full patient document, prescriptions, flagged drug interactions, referrals, investigations, and follow-up instructions. All sourced from the consultation. Review and edit anything in seconds.',
    time: 'Seconds',
    timeIcon: 'bi-stars',
    visual: (play) => <DocVisual play={play} rows={[{ tag: 'Rx', width: '78%' }, { tag: 'Rx', width: '62%' }, { tag: 'Lab', width: '54%' }, { tag: 'F/U', width: '44%' }]} />,
  },
  {
    label: 'SEND',
    title: 'Send to the patient',
    text: 'One tap. The complete document is delivered to the patient via SMS or WhatsApp, ready to show at the pharmacy, lab, or imaging centre.',
    time: 'One tap',
    timeIcon: 'bi-hand-index-thumb-fill',
    visual: (play) => <SendVisual play={play} icon="bi-capsule" text="Your prescription, ready for the pharmacy" />,
  },
];

const INTRO_TITLE = 'Your expertise is what the patient came for. Everything else should take care of itself.';

function Intro() {
  return (
    <Section className="bg-fade">
      <div className="grid grid-cols-[1.1fr_.9fr] items-center gap-[60px] max-992:grid-cols-1 max-992:gap-10">
        <div className="max-992:order-2">
          <h2 className="text-heading-1">{INTRO_TITLE}</h2>
          <div className="mt-8 flex flex-col gap-6">
            {RX_POINTS.map((p) => (
              <div key={p} className="flex items-start gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-white">✓</span>
                <p className="text-base leading-[1.8] text-muted">{p}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative flex items-center justify-center max-1024:max-w-[520px] max-992:order-1 max-992:m-auto">
          <img src="/assets/ANVIQ Rx graphic teal.svg" alt="ANVIQ Rx" className="h-auto w-full" />
        </div>
      </div>
    </Section>
  );
}

/** Phone version: smaller title, compact checklist, graphic below */
function MobileIntro() {
  return (
    <MobileSection className="bg-fade">
      <h2 className="text-[1.6rem] font-extrabold leading-[1.22] text-ink">{INTRO_TITLE}</h2>
      <div className="mt-6 flex flex-col gap-4">
        {RX_POINTS.map((p) => (
          <div key={p} className="flex items-start gap-3">
            <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary text-[.75rem] font-bold text-white">✓</span>
            <p className="text-[.92rem] leading-[1.65] text-muted">{p}</p>
          </div>
        ))}
      </div>
      <img src="/assets/ANVIQ Rx graphic teal.svg" alt="ANVIQ Rx" className="mt-8 h-auto w-full" />
    </MobileSection>
  );
}

export default function Rx() {
  const isMobile = useIsMobile();
  return (
    <>
      <ProductHero
        badge="✦ Electronic Prescriptions"
        title={<>Every patients.<br />Zero prescriptions to write.</>}
        subtitle="ANVIQ listens, generates, and sends. You just review and approve."
        actions={<Button size="lg" onClick={openSignupTab}>Start Free Trial ➟</Button>}
        trust={['Start Free 14-Day Trial', 'No credit card', 'MoH Compliant', 'PDF + WhatsApp + SMS']}
        visual={<RxMock />}
      />

      {isMobile ? <MobileIntro /> : <Intro />}

      <HowItWorks
        title="How ANVIQ Rx works"
        subtitle="From consultation to a pharmacy-ready prescription on the patient's phone."
        steps={STEPS}
      />

      <CardGridSection title="What's Inside Every ANVIQ Rx Document" cards={RX_FEATURES} />

      <TrustStrip
        title="Built for Indian healthcare. Backed by evidence."
        text="Every ANVIQ Rx is physician-approved before delivery. Our AI provides the structure, the completeness, and the safety checks — the clinician makes every clinical decision."
        chips={['DPDP Compliant', 'MoH Rx Guidelines', 'Physician in the loop', 'Privacy by Design']}
      />

      <CtaBanner
        title="Every patient leaves with everything they need. Every time. Without you writing a single word."
        text="14-day free trial. No credit card required. Set up in under 48 hours."
      />
    </>
  );
}
