import { useEffect } from 'react';

// Sections that are not on screen stand still: every child of the element gets data-off, and index.css pauses what moves
// inside it. An attribute, not a class, so that React cannot write over it when a section changes its own classes.
export function usePauseOffscreen(ref) {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const watcher = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => target.toggleAttribute('data-off', !isIntersecting));
    }, { rootMargin: '100px 0px' });
    [...ref.current.children].forEach((child) => watcher.observe(child));
    return () => {
      watcher.disconnect();
    };
  }, [ref]);
}
