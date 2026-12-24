/** Small building blocks used inside the Privacy Policy and Terms sections */
import { cn } from '../../lib/cn';

export function List({ check, children }) {
  return (
    <ul
      className={cn(
        'mt-3 leading-[1.75] text-muted [&_li]:mb-2 [&_strong]:text-ink',
        check
          ? "[&>li]:relative [&>li]:pl-[30px] [&>li]:before:absolute [&>li]:before:left-0 [&>li]:before:top-[3px] [&>li]:before:grid [&>li]:before:h-5 [&>li]:before:w-5 [&>li]:before:place-items-center [&>li]:before:rounded-full [&>li]:before:bg-surface [&>li]:before:text-[.7rem] [&>li]:before:font-black [&>li]:before:text-onyx [&>li]:before:content-['✓']"
          : 'pl-5',
      )}
    >
      {children}
    </ul>
  );
}

/** Highlighted info line (light, or translucent inside the dark contact block) */
export function Note({ icon, children }) {
  return (
    <p className="!mt-3.5 flex gap-2.5 rounded-btn border border-primary-soft bg-primary-soft px-4 py-3 !text-[.88rem] group-data-[contact]:border-white/[.14] group-data-[contact]:bg-white/[.06] group-data-[contact]:text-white/75">
      <i className={cn('bi', icon, 'mt-0.5 text-primary-text group-data-[contact]:text-primary-on-dark')} aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

export function Chips({ items }) {
  return (
    <div className="mt-3.5 flex flex-wrap gap-2">
      {items.map((c) => (
        <span key={c.text} className="inline-flex items-center gap-2 rounded-btn border border-line bg-surface px-3.5 py-2 text-[.85rem] font-bold text-onyx">
          <i className={cn('bi', c.icon, 'text-primary')} aria-hidden="true" /> {c.text}
        </span>
      ))}
    </div>
  );
}

export function Rights({ items }) {
  return (
    <div className="mt-3.5 grid grid-cols-4 gap-3 max-1024:grid-cols-2 max-768:grid-cols-1">
      {items.map((r) => (
        <div key={r.title} className="flex flex-col gap-1 rounded-lg border border-line bg-surface p-4">
          <i className={cn('bi', r.icon, 'mb-1 text-[1.2rem] text-primary')} aria-hidden="true" />
          <strong className="text-[.95rem] text-ink">{r.title}</strong>
          <span className="text-[.82rem] leading-[1.5] text-muted">{r.text}</span>
        </div>
      ))}
    </div>
  );
}

const row = 'grid grid-cols-[1fr_1.4fr_1.6fr] gap-4 border-t border-line px-[18px] py-3.5 text-[.9rem] leading-[1.6] max-768:grid-cols-1 max-768:gap-1';

export function Table({ head, rows }) {
  return (
    <div className="mt-3.5 overflow-hidden rounded-lg border border-line" role="table">
      <div className={cn(row, 'border-t-0 bg-onyx text-[.78rem] leading-[1.6] font-extrabold uppercase tracking-[.05em] text-white max-768:hidden')} role="row">
        {head.map((h) => <span key={h} role="columnheader">{h}</span>)}
      </div>
      {rows.map((cells, i) => (
        <div key={i} className={cn(row, 'text-muted [&_strong]:text-ink')} role="row">
          {cells.map((c, j) => <span key={j} role="cell">{c}</span>)}
        </div>
      ))}
    </div>
  );
}

export function ContactGrid({ items }) {
  return (
    <div className="mt-4 grid grid-cols-3 gap-3 max-768:grid-cols-1">
      {items.map((c) => {
        const content = (
          <>
            <i className={cn('bi', c.icon, 'text-[1.2rem] text-primary-on-dark')} aria-hidden="true" />
            <span className="flex flex-col text-[.92rem] font-bold [overflow-wrap:anywhere]">
              <small className="text-[.72rem] font-semibold uppercase tracking-[.06em] text-white/60">{c.label}</small>
              {c.value}
            </span>
          </>
        );
        const box = 'flex items-center gap-3 rounded-[14px] border border-white/[.16] bg-white/[.08] px-4 py-3.5 !text-white no-underline transition-[background,transform] duration-200';
        return c.href ? (
          <a
            key={c.label}
            href={c.href}
            className={cn(box, 'hover:-translate-y-0.5 hover:bg-white/[.16]')}
            {...(c.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            {content}
          </a>
        ) : (
          <div key={c.label} className={box}>{content}</div>
        );
      })}
    </div>
  );
}
