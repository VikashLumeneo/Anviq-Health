import { cn } from '../../lib/cn';

/** Uppercase pill: tone="live" (secondary, e.g. "✦ Available Now") or tone="soon" (primary outline) */
export default function Badge({ tone = 'live', className, children }) {
  return (
    <span
      className={cn(
        'mb-5 inline-block rounded-tag px-3 py-1 text-[.7rem] font-extrabold uppercase tracking-[.06em]',
        tone === 'soon' ? 'border border-primary/30 bg-primary-soft text-primary-text' : 'bg-secondary-soft text-secondary-text',
        className,
      )}
    >
      {children}
    </span>
  );
}
