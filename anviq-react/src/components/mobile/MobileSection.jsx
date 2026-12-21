import { cn } from '../../lib/cn';
import Eyebrow from '../ui/Eyebrow';

/** Phone section: 20px side padding (SwipeRow bleeds into it), less vertical space than desktop */
export function MobileSection({ className, children, ...props }) {
  return (
    <section className={cn('px-5 py-14', className)} {...props}>
      {children}
    </section>
  );
}

/** Left-aligned, smaller section title for phones */
export function MobileHeader({ eyebrow, title, text, dark, className }) {
  return (
    <div className={cn('mb-7', className)}>
      {eyebrow && <Eyebrow tone={dark ? 'dark' : 'light'}>{eyebrow}</Eyebrow>}
      <h2 className={cn('text-[1.75rem] font-extrabold leading-[1.2] tracking-[-.01em]', dark ? 'text-white' : 'text-ink')}>{title}</h2>
      {text && <p className={cn('mt-2.5 text-[.95rem] leading-[1.6]', dark ? 'text-white/70' : 'text-muted')}>{text}</p>}
    </div>
  );
}
