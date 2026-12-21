import PageHero from '../components/ui/PageHero';
import Section from '../components/ui/Section';
import Eyebrow from '../components/ui/Eyebrow';
import CtaBanner, { CtaButton } from '../components/ui/CtaBanner';
import TeamSection from '../components/about/TeamSection';
import { useReveal } from '../hooks/useReveal';
import { PRINCIPLES, STORY } from '../data/about';
import { cn } from '../lib/cn';
import { useIsMobile } from '../hooks/useIsMobile';
import { MobilePrinciples, MobileStory, MobileTeam } from '../components/about/mobile/MobileAbout';

function PrincipleCard({ title, text }) {
  const [ref, revealClass] = useReveal();
  return (
    <div
      ref={ref}
      className={cn(
        'group relative cursor-pointer overflow-hidden rounded-md border border-white/15 bg-white/[.08] p-8 transition-all duration-[350ms] hover:border-white/[.28] hover:bg-white/[.12] max-768:p-5',
        "before:absolute before:inset-0 before:bg-[linear-gradient(135deg,color-mix(in_srgb,var(--color-action-primary)_10%,transparent),transparent_60%)] before:opacity-0 before:transition-all before:duration-[350ms] before:content-[''] hover:before:opacity-100",
        revealClass,
      )}
    >
      <h3 className="mb-2.5 text-heading-3 text-white transition-all duration-[350ms] group-hover:text-primary max-768:text-base">{title}</h3>
      <p className="mt-3 text-body-sm text-white/80">{text}</p>
    </div>
  );
}

export default function About() {
  const isMobile = useIsMobile();
  return (
    <>
      <PageHero eyebrow="About Anviq" title="Building the Intelligence Layer for Modern Healthcare">
        ANVIQ is an AI healthcare technology company focused on helping clinicians work faster, document smarter, and
        deliver better patient care. We build intelligent systems that reduce administrative burden, improve clinical
        workflows, and assist healthcare professionals in making informed decisions with confidence.
      </PageHero>

      {isMobile ? (
        <>
          <MobileStory />
          <MobilePrinciples />
          <MobileTeam />
        </>
      ) : (
        <>
          <Section>
            <Eyebrow>Our Story</Eyebrow>
            <h2 className="text-heading-1">
              ANVIQ exists to make healthcare work better for the clinicians who deliver it &amp; the patients who depend on it.
            </h2>
            {STORY.map((p) => (
              <p key={p.slice(0, 20)} className="mt-[18px] text-body-md text-muted">{p}</p>
            ))}
          </Section>

          <Section className="bg-onyx py-[100px] max-768:py-[100px]">
            <div className="mx-auto -mt-[50px] mb-14 max-w-[680px] text-center">
              <Eyebrow tone="dark" className="px-3.5 py-1.5 text-[.8125rem] font-bold">Our Principles</Eyebrow>
              <h2 className="text-heading-1 text-white">The values behind every product</h2>
            </div>
            <div className="grid grid-cols-3 gap-7 max-768:grid-cols-1">
              {PRINCIPLES.map((p) => <PrincipleCard key={p.title} {...p} />)}
            </div>
          </Section>

          <TeamSection />
        </>
      )}

      <CtaBanner
        title="Transform healthcare with intelligent AI"
        text="Discover how ANVIQ helps healthcare teams streamline documentation, improve efficiency, and focus more on patient outcomes."
        textClassName="max-w-[650px] text-base leading-normal max-768:text-base"
        actions={<CtaButton onClick={() => window.open('https://dev.arogyalabs.ai/signup?trial=true', '_blank')}>Start Free Trial</CtaButton>}
      />
    </>
  );
}
