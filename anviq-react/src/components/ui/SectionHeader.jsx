import { cn } from '../../lib/cn';
import Eyebrow from './Eyebrow';

/** Centred eyebrow + title + intro used at the top of most sections */
export default function SectionHeader({ eyebrow, title, children, dark, className, titleClassName }) {
  return (
    <div className={cn('mx-auto -mt-[50px] mb-14 max-w-[680px] text-center', className)}>
      {eyebrow && <Eyebrow tone={dark ? 'dark' : 'light'}>{eyebrow}</Eyebrow>}
      <h2 className={cn('text-heading-1', dark && 'text-white', titleClassName)}>{title}</h2>
      {children && (
        <p className={cn('mt-3.5 text-body-lg', dark ? 'text-white/[.72]' : 'text-muted')}>{children}</p>
      )}
    </div>
  );
}
