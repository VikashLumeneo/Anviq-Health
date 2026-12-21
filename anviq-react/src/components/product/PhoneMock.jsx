/**
 * Building blocks for the animated "phone" in the product heroes.
 *   <PhoneMock title="Live Consultation" meta="04:12" live> …rows… <PmButton>Review & Send</PmButton></PhoneMock>
 */
import { cn } from '../../lib/cn';

/** Delay for the staggered appear animation (rows 1–6) */
const appearDelay = (n) => ({ animationDelay: `${0.5 + (n - 1) * 0.4}s` });

/** Wraps a row so it fades/slides in. step = 1…6 */
export function Appear({ step, as: Tag = 'div', className, children }) {
  return (
    <Tag className={cn('animate-pm-in', className)} style={appearDelay(step)}>
      {children}
    </Tag>
  );
}

/** Frosted, slightly tilted phone frame */
export default function PhoneMock({ title, meta, live, children }) {
  return (
    <div className="relative z-[1] w-[320px] max-w-full animate-ph-tilt rounded-lg border border-white/[.28] bg-white/10 p-2 text-left [transform-style:preserve-3d] max-1024:w-[310px] max-900:animate-pm-float max-520:w-full max-520:max-w-[320px] after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:bg-[linear-gradient(125deg,rgba(255,255,255,.22)_0%,transparent_28%,transparent_70%,rgba(255,255,255,.08)_100%)] after:content-['']">
      <div className="flex flex-col overflow-hidden rounded-lg bg-onyx/35">
        <div className="flex items-center gap-[9px] border-b border-white/[.12] bg-onyx/75 px-4 py-[13px] text-[.85rem] font-bold text-white">
          <span className={cn('h-[9px] w-[9px] flex-none rounded-full', live ? 'animate-pm-blink bg-primary' : 'bg-primary-on-dark')} />
          {title}
          {meta && <em className="ml-auto text-xs font-bold not-italic text-primary-on-dark">{meta}</em>}
        </div>
        <div className="flex flex-1 flex-col gap-2 p-[13px]">{children}</div>
      </div>
    </div>
  );
}

/** Primary button at the bottom of the phone */
export function PmButton({ children }) {
  return (
    <div className="mt-1 rounded-btn bg-primary p-[11px] text-center text-[.88rem] font-extrabold text-white">{children}</div>
  );
}

/** Glass row (patient, medicine, finding …) */
export function PmRow({ className, children }) {
  return (
    <div className={cn('flex items-center gap-2.5 rounded-sm border border-white/[.16] bg-white/[.09] px-[11px] py-[7px] text-white', className)}>
      {children}
    </div>
  );
}

/** Title + small line used inside rows */
export function PmText({ title, sub }) {
  return (
    <div>
      <strong className="block text-[.8rem] text-white">{title}</strong>
      <small className="mt-px block text-[.67rem] text-white/[.66]">{sub}</small>
    </div>
  );
}

/** Animated audio bars. nth-child timing from the original: every 3rd / 3n+1 bar offset, every 4th faster. */
export function Waveform({ bars = 16, className, barClassName, fast = '.85s', extra }) {
  return (
    <div className={cn('flex items-center gap-1', className)}>
      {Array.from({ length: bars }, (_, i) => {
        const n = i + 1;
        const style = {};
        if (n % 3 === 0) style.animationDelay = '-.3s';
        if (n % 3 === 1) style.animationDelay = '-.6s';
        if (n % 4 === 0) style.animationDuration = fast;
        if (extra) Object.assign(style, extra(n));
        return (
          <b
            key={n}
            style={style}
            className={cn('h-[30%] flex-1 animate-wave rounded-[3px] bg-[linear-gradient(180deg,var(--color-on-dark-accent),#726E6A)]', barClassName)}
          />
        );
      })}
    </div>
  );
}
