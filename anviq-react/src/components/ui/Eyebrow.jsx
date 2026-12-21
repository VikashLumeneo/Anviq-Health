import { cn } from '../../lib/cn';

/**
 * Small uppercase label above section titles.
 * tone="light" (default) on white sections, tone="dark" on Onyx sections.
 */
export default function Eyebrow({ tone = 'light', className, children }) {
  return (
    <div
      className={cn(
        'mb-4 inline-flex items-center gap-2 rounded-tag px-3.5 py-[5px] text-xs font-extrabold uppercase tracking-[.04em]',
        tone === 'dark'
          ? 'border border-secondary/35 bg-secondary/[.16] text-secondary-on-dark'
          : 'bg-secondary-soft text-secondary-text',
        className,
      )}
    >
      {children}
    </div>
  );
}
