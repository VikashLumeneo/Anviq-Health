import Section from '../ui/Section';
import Eyebrow from '../ui/Eyebrow';
import { TRUST_BADGES, TRUST_STATS } from '../../data/home';

export default function TrustSection() {
  return (
    <Section className="relative overflow-hidden bg-onyx">
      <div className="mx-auto -mt-[50px] mb-12 max-w-[680px] text-center">
        <Eyebrow tone="dark">Built for India</Eyebrow>
        <h2 className="m-auto max-w-[700px] text-heading-1 text-white">
          <span className="text-primary"> Trusted.</span> Compliant. Proven.
        </h2>
        <p className="mx-auto mt-[18px] max-w-[650px] text-body-lg text-white/[.72]">
          Built from the ground up for Indian healthcare. DPDP-compliant, designed for Indian patients and physicians.
        </p>
      </div>

      <div className="mb-[34px] grid grid-cols-3 gap-5 max-768:grid-cols-1">
        {TRUST_STATS.map((s) => (
          <div
            key={s.value}
            className="group relative cursor-pointer overflow-hidden rounded-lg border border-white/[.14] bg-white/[.06] px-5 py-7 text-center transition-all duration-[350ms] hover:-translate-y-2 hover:border-white/25 hover:bg-white/10 max-768:px-[18px] max-768:py-6 before:absolute before:inset-0 before:rounded-lg before:bg-[linear-gradient(135deg,color-mix(in_srgb,var(--color-on-dark-accent)_8%,transparent),transparent_60%)] before:opacity-0 before:transition-all before:duration-[350ms] before:content-[''] hover:before:opacity-100"
          >
            <div className="mb-2.5 text-[3rem] font-black leading-none text-white transition-all duration-[350ms] group-hover:scale-105 group-hover:text-primary max-768:text-[2.5rem]">
              {s.value}
            </div>
            <div className="text-[.95rem] font-semibold text-white/65">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        {TRUST_BADGES.map((b) => (
          <div
            key={b}
            className="flex cursor-pointer items-center gap-2 rounded-btn border border-white/[.14] bg-white/[.06] pl-[26px] pr-[18px] py-[11px] text-[.9rem] font-bold text-white/[.92] transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[.14]"
          >
            <span>{b}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}
