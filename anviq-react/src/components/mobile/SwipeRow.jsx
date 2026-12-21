import { Children, useRef, useState } from 'react';
import { cn } from '../../lib/cn';

/**
 * Horizontal swipe carousel for phones: cards snap into place, the next card peeks in from the right,
 * and the dots below show (and jump to) the current card.
 *   <SwipeRow label="Products">{items.map(…)}</SwipeRow>
 * `inset` = side padding of the parent (px); the row bleeds to the screen edge by that much.
 */
export default function SwipeRow({ children, label, itemClassName, dark, className, inset = 20 }) {
  const items = Children.toArray(children);
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);

  // distance between two cards = card width + 14px gap
  const step = () => (trackRef.current?.children[0]?.offsetWidth || 0) + 14;

  const onScroll = () => {
    const track = trackRef.current;
    if (!track || !step()) return;
    const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    setActive(atEnd ? items.length - 1 : Math.round(track.scrollLeft / step()));
  };

  const goTo = (i) => trackRef.current?.scrollTo({ left: i * step(), behavior: 'smooth' });

  return (
    <div className={className}>
      <div
        ref={trackRef}
        onScroll={onScroll}
        role="region"
        aria-label={label}
        style={{ marginInline: -inset, paddingInline: inset, scrollPaddingInline: inset }}
        className="flex snap-x snap-mandatory gap-3.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {items.map((child, i) => (
          <div key={i} className={cn('w-[84%] max-w-[340px] shrink-0 snap-start', itemClassName)}>
            {child}
          </div>
        ))}
      </div>

      {items.length > 1 && (
        <div className="mt-4 flex justify-center gap-1.5">
          {items.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show card ${i + 1} of ${items.length}`}
              aria-current={i === active}
              className={cn(
                'h-2 cursor-pointer rounded-full transition-all duration-300',
                i === active ? 'w-6 bg-primary' : cn('w-2', dark ? 'bg-white/25' : 'bg-onyx/15'),
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}
