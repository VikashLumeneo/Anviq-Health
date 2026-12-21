import { useEffect, useRef, useState } from 'react';

/**
 * Fade + slide up once the element scrolls into view (cards, product cards, pricing cards).
 * Returns [ref, className] — spread the class on the element.
 */
export function useReveal({ threshold = 0.1 } = {}) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || shown) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [shown, threshold]);

  return [ref, shown ? 'animate-reveal' : 'opacity-0 translate-y-5'];
}
