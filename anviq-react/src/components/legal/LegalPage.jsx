import { useEffect, useState } from 'react';
import Container from '../ui/Container';
import { GlanceCard, GlanceGrid, LegalHero } from './PageIntro';
import { cn } from '../../lib/cn';
import { useIsMobile } from '../../hooks/useIsMobile';
import MobileLegalPage from './mobile/MobileLegalPage';

/** Highlights the contents link of the section currently on screen */
function useActiveSection(ids) {
  const [active, setActive] = useState(null);
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-120px 0px -60% 0px' },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [ids]);
  return active;
}

function Contents({ sections }) {
  const active = useActiveSection(sections.map((s) => s.id));

  const go = (e, id) => {
    e.preventDefault(); // keep the page URL as it is
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <aside className="sticky top-[110px] rounded-lg border border-line bg-surface p-5 max-1024:static" aria-label="On this page">
      <p className="mb-2.5 text-[.74rem] font-extrabold uppercase tracking-[.08em] text-primary-text">On this page</p>
      <nav className="flex flex-col gap-0.5 max-1024:grid max-1024:grid-cols-2 max-768:grid-cols-1">
        {sections.map((s, i) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            onClick={(e) => go(e, s.id)}
            className={cn(
              'block rounded-sm border-l-[3px] px-3 py-2 text-[.88rem] font-semibold no-underline transition-[background,color,border-color] duration-200 hover:bg-white hover:text-onyx',
              active === s.id ? 'border-l-primary bg-white text-onyx' : 'border-transparent text-muted',
            )}
          >
            {i + 1}. {s.toc}
          </a>
        ))}
      </nav>
    </aside>
  );
}

function Block({ section, index }) {
  const { id, title, contact, body } = section;
  return (
    <article
      id={id}
      data-contact={contact ? '' : undefined}
      className={cn(
        'group scroll-mt-[110px] rounded-lg border px-8 py-[30px] max-768:px-[18px] max-768:py-[22px]',
        '[&>p]:text-[.97rem] [&>p]:leading-[1.75] [&_a]:font-bold [&>div+p]:mt-3 [&>p+p]:mt-3 [&>ul+p]:mt-3',
        contact ? 'border-transparent bg-onyx [&>p]:text-white/75' : 'border-line bg-white [&>p]:text-muted [&_a]:text-primary-text',
      )}
    >
      <h2 className={cn('mb-3.5 flex items-center gap-3 text-[1.3rem] font-extrabold max-768:text-[1.12rem]', contact ? 'text-white' : 'text-ink')}>
        <span
          className={cn(
            'inline-grid h-[30px] min-w-[38px] place-items-center rounded-[9px] px-2 text-[.78rem] font-black',
            contact ? 'bg-white/[.14] text-primary-on-dark' : 'bg-surface text-onyx',
          )}
        >
          {String(index + 1).padStart(2, '0')}
        </span>{' '}
        {title}
      </h2>
      {body}
    </article>
  );
}

/** Privacy Policy / Terms page: hero, "at a glance" cards, sticky contents + numbered sections */
export default function LegalPage({ content }) {
  const isMobile = useIsMobile();
  if (isMobile) return <MobileLegalPage content={content} />;
  return (
    <>
      <LegalHero {...content.hero} />
      <GlanceGrid>
        {content.glance.map((g) => <GlanceCard key={g.title} {...g} />)}
      </GlanceGrid>
      <section className="pb-24 pt-[70px] max-768:pb-16">
        <Container className="grid grid-cols-[260px_minmax(0,1fr)] items-start gap-12 max-1024:grid-cols-1">
          <Contents sections={content.sections} />
          <div className="flex flex-col gap-5">
            {content.sections.map((s, i) => <Block key={s.id} section={s} index={i} />)}
          </div>
        </Container>
      </section>
    </>
  );
}
