import Button from '../../ui/Button';
import { openSignupTab } from '../../../lib/constants';

const TRUST = ['DPDP Compliant', 'EHR Integrated', 'No credit card'];

/** Compact hero for phones: smaller title, full-width button, trust points on one line */
export default function MobileHero() {
  return (
    <section className="bg-onyx px-5 pb-12 pt-[104px] text-center" aria-label="Hero section">
      <div className="animate-fade-in-up">
        <div className="mb-5 inline-flex items-center gap-2 rounded-tag border border-secondary/35 bg-secondary/[.16] px-3 py-1.5 text-[.7rem] font-bold uppercase tracking-[.04em] text-secondary-on-dark">
          <span className="h-1.5 w-1.5 animate-blink-dot rounded-full bg-primary" />
          AI Clinical Intelligence Platform
        </div>

        <h1 className="mb-4 text-[2.35rem] font-black leading-[1.15] text-white">
          The Future of <span className="text-primary-on-dark">Clinical Care</span> Is Intelligent
        </h1>

        <p className="text-[1rem] leading-[1.6] text-white/[.72]">
          AI-native tools that end documentation burden, speed up diagnosis and put physicians back in control of care.
        </p>

        <Button size="lg" onClick={openSignupTab} className="mt-6 w-full">
          Start Free Trial ➟
        </Button>

        <div className="mt-5 flex flex-wrap justify-center gap-x-4 gap-y-2">
          {TRUST.map((item) => (
            <span key={item} className="flex items-center gap-1.5 text-[.75rem] font-semibold text-white/55">
              <span className="grid h-4 w-4 place-items-center rounded-full bg-secondary text-[9px] font-extrabold text-white">✓</span>
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
