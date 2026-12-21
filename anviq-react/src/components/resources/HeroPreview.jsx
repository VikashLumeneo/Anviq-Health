import { useEffect, useState } from 'react';
import { PREPARING_WORDS } from '../../data/resources';
import { cn } from '../../lib/cn';

/** Floating glass cards in the Resources hero (placeholders, not real posts) */
const card =
  'absolute w-[260px] animate-rh-float rounded-lg border border-white/[.18] bg-[linear-gradient(150deg,#3A3839_0%,#242223_100%)] p-[18px] text-left ' +
  // mouse parallax: --mx / --my come from the hero, --d is the depth of each card
  '[translate:calc(var(--mx)*var(--d)*1px)_calc(var(--my)*var(--d)*1px)] transition-[translate] duration-[250ms] ease-out';

const Kind = ({ children }) => (
  <span className="mb-3.5 inline-block rounded-btn bg-white px-2.5 py-1 text-[.7rem] font-extrabold uppercase tracking-[.03em] text-onyx">{children}</span>
);

const Line = ({ className, style }) => <i className={cn('my-[9px] block h-[9px] rounded-btn bg-white/[.28]', className)} style={style} />;

function PreparingWord() {
  const [index, setIndex] = useState(0);
  const [out, setOut] = useState(false);

  useEffect(() => {
    let timeout;
    const id = setInterval(() => {
      setOut(true);
      timeout = setTimeout(() => {
        setIndex((i) => (i + 1) % PREPARING_WORDS.length);
        setOut(false);
      }, 300);
    }, 2200);
    return () => {
      clearInterval(id);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <b className={cn('inline-block min-w-[78px] text-primary-on-dark transition-[opacity,transform] duration-300', out && 'translate-y-1.5 opacity-0')}>
      {PREPARING_WORDS[index]}
    </b>
  );
}

export default function HeroPreview({ previewRef }) {
  return (
    <div ref={previewRef} className="relative h-[420px] [--mx:0] [--my:0] max-1024:mx-auto max-1024:h-[360px] max-1024:w-full max-1024:max-w-[520px] max-768:hidden" aria-hidden="true">
      <span className="absolute right-[6%] top-[6%] animate-rh-twinkle text-[16px] text-primary-on-dark">&#10022;</span>
      <span className="absolute bottom-[14%] right-[2%] animate-rh-twinkle text-[12px] text-primary-on-dark [animation-delay:-1s]">&#10022;</span>
      <span className="absolute -left-[2%] top-[44%] animate-rh-twinkle text-[20px] text-primary-on-dark [animation-delay:-2s]">&#10022;</span>

      {/* Guide: lines being written */}
      <div className={cn(card, 'left-[4%] top-0 z-[1] [--d:18]')}>
        <Kind>Guide</Kind>
        {[['w-[90%]', 0], ['w-[70%]', 0.35], ['w-1/2', 0.7]].map(([w, d]) => (
          <Line key={w} className={cn(w, 'origin-left animate-rh-write')} style={{ animationDelay: `${d}s` }} />
        ))}
        <div className="mt-3.5 flex items-center gap-2.5">
          <i className="h-[22px] w-[22px] rounded-full bg-primary-on-dark/80" />
          <Line className="m-0 w-[40%]" />
        </div>
      </div>

      {/* Webinar: play button, sound wave, progress */}
      <div className={cn(card, 'right-0 top-[30%] z-[2] [--d:30] [animation-delay:-2s]')}>
        <Kind>Webinar</Kind>
        <div className="relative mb-1.5 grid h-24 place-items-center overflow-hidden rounded-[14px] bg-[linear-gradient(135deg,rgba(20,19,20,.8),rgba(20,19,20,.6))]">
          <span className="absolute bottom-3 left-3.5 flex h-[22px] items-end gap-[3px]">
            {[0, 1, 2, 3, 4].map((i) => (
              <i key={i} className="h-full w-1 origin-bottom animate-rh-eq rounded-sm bg-primary-on-dark/80" style={{ animationDelay: `${-0.2 * i}s` }} />
            ))}
          </span>
          <span className="relative z-[1] grid h-10 w-10 place-items-center rounded-full bg-primary pl-[3px] text-[.85rem] text-white">&#9654;</span>
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-btn bg-white/[.18]">
          <i className="block h-full origin-left animate-rh-fill rounded-btn bg-primary-on-dark" />
        </div>
      </div>

      {/* Research: growing bars */}
      <div className={cn(card, 'bottom-[4%] left-0 z-[3] [--d:24] [animation-delay:-4s]')}>
        <Kind>Research</Kind>
        <div className="mb-1.5 flex h-20 items-end gap-2">
          {[0, 1, 2, 3, 4].map((i) => (
            <i
              key={i}
              className="h-full flex-1 origin-bottom animate-rh-grow rounded-[6px_6px_2px_2px] bg-[linear-gradient(180deg,var(--color-on-dark-accent),color-mix(in_srgb,var(--color-on-dark-accent)_35%,transparent))]"
              style={{ animationDelay: `${-0.6 * i}s` }}
            />
          ))}
        </div>
        <Line className="w-[60%]" />
      </div>

      <div className="absolute -bottom-3 right-[4%] z-[4] flex items-center gap-2 rounded-btn border border-white/[.22] bg-[#2A2829] px-3.5 py-2 text-[.8rem] font-semibold text-white/85">
        <span className="h-2 w-2 rounded-full bg-primary-on-dark" />
        Now preparing: <PreparingWord />
      </div>
    </div>
  );
}
