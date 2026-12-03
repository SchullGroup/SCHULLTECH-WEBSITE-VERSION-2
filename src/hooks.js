import { useEffect } from 'react';
import { site } from './data/site';

export const REDUCED =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Entrance reveals. Scans the freshly rendered page for [data-reveal] and
   .lines, applies stagger delays inside [data-stagger] groups, and adds
   `.in` as each element scrolls into view. Runs once per route. */
export function useReveal(routeKey) {
  useEffect(() => {
    const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

    $$('[data-stagger]').forEach((g) => {
      const step = Math.round((parseInt(g.getAttribute('data-stagger'), 10) || 70) * 0.55);
      $$('[data-reveal]', g).forEach((el, i) => {
        if (!el.style.getPropertyValue('--d')) el.style.setProperty('--d', `${i * step}ms`);
      });
    });
    $$('.lines').forEach((g) => {
      $$('.ln > span', g).forEach((s, i) => s.style.setProperty('--i', i));
    });

    const items = $$('[data-reveal], .lines');
    if (REDUCED || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('in'));
      return undefined;
    }
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      }),
      { threshold: 0, rootMargin: '0px 0px -10% 0px' },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [routeKey]);
}

/* Document title and description per page. */
export function useMeta(title, description) {
  useEffect(() => {
    document.title = `${title} — ${site.name}`;
    const set = (sel, val) => {
      const el = document.head.querySelector(sel);
      if (el && val) el.setAttribute('content', val);
    };
    set('meta[name="description"]', description);
    set('meta[property="og:title"]', document.title);
    set('meta[property="og:description"]', description);
  }, [title, description]);
}
