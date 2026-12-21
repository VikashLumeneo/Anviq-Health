import { useIsMobile } from '../../hooks/useIsMobile';
import MobileTrustStrip from '../mobile/MobileTrustStrip';
/** Dark strip with a big statement, a paragraph and chips (Scribe, Rx …) */
function DesktopTrustStrip({ title, heading, text, chips }) {
  return (
    <section className="relative overflow-hidden border-y border-white/[.08] bg-onyx px-6 py-[70px] max-768:px-5 max-768:py-[55px] after:pointer-events-none after:absolute after:inset-0 after:bg-[linear-gradient(120deg,transparent_0%,rgba(255,255,255,.04)_30%,transparent_31%)] after:content-['']">
      <div className="relative z-[2] m-auto text-center">
        <h2 className="mb-[18px] text-[40px] font-bold leading-[1.15] text-white max-768:text-[2rem]">{title}</h2>
        {heading && <h2 className="mb-8 text-[1.5rem] font-bold text-white">{heading}</h2>}
        <p className="mx-auto mb-[30px] max-w-[960px] text-[1.05rem] leading-[1.8] text-white/[.72] max-768:text-[.95rem]">{text}</p>
        <div className="flex flex-wrap items-center justify-center gap-3 max-768:flex-col">
          {chips.map((c) => (
            <div
              key={c}
              className="flex items-center gap-2 rounded-btn border border-white/10 bg-white/[.06] py-2.5 pl-[26px] pr-[18px] text-[.92rem] font-medium text-white transition-all duration-[250ms] hover:-translate-y-0.5 hover:border-white/[.18] hover:bg-white/10 max-768:w-full max-768:max-w-[320px] max-768:justify-center"
            >
              <span>{c}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Phones get MobileTrustStrip; tablets and desktops get the layout above */
export default function TrustStrip(props) {
  const isMobile = useIsMobile();
  return isMobile ? <MobileTrustStrip {...props} /> : <DesktopTrustStrip {...props} />;
}
