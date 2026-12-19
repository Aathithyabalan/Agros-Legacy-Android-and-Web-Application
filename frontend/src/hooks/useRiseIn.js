import { useEffect } from 'react';

// On a phone each part of a section rises into view the first time it is scrolled to. The first section is left alone: it
// has its own arrival. Parts are only hidden after they are marked here, so without script or observer all is shown.
export function useRiseIn(ref) {
  useEffect(() => {
    const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (still || !window.matchMedia?.('(max-width: 600px)').matches || !('IntersectionObserver' in window)) return undefined;
    const parts = ref.current.querySelectorAll(':scope > :not(:first-child) > :not([data-rows]), [data-rows] li');
    const watcher = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      target.setAttribute('data-in', '');
      watcher.unobserve(target);
    }), { rootMargin: '0px 0px -90px' }); // clear of the bar at the foot
    parts.forEach((part) => {
      part.setAttribute('data-rise', '');
      watcher.observe(part);
    });
    return () => {
      watcher.disconnect();
      parts.forEach((part) => part.removeAttribute('data-rise'));
    };
  }, [ref]);
}
