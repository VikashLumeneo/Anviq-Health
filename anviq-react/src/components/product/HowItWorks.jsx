import { useIsMobile } from '../../hooks/useIsMobile';
import MobileHowItWorks from '../mobile/MobileHowItWorks';
import Container from '../ui/Container';
import { useInView } from '../../hooks/useInView';
import { cn } from '../../lib/cn';

const NUMBER_BG = ['bg-muted', 'bg-primary', 'bg-primary-on-dark'];

function StepCard({ step, index, inView }) {
  return (
    <div
      className={cn(
        'group relative flex flex-col overflow-hidden rounded-lg border border-white/[.14] bg-[linear-gradient(160deg,rgba(255,255,255,.10),rgba(255,255,255,.03))] px-7 pb-8 pt-7',
        'transition-[opacity,transform,border-color] duration-[600ms,500ms,300ms] hover:-translate-y-2 hover:border-primary-on-dark/45 hover:![transition-delay:0s] max-1100:p-6',
        // glass shine that sweeps across on hover
        "after:pointer-events-none after:absolute after:-left-[80%] after:top-0 after:h-full after:w-1/2 after:skew-x-[-18deg] after:bg-[linear-gradient(105deg,transparent,rgba(255,255,255,.14),transparent)] after:content-[''] hover:after:left-[130%] hover:after:transition-[left] hover:after:duration-[900ms]",
        inView ? 'opacity-100' : 'translate-y-[26px] opacity-0',
      )}
      style={inView ? { transitionDelay: `${index * 0.15}s, ${index * 0.15}s, 0s` } : undefined}
    >
      <div className="mb-5 flex items-center justify-between">
        <div className={cn('flex h-12 w-12 items-center justify-center rounded-full text-[1.4rem] font-extrabold text-white transition-all duration-300 group-hover:scale-[1.08]', NUMBER_BG[index])}>
          {index + 1}
        </div>
        <span className="flex items-center gap-1.5 rounded-btn border border-white/[.14] bg-white/[.08] px-3 py-[5px] text-[.78rem] font-bold text-white">
          <i className={cn('bi', step.timeIcon, 'text-primary-on-dark')} aria-hidden="true" /> {step.time}
        </span>
      </div>

      <div className="relative mb-[22px] flex h-[156px] flex-col justify-center gap-2.5 rounded-lg border border-white/[.08] bg-onyx/45 px-[18px] py-4" aria-hidden="true">
        {step.visual(inView)}
      </div>

      <div className="mb-2.5 text-[.98rem] font-bold uppercase tracking-[.15em] text-primary-on-dark">{step.label}</div>
      <h3 className="mb-2.5 text-[1.45rem] font-bold leading-[1.2] text-white group-hover:text-primary max-768:text-[1.3rem]">{step.title}</h3>
      <p className="text-[.98rem] leading-[1.75] text-white/75 transition-all duration-300 group-hover:text-white">{step.text}</p>
    </div>
  );
}

/**
 * Dark "How ANVIQ … works" section with 3 animated step cards and a progress line.
 * steps: [{ label, title, text, time, timeIcon, visual: (inView) => JSX }]
 */
function DesktopHowItWorks({ title, subtitle, steps }) {
  const [ref, inView] = useInView();

  return (
    <section ref={ref} className="relative overflow-hidden bg-onyx pb-[110px] pt-[100px] max-768:py-[70px]">
      <Container>
        <div className="relative z-[2] mb-11 text-center">
          <h2 className="text-[clamp(2rem,4vw,2.8rem)] font-bold leading-[1.2] text-white">{title}</h2>
          <p className="mx-auto mt-3.5 max-w-[620px] text-[1.05rem] leading-[1.6] text-white/[.72]">{subtitle}</p>
        </div>

        {/* progress line */}
        <div className="relative z-[2] mx-[16.66%] mb-[34px] h-[3px] rounded-[3px] bg-white/[.12] max-1100:hidden" aria-hidden="true">
          <span
            className={cn(
              'absolute inset-y-0 left-0 rounded-[inherit] bg-[linear-gradient(90deg,#726E6A,var(--color-action-primary),var(--color-on-dark-accent))] transition-[width] delay-200 duration-[1600ms] ease-[cubic-bezier(.6,0,.2,1)]',
              inView ? 'w-full' : 'w-0',
            )}
          />
          <span className={cn('absolute left-0 top-1/2 -ml-1.5 -mt-1.5 h-3 w-3 rounded-full bg-white opacity-0', inView && 'animate-sf-dot')} />
        </div>

        <div className="relative z-[2] grid grid-cols-3 gap-6 max-1100:mx-auto max-1100:max-w-[560px] max-1100:grid-cols-1 max-1100:gap-5">
          {steps.map((s, i) => <StepCard key={s.label} step={s} index={i} inView={inView} />)}
        </div>
      </Container>
    </section>
  );
}

/** Phones get MobileHowItWorks; tablets and desktops get the layout above */
export default function HowItWorks(props) {
  const isMobile = useIsMobile();
  return isMobile ? <MobileHowItWorks {...props} /> : <DesktopHowItWorks {...props} />;
}
