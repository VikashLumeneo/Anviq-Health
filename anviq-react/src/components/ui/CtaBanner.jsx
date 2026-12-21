import { useIsMobile } from '../../hooks/useIsMobile';
import MobileCtaBanner from '../mobile/MobileCtaBanner';
import Button from './Button';
import Eyebrow from './Eyebrow';
import { cn } from '../../lib/cn';
import { openSignupTab } from '../../lib/constants';

/**
 * Dark rounded call-to-action box at the bottom of pages.
 *   <CtaBanner title={<>Line one<br />Line two</>} text="…" />
 * Pass `actions` to replace the default "Start Free Trial" button.
 */
function DesktopCtaBanner({ title, text, actions, label = 'Call to action', eyebrow, boxClassName, textClassName, actionsClassName }) {
  return (
    <section className="relative overflow-hidden bg-white py-24 text-center max-768:py-14" aria-label={label}>
      <div className={cn('relative isolate z-[1] mx-auto w-[calc(100%-48px)] max-w-[1152px] overflow-hidden rounded-lg border border-white/[.08] bg-onyx px-14 pb-[72px] pt-[76px] max-768:w-[calc(100%-32px)] max-768:px-[22px] max-768:pb-12 max-768:pt-[52px]', boxClassName)}>
        {eyebrow && <Eyebrow tone="dark">{eyebrow}</Eyebrow>}
        <h2 className="mx-auto max-w-[880px] text-[clamp(1.9rem,3.6vw,3rem)] font-extrabold leading-[1.18] text-white">{title}</h2>
        {text && <p className={cn('mx-auto mt-[18px] max-w-[620px] text-body-lg text-white/[.76]', textClassName)}>{text}</p>}
        <div className={cn('mt-9 flex flex-wrap justify-center gap-3.5 max-768:w-full max-768:[&>*]:w-full max-480:flex-col max-480:items-stretch', actionsClassName)}>
          {actions || <CtaButton onClick={openSignupTab}>Start Free Trial</CtaButton>}
        </div>
      </div>
    </section>
  );
}

/** Primary CTA button with the animated ➥ arrow */
export function CtaButton({ children, ...props }) {
  return (
    <Button size="lg" className="group pr-5" {...props}>
      {children}
      <span className="text-[1.05rem] leading-none transition-transform duration-[250ms] group-hover:translate-x-[3px]">➥</span>
    </Button>
  );
}

/** Outline button for dark CTA boxes ("View Plans") */
export function CtaSecondaryButton({ children, ...props }) {
  return (
    <Button
      size="lg"
      variant="ghost"
      className="border-white/30 bg-white/[.08] hover:border-white hover:bg-white/[.16]"
      {...props}
    >
      {children}
    </Button>
  );
}

/** Phones get MobileCtaBanner; tablets and desktops get the layout above */
export default function CtaBanner(props) {
  const isMobile = useIsMobile();
  return isMobile ? <MobileCtaBanner {...props} /> : <DesktopCtaBanner {...props} />;
}
