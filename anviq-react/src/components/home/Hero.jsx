import Button from '../ui/Button';
import { openSignupTab } from '../../lib/constants';

const TRUST = ['DPDP Compliant', 'EHR Integrated', 'No credit card required'];

export default function Hero() {
  return (
    <section
      className="relative flex min-h-[75vh] items-center justify-center overflow-hidden bg-onyx text-center max-768:min-h-[80vh]"
      aria-label="Hero section"
    >
      <div className="mx-auto w-full max-w-[1400px] px-6">
        <div className="relative z-[1] mx-auto flex w-full max-w-[900px] animate-fade-in-up flex-col items-center pb-10 pt-[100px]">
          <div className="mb-6 flex items-center gap-2.5 rounded-tag border border-secondary/35 bg-secondary/[.16] px-3.5 py-1.5 text-[.8125rem] font-bold uppercase tracking-[.04em] text-secondary-on-dark">
            <span className="flex h-2 w-2 animate-blink-dot items-center justify-center rounded-full bg-primary text-[10px] leading-none text-primary">
              ●
            </span>
            AI Clinical Intelligence Platform
          </div>

          <h1 className="mb-[18px] max-w-[900px] text-display-1 font-black leading-[1.25] text-white max-768:text-[clamp(2.5rem,12vw,4rem)]">
            The Future of
            <br />
            <span className="text-primary-on-dark">Clinical Care</span>
            <br />
            Is Intelligent
          </h1>

          <p className="mx-auto max-w-[700px] text-[1.1rem] leading-[1.7] text-white/[.72] max-768:max-w-full">
            ANVIQ builds AI-native tools that eliminate documentation burden, accelerate diagnosis, and put physicians
            back in control of care.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 max-768:w-full max-480:flex-col max-480:items-stretch">
            <Button size="lg" onClick={openSignupTab} className="max-768:w-full">
              Start Free Trial ➟
            </Button>
          </div>

          <div className="mt-9 flex flex-wrap justify-center gap-6 max-768:gap-3.5">
            {TRUST.map((item) => (
              <div key={item} className="flex items-center gap-2 text-[.8125rem] font-semibold text-white/55">
                <span className="inline-grid h-5 w-5 flex-[0_0_20px] place-items-center rounded-full bg-secondary text-[11px] font-extrabold leading-none text-white">
                  ✓
                </span>
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
