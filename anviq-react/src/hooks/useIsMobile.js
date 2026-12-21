import { useSyncExternalStore } from 'react';

/** Phones and small tablets get the separate mobile components (same breakpoint as Tailwind's max-768) */
const QUERY = '(max-width: 768px)';

const subscribe = (onChange) => {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener('change', onChange);
  return () => mq.removeEventListener('change', onChange);
};

/** true on screens 768px wide or less; re-renders when the window crosses that width */
export function useIsMobile() {
  return useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => false);
}
