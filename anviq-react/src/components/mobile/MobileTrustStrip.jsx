import { MobileSection } from './MobileSection';

/** Dark statement strip for phones: smaller type, chips wrap instead of stacking full width */
export default function MobileTrustStrip({ title, heading, text, chips }) {
  return (
    <MobileSection className="border-y border-white/[.08] bg-onyx py-12">
      <h2 className="text-[1.6rem] font-bold leading-[1.2] text-white">{title}</h2>
      {heading && <h3 className="mt-3 text-[1.1rem] font-bold leading-[1.35] text-white/90">{heading}</h3>}
      <p className="mt-3 text-[.92rem] leading-[1.7] text-white/70">{text}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {chips.map((c) => (
          <span key={c} className="flex items-center gap-1.5 rounded-btn border border-white/10 bg-white/[.06] px-3 py-2 text-[.8rem] font-semibold text-white">
            <span className="text-[.7rem] text-secondary-on-dark">✓</span> {c}
          </span>
        ))}
      </div>
    </MobileSection>
  );
}
