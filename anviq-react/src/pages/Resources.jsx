import { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Container from '../components/ui/Container';
import Section from '../components/ui/Section';
import Eyebrow from '../components/ui/Eyebrow';
import Tag from '../components/ui/Tag';
import { cardFrame } from '../components/ui/InfoCard';
import CtaBanner, { CtaButton, CtaSecondaryButton } from '../components/ui/CtaBanner';
import HeroPreview from '../components/resources/HeroPreview';
import NotifyForm from '../components/resources/NotifyForm';
import { openSignupTab } from '../lib/constants';
import { CONTENT_TYPES, EXPLORE_LINKS, HERO_CHIPS } from '../data/resources';
import { cn } from '../lib/cn';
import { useIsMobile } from '../hooks/useIsMobile';
import SwipeRow from '../components/mobile/SwipeRow';
import { MobileHeader, MobileSection } from '../components/mobile/MobileSection';

const ICONS = {
  guide: (
    <>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5z" />
      <path d="M4 5.5v16" />
      <path d="M9 8h7M9 12h5" />
    </>
  ),
  webinar: (
    <>
      <rect x="3" y="5" width="14" height="14" rx="3" />
      <path d="M17 10l4-2.5v9L17 14" />
    </>
  ),
  research: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
  updates: (
    <>
      <path d="M12 3l1.9 4.6L18.5 9l-4.6 1.9L12 15.5l-1.9-4.6L5.5 9l4.6-1.4z" />
      <path d="M19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" />
    </>
  ),
};

function Hero() {
  const previewRef = useRef(null);

  // mouse parallax on the preview cards
  const onMove = (e) => {
    const el = previewRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const clamp = (v) => Math.max(-1, Math.min(1, v)).toFixed(3);
    el.style.setProperty('--mx', clamp((e.clientX - (r.left + r.width / 2)) / r.width));
    el.style.setProperty('--my', clamp((e.clientY - (r.top + r.height / 2)) / r.height));
  };
  const onLeave = () => {
    previewRef.current?.style.setProperty('--mx', 0);
    previewRef.current?.style.setProperty('--my', 0);
  };

  return (
    <section
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="relative flex min-h-[72vh] items-center justify-center overflow-hidden bg-onyx pb-[110px] pt-[150px] text-center max-768:min-h-[65vh] max-768:pb-[72px] max-768:pt-[120px]"
    >
      <Container className="relative z-[1] grid grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)] items-center gap-14 max-1024:grid-cols-1 max-1024:gap-10">
        <div className="text-left max-768:text-center">
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-tag border border-secondary/35 bg-secondary/[.16] px-3.5 py-1.5 text-[.8125rem] font-bold uppercase tracking-[.04em] text-secondary-on-dark">
            <span className="flex h-2 w-2 animate-blink-dot items-center justify-center rounded-full bg-primary text-[10px] leading-none text-primary">●</span>
            Resources Hub · Launching soon
          </div>
          <h1 className="mb-[18px] mt-[22px] text-[clamp(2.3rem,4.4vw,3.6rem)] font-black leading-[1.25] text-white">
            Learn faster with <span className="text-primary-on-dark">ANVIQ Resources</span>
          </h1>
          <p className="max-w-[560px] text-[1.08rem] leading-[1.7] text-white/[.74] max-768:mx-auto">
            Practical guides, webinars, research and product updates for clinicians and healthcare teams using AI in
            everyday care. Be the first to know when we go live.
          </p>
          <NotifyForm />
          <p className="mt-3 text-[.82rem] text-white/55">No spam. We'll only email you when the Resources Hub launches.</p>
          <div className="mt-7 flex flex-wrap gap-2 max-768:justify-center">
            {HERO_CHIPS.map((c) => (
              <span key={c} className="rounded-btn border border-white/[.16] bg-white/[.08] px-3.5 py-[7px] text-[.82rem] font-bold text-white/[.88]">{c}</span>
            ))}
          </div>
        </div>
        <HeroPreview previewRef={previewRef} />
      </Container>
    </section>
  );
}

function Header({ eyebrow, title, children }) {
  return (
    <div className="mx-auto mb-12 max-w-[680px] text-center">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="text-heading-1">{title}</h2>
      {children && <p className="mt-3.5 text-body-lg text-muted">{children}</p>}
    </div>
  );
}

export default function Resources() {
  const navigate = useNavigate();
  const isMobile = useIsMobile();

  const contentCards = CONTENT_TYPES.map((t) => (
            <article key={t.title} className={cn(cardFrame, 'flex h-full flex-col p-7 max-768:p-[22px]')}>
              <div className="mb-[18px] grid h-12 w-12 place-items-center rounded-[14px] bg-[linear-gradient(135deg,#141314_0%,#2A2829_100%)] text-white group-hover:bg-[linear-gradient(135deg,var(--color-action-primary)_0%,var(--color-action-primary)_100%)]">
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  {ICONS[t.icon]}
                </svg>
              </div>
              <h4 className="mb-2 text-[1.05rem] font-extrabold text-ink">{t.title}</h4>
              <p className="mb-[18px] flex-1 text-[.92rem] leading-[1.7] text-muted">{t.text}</p>
              <div className="mt-auto flex flex-wrap gap-2">
                {t.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}
              </div>
            </article>
          ));

  return (
    <>
      <Hero />

      {isMobile ? (
        <MobileSection className="bg-surface">
          <MobileHeader
            eyebrow="What's coming"
            title="Everything you need to work smarter with AI"
            text="Four kinds of content, written for busy clinicians and the teams that support them."
          />
          <SwipeRow label="Content types">{contentCards}</SwipeRow>
        </MobileSection>
      ) : (
        <Section className="bg-surface">
          <Header eyebrow="What's coming" title="Everything you need to work smarter with AI">
            Four kinds of content, written for busy clinicians and the teams that support them.
          </Header>
          <div className="grid grid-cols-4 gap-[22px] max-1024:grid-cols-2 max-768:grid-cols-1">
            {contentCards}
          </div>
        </Section>
      )}

      <Section className="pb-0 max-768:pb-0">
        <Header eyebrow="While you wait" title="Explore the ANVIQ platform" />
        <div className="grid grid-cols-3 gap-[22px] max-1024:grid-cols-1">
          {EXPLORE_LINKS.map((l) => (
            <button
              key={l.to}
              type="button"
              onClick={() => navigate(l.to)}
              className="group relative flex cursor-pointer flex-col items-start gap-2 rounded-lg border border-line bg-[linear-gradient(135deg,rgba(255,255,255,.95)_0%,rgba(255,255,255,.7)_100%)] py-[26px] pl-[26px] pr-16 text-left text-muted transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-onyx/25 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-primary"
            >
              <span className="rounded-btn bg-[#2E7D5B1A] px-2.5 py-1 text-[.7rem] font-extrabold uppercase tracking-[.04em] text-success">{l.tag}</span>
              <strong className="text-[1.15rem] font-extrabold text-ink">{l.name}</strong>
              <span>{l.text}</span>
              <span className="absolute right-[22px] top-1/2 -mt-[19px] grid h-[38px] w-[38px] place-items-center rounded-full bg-onyx text-white transition-[background,transform] duration-[250ms] group-hover:translate-x-[3px] group-hover:bg-primary" aria-hidden="true">
                &rarr;
              </span>
            </button>
          ))}
        </div>
      </Section>

      <CtaBanner
        title={<>Don't want to wait?<br />Try ANVIQ today.</>}
        text="No credit card required. Start your 14-day free trial."
        actions={
          <>
            <CtaButton onClick={openSignupTab}>Start Free Trial</CtaButton>
            <CtaSecondaryButton onClick={() => navigate('/')}>Back to Home</CtaSecondaryButton>
          </>
        }
      />
    </>
  );
}
