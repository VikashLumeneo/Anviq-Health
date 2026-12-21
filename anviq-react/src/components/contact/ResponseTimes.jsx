import Section from '../ui/Section';
import SectionHeader from '../ui/SectionHeader';
import { RESPONSE_TIMES } from '../../data/contact';
import { cn } from '../../lib/cn';

export default function ResponseTimes() {
  return (
    <Section className="bg-surface">
      <SectionHeader eyebrow="Support Commitment" title="Fast, reliable assistance" />
      <div className="mx-auto grid max-w-[1000px] grid-cols-3 gap-5 max-768:grid-cols-1">
        {RESPONSE_TIMES.map((t) => (
          <div key={t.title} className="rounded-lg border border-line bg-white px-6 py-[30px] text-center transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-primary">
            <span className={cn('block text-[2.4rem] font-black leading-[1.5] tracking-[-.02em]', t.hot ? 'text-primary' : 'text-onyx')}>{t.big}</span>
            <h4 className="my-1.5 font-extrabold text-ink">{t.title}</h4>
            <p className="text-[.9rem] leading-[1.5] text-muted">{t.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
