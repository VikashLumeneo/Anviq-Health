import Badge from '../ui/Badge';
import { cn } from '../../lib/cn';

/**
 * Product hero for phones (Scribe, Rx, Radiologist): left-aligned text, full-width button,
 * trust points as small chips, and the phone mock shown a bit smaller.
 */
export default function MobileProductHero({ badge, title, subtitle, actions, trust = [], visual, className }) {
  return (
    <section className={cn('overflow-hidden bg-onyx px-5 pb-12 pt-[104px]', className)}>
      <Badge className="mb-4">{badge}</Badge>
      <h1 className="text-[1.95rem] font-extrabold leading-[1.15] text-white">
        <span className="mr-1.5 inline-block animate-ph-spark text-[.8em] text-primary">✦</span>
        {title}
      </h1>
      <p className="mt-4 text-[.98rem] leading-[1.6] text-white/[.76]">{subtitle}</p>

      <div className="mt-6 flex flex-col gap-3 [&>*]:w-full">{actions}</div>

      <div className="mt-5 flex flex-wrap gap-2">
        {trust.map((item) => (
          <span key={item} className="flex items-center gap-1.5 rounded-btn border border-white/[.12] bg-white/[.06] px-2.5 py-1.5 text-[.75rem] font-semibold text-white/80">
            <span className="text-[.7rem] text-secondary-on-dark">✓</span> {item}
          </span>
        ))}
      </div>

      {visual && (
        <div className={cn('mx-auto mt-10 flex max-w-[300px] justify-center [&>*]:max-w-full')} aria-hidden="true">
          {visual}
        </div>
      )}
    </section>
  );
}
