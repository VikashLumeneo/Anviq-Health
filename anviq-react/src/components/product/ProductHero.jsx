import { useIsMobile } from '../../hooks/useIsMobile';
import MobileProductHero from '../mobile/MobileProductHero';
import Container from '../ui/Container';
import Badge from '../ui/Badge';
import { cn } from '../../lib/cn';

/**
 * Dark product hero: text on the left, phone mock on the right (stacks on tablet/phone).
 * Used by Scribe, Rx and Radiologist.
 */
function DesktopProductHero({
  badge,
  title,
  subtitle,
  actions,
  trust = [],
  visual,
  // per-page tweaks (Radiologist uses its own mobile sizes)
  containerClassName,
  titleClassName,
  subtitleClassName,
  trustClassName,
}) {
  return (
    <section className="relative flex items-center justify-center overflow-hidden bg-onyx pb-[72px] pt-32 text-left min-992:items-start min-992:pt-[92px] max-900:pb-[70px] max-900:pt-[140px] max-900:text-center">
      <Container className={cn('relative z-[1] w-full', containerClassName)}>
        <div className="grid grid-cols-[1.1fr_.9fr] items-start gap-16 max-1024:gap-10 max-900:grid-cols-1 max-900:gap-11">
          <div className="relative z-[1] max-w-[640px] text-left min-992:pt-6 max-900:mx-auto max-900:flex max-900:max-w-full max-900:flex-col max-900:items-center max-900:text-center">
            <Badge>{badge}</Badge>

            <h1
              className={cn(
                "text-[clamp(2rem,3.1vw,3rem)] font-extrabold leading-[1.04] text-white max-900:mx-auto max-900:leading-[1.12] max-520:text-[clamp(1.9rem,8vw,2.4rem)]",
                "before:mr-[.18em] before:inline-block before:animate-ph-spark before:text-[.8em] before:text-primary before:content-['✦']",
                titleClassName,
              )}
            >
              {' '}
              {title}
            </h1>

            <p className={cn('mt-[18px] max-w-[540px] text-[1.02rem] leading-[1.7] text-white/[.78] max-900:mx-auto', subtitleClassName)}>{subtitle}</p>

            <div className="mt-[26px] flex flex-wrap items-center justify-start gap-4 max-900:justify-center max-768:w-full max-768:[&>*]:w-full max-480:flex-col max-480:items-stretch">
              {actions}
            </div>

            <div className={cn('mt-[26px] grid grid-cols-[repeat(2,max-content)] justify-start gap-x-[26px] gap-y-3 max-900:justify-center max-520:grid-cols-1 max-520:justify-items-center', trustClassName)}>
              {trust.map((item) => (
                <div key={item} className="flex items-center gap-2 text-[.94rem] font-semibold text-white/[.86]">
                  <span className="inline-grid h-5 w-5 flex-none place-items-center rounded-full bg-secondary text-[11px] font-extrabold leading-none text-white">
                    ✓
                  </span>
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="relative mt-7 flex justify-center [perspective:1400px]" aria-hidden="true">
            {visual}
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Phones get MobileProductHero; tablets and desktops get the layout above */
export default function ProductHero(props) {
  const isMobile = useIsMobile();
  return isMobile ? <MobileProductHero {...props} /> : <DesktopProductHero {...props} />;
}
