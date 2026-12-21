import Container from '../ui/Container';
import Button from '../ui/Button';
import { openSignupTab } from '../../lib/constants';

/** Dark "See it live in your clinic" band */
export default function TrialBand({ onDemo }) {
  return (
    <section className="bg-onyx px-6 py-[42px] max-768:px-4 max-768:py-[45px]">
      <Container className="max-768:px-4">
        <div className="mx-auto max-w-[680px] text-center">
          <div className="mb-3 inline-block rounded-btn border border-white/15 bg-white/[.12] px-3.5 py-1.5 text-[12px] font-bold uppercase tracking-[.08em] text-primary-on-dark">
            Free Trial
          </div>
          <h2 className="mb-3.5 text-[clamp(24px,3vw,34px)] font-extrabold leading-[1.2] text-white max-768:text-[1.5rem] max-768:leading-[1.25]">
            See it live in your clinic. Free for 14 days.
          </h2>
          <p className="mb-7 text-[16px] leading-[1.7] text-white/75 max-768:mb-5 max-768:text-[.9rem]">
            No credit card required. Set up in under 48 hours. Full access from day one.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3.5 max-768:w-full max-768:flex-col max-768:gap-3">
            <Button size="lg" onClick={openSignupTab} className="max-768:w-full">Start Free Trial ➟</Button>
            <Button size="lg" variant="ghost" onClick={onDemo} className="max-768:w-full">Request a Demo</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
