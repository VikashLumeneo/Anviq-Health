import { useId } from 'react';
import { cn } from '../../lib/cn';

/**
 * One collapsible section. The parent decides which one is open:
 *   <AccordionItem open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} title=… icon=…>…</AccordionItem>
 */
export default function AccordionItem({ open, onToggle, title, icon, meta, children }) {
  const id = useId();
  return (
    <div className={cn('rounded-lg border bg-white transition-[border-color] duration-300', open ? 'border-primary/40' : 'border-line')}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={id}
        className="flex w-full cursor-pointer items-center gap-3.5 px-4 py-4 text-left"
      >
        {icon}
        <span className="min-w-0 flex-1">
          <span className="block text-[1.05rem] font-extrabold leading-[1.3] text-ink">{title}</span>
          {meta && <span className="mt-0.5 block text-[.8rem] font-semibold text-subtle">{meta}</span>}
        </span>
        <span
          className={cn(
            'grid h-8 w-8 shrink-0 place-items-center rounded-full text-[1.1rem] transition-[transform,background,color] duration-300',
            open ? 'rotate-45 bg-onyx text-white' : 'bg-surface text-onyx',
          )}
          aria-hidden="true"
        >
          +
        </span>
      </button>

      {/* grid-rows 0fr → 1fr animates the height without measuring it */}
      <div id={id} inert={open ? undefined : ''} className={cn('grid transition-[grid-template-rows] duration-300 ease-out', open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
        <div className="min-h-0 overflow-hidden">
          <div className="px-4 pb-5">{children}</div>
        </div>
      </div>
    </div>
  );
}
