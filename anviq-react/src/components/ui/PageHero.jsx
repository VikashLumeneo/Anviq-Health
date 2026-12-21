import { useIsMobile } from '../../hooks/useIsMobile';
import MobilePageHero from '../mobile/MobilePageHero';
import Container from './Container';

/** Dark, centred page hero with a pulsing eyebrow (Plans, About) */
function DesktopPageHero({ eyebrow, title, children, extra }) {
  return (
    <section className="relative flex items-center justify-center overflow-hidden bg-onyx pb-20 pt-[100px] text-center">
      <Container className="relative z-[1]">
        <div className="mb-5 inline-flex items-center gap-2.5 rounded-tag border border-secondary/35 bg-secondary/[.16] px-3.5 py-1.5 text-[.8125rem] font-bold uppercase tracking-[.04em] text-secondary-on-dark">
          <span className="flex h-2 w-2 animate-blink-dot items-center justify-center rounded-full bg-primary text-[10px] leading-none text-primary">●</span>
          {eyebrow}
        </div>
        <h1 className="mx-auto max-w-[760px] text-[clamp(1.9rem,4vw,3rem)] font-extrabold leading-[1.1] text-white max-768:text-[clamp(2rem,9vw,3rem)]">
          {title}
        </h1>
        {children && <p className="mt-[18px] max-w-[720px] text-body-lg text-white/[.72]">{children}</p>}
        {extra}
      </Container>
    </section>
  );
}

/** Phones get MobilePageHero; tablets and desktops get the layout above */
export default function PageHero(props) {
  const isMobile = useIsMobile();
  return isMobile ? <MobilePageHero {...props} /> : <DesktopPageHero {...props} />;
}
