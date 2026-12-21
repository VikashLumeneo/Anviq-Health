import { MobileHeader, MobileSection } from '../../mobile/MobileSection';
import { TRUST_BADGES, TRUST_STATS } from '../../../data/home';

/** Trust section on phones: the 3 stats side by side, badges as a 2-column grid */
export default function MobileTrust() {
  return (
    <MobileSection className="bg-onyx">
      <MobileHeader
        dark
        eyebrow="Built for India"
        title={<><span className="text-primary">Trusted.</span> Compliant. Proven.</>}
        text="Built for Indian healthcare: DPDP-compliant, designed for Indian patients and physicians."
      />
      <div className="grid grid-cols-3 gap-2.5">
        {TRUST_STATS.map((s) => (
          <div key={s.value} className="rounded-md border border-white/[.14] bg-white/[.06] px-2 py-4 text-center">
            <div className="text-[1.6rem] font-black leading-none text-white">{s.value}</div>
            <div className="mt-2 text-[.72rem] font-semibold leading-[1.35] text-white/65">{s.label}</div>
          </div>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2.5">
        {TRUST_BADGES.map((b) => (
          <div key={b} className="flex items-center gap-2 rounded-btn border border-white/[.14] bg-white/[.06] px-3 py-2.5 text-[.8rem] font-bold text-white/90">
            <span className="text-[.75rem] text-secondary-on-dark">✓</span> {b}
          </div>
        ))}
      </div>
    </MobileSection>
  );
}
