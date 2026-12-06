import { useEffect } from 'react';

/**
 * useHomepageScrollAnimations
 * Lightweight, once-only scroll-triggered reveals for homepage sections and divider lines.
 * Uses IntersectionObserver for 60fps performance with zero scroll event overhead.
 */
export function useHomepageScrollAnimations(isActive: boolean) {
  useEffect(() => {
    if (!isActive || typeof window === 'undefined') return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const elements = document.querySelectorAll<HTMLElement>('.scroll-reveal, .divider-reveal');

    if (prefersReducedMotion) {
      elements.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -30px 0px',
      }
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  }, [isActive]);
}
