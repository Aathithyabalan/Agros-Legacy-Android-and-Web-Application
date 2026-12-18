import { useEffect, useLayoutEffect, useState } from 'react';
import { useReducedMotion } from './useMediaQuery';

// Lets a section play its entrance once, when it first scrolls into view.
//   'idle'     nothing to play (reduced motion, or a browser without IntersectionObserver)
//   'waiting'  still off screen, parts hidden
//   'shown'    has been seen
export function useRevealOnce(ref, threshold) {
  const reduced = useReducedMotion();
  const [state, setState] = useState('idle');

  useLayoutEffect(() => {
    if (!reduced && 'IntersectionObserver' in window) setState((s) => (s === 'idle' ? 'waiting' : s));
    else setState('idle');
  }, [reduced]);

  useEffect(() => {
    if (state !== 'waiting') return undefined;
    const watcher = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) setState('shown');
    }, { threshold });
    watcher.observe(ref.current);
    return () => watcher.disconnect();
  }, [ref, state, threshold]);

  return state;
}
