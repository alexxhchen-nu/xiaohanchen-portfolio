import { useEffect, useRef } from 'react';

/**
 * Scroll reveal (oil-ui-pro motion: content arrives in reading order, once).
 * Progressive enhancement: nothing is hidden unless JS runs and motion is allowed,
 * so no-JS, reduced-motion and crawlers always see the content.
 */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    if (!('IntersectionObserver' in window)) return;
    const items = [...root.querySelectorAll<HTMLElement>('[data-reveal]')];
    const pending = items.filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.92);
    pending.forEach((el) => el.classList.add('rv-pending'));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          // Stagger siblings that enter together, 60ms apart, capped.
          const group = pending.filter(
            (p) => p.classList.contains('rv-pending') && Math.abs(p.getBoundingClientRect().top - el.getBoundingClientRect().top) < 40,
          );
          const idx = Math.max(0, group.indexOf(el));
          el.style.setProperty('--rv-delay', `${Math.min(idx, 4) * 60}ms`);
          el.classList.remove('rv-pending');
          el.classList.add('rv-in');
          io.unobserve(el);
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    pending.forEach((el) => io.observe(el));
    // Safety net: fast jumps (anchor links, End key, restored scroll) can skip the observer.
    // Anything above the bottom of the viewport that is still pending gets shown.
    let ticking = false;
    const sweep = () => {
      ticking = false;
      for (const el of pending) {
        if (!el.classList.contains('rv-pending')) continue;
        if (el.getBoundingClientRect().top < window.innerHeight) {
          el.classList.remove('rv-pending');
          el.classList.add('rv-in');
          io.unobserve(el);
        }
      }
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(sweep);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('scrollend', sweep);
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('scrollend', sweep);
    };
  }, []);
  return ref;
}
