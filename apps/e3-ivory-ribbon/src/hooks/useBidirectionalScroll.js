import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let scrollTriggerInitialized = false;

export function ensureScrollTriggerConfig() {
  if (typeof window === 'undefined' || scrollTriggerInitialized) return;
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({
    ignoreMobileResize: true,
    autoRefreshEvents: 'visibilitychange,DOMContentLoaded,load',
  });
  scrollTriggerInitialized = true;
}

export function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Applies bidirectional GSAP ScrollTrigger reveals (`play reverse play reverse`)
 * inside a section ref while respecting `prefers-reduced-motion` and compact ±18px offsets.
 */
export function useBidirectionalScroll(containerRef, setupAnimation, deps = []) {
  useEffect(() => {
    ensureScrollTriggerConfig();
    const el = containerRef?.current;
    if (!el || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      setupAnimation(gsap, ScrollTrigger, el);
    }, el);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [containerRef, ...deps]);
}