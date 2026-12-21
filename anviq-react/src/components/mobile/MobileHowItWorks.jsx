import SwipeRow from './SwipeRow';
import { MobileHeader, MobileSection } from './MobileSection';
import { useInView } from '../../hooks/useInView';
import { cn } from '../../lib/cn';

const NUMBER_BG = ['bg-muted', 'bg-primary', 'bg-primary-on-dark'];

/** "How it works" for phones: the 3 step cards swipe sideways (animations start when the section is visible) */
export default function MobileHowItWorks({ title, subtitle, steps }) {
  const [ref, inView] = useInView();

  return (
    <MobileSection className="bg-onyx">
      <div ref={ref}>
        <MobileHeader dark title={title} text={subtitle} />
        <SwipeRow label={title} dark itemClassName="w-[88%]">
          {steps.map((step, i) => (
            <div key={step.label} className="flex h-full flex-col rounded-lg border border-white/[.14] bg-[linear-gradient(160deg,rgba(255,255,255,.10),rgba(255,255,255,.03))] p-5">
              <div className="mb-4 flex items-center justify-between">
                <span className={cn('grid h-10 w-10 place-items-center rounded-full text-[1.15rem] font-extrabold text-white', NUMBER_BG[i])}>{i + 1}</span>
                <span className="flex items-center gap-1.5 rounded-btn border border-white/[.14] bg-white/[.08] px-2.5 py-1 text-[.72rem] font-bold text-white">
                  <i className={cn('bi', step.timeIcon, 'text-primary-on-dark')} aria-hidden="true" /> {step.time}
                </span>
              </div>
              <div className="relative mb-4 flex h-[140px] flex-col justify-center gap-2.5 rounded-md border border-white/[.08] bg-onyx/45 px-4 py-3" aria-hidden="true">
                {step.visual(inView)}
              </div>
              <div className="mb-1.5 text-[.78rem] font-bold uppercase tracking-[.15em] text-primary-on-dark">{step.label}</div>
              <h3 className="mb-2 text-[1.2rem] font-bold leading-[1.25] text-white">{step.title}</h3>
              <p className="text-[.9rem] leading-[1.65] text-white/75">{step.text}</p>
            </div>
          ))}
        </SwipeRow>
      </div>
    </MobileSection>
  );
}
