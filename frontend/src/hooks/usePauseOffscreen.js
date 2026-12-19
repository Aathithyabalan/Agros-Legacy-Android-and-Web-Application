import { useEffect } from 'react';

// While the page is scrolled, and in sections that are not on screen, things stand still. The element gets data-moving
// while it scrolls. Sections that are not on screen stand still: every child of the element gets data-off, and index.css pauses what moves
// inside it. An attribute, not a class, so that React cannot write over it when a section changes its own classes.
export function usePauseOffscreen(ref) {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const watcher = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => target.toggleAttribute('data-off', !isIntersecting));
    }, { rootMargin: '100px 0px' });
    [...ref.current.children].forEach((child) => watcher.observe(child));
    const element = ref.current;
    let still;
    const onScroll = () => {
      element.toggleAttribute('data-moving', true);
      clearTimeout(still);
      still = setTimeout(() => element.removeAttribute('data-moving'), 160);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      watcher.disconnect();
      window.removeEventListener('scroll', onScroll);
      clearTimeout(still);
    };
  }, [ref]);
}
