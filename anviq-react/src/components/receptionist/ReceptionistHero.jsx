import Container from '../ui/Container';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import { ReceptionistMock } from '../product/mocks';
import { openSignupTab } from '../../lib/constants';
import { HERO_TRUST } from '../../data/receptionist';

/** Receptionist hero (own layout: larger text column, two buttons, 2×2 trust list) */
export default function ReceptionistHero({ onDemo }) {
  return (
    <section
      className="relative flex min-h-[72vh] items-center justify-center overflow-hidden bg-onyx pb-[74px] pt-[130px] text-center min-992:min-h-0 min-992:items-start min-992:pb-[72px] min-992:pt-32 max-768:min-h-0 max-768:pb-10 max-768:pt-[165px]"
      aria-label="ANVIQ Receptionist hero"
    >
      <Container className="max-768:px-4">
        <div className="relative z-[2] grid w-full grid-cols-[1.05fr_.95fr] items-start gap-[72px] text-left max-1200:gap-[50px] max-992:grid-cols-1 max-768:gap-7 max-768:text-center">
          <div className="max-w-[620px] animate-fade-in-up text-left min-992:pt-6 max-992:max-w-full max-768:flex max-768:flex-col max-768:items-center max-768:text-center">
            <Badge className="max-768:mb-4 max-768:mt-2.5">✦ Patient Registration · Powered by AI</Badge>

            <h1 className="text-[clamp(1.9rem,4vw,3rem)] font-extrabold leading-[1.1] text-white min-901:leading-[1.04] min-992:mb-[18px] max-768:mb-4 max-768:mt-2.5 max-768:text-center max-768:text-[clamp(2rem,7.5vw,2.7rem)] max-768:leading-[1.15] before:mr-[.18em] before:inline-block before:animate-ph-spark before:text-[.8em] before:text-primary before:content-['✦']">
              {' '}
              Register walk-in patients <span>in seconds.</span>
            </h1>

            <p className="mb-[34px] max-w-[620px] text-[1.08rem] leading-[1.78] text-white/[.78] max-768:mb-6 max-768:text-center max-768:text-[.95rem] max-768:leading-[1.6]">
              One photo of the patient’s Aadhaar card, ABHA card, or License. No forms. No manual entry. Patient registered in
              your HIS/EMR and added to the queue before the next patient steps forward.
            </p>

            <div className="mb-[34px] flex flex-wrap justify-start gap-4 max-768:mb-6 max-768:w-full max-768:flex-col max-768:justify-center max-768:gap-3">
              <Button size="lg" onClick={openSignupTab} className="max-768:w-full">
                Start Free Trial ➟
              </Button>
              <Button
                size="lg"
                variant="ghost"
                onClick={onDemo}
                className="border-white/25 bg-white/5 hover:bg-white/[.12] max-768:w-full"
              >
                Request a Demo
              </Button>
            </div>

            <div className="grid grid-cols-2 justify-items-start gap-x-[22px] gap-y-3.5 max-768:w-full max-768:grid-cols-1 max-768:justify-items-center max-768:gap-2.5">
              {HERO_TRUST.map((item) => (
                <div key={item} className="flex items-center justify-start gap-2.5 text-[.94rem] font-semibold text-white/[.86] max-768:justify-center max-768:text-[.88rem]">
                  <span className="inline-grid h-5 w-5 flex-[0_0_20px] place-items-center rounded-full bg-secondary text-[11px] font-extrabold leading-none text-white">
                    ✓
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="relative mt-7 flex justify-center [perspective:1400px]" aria-hidden="true">
            <ReceptionistMock />
          </div>
        </div>
      </Container>
    </section>
  );
}
