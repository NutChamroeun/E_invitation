import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ ignoreMobileResize: true })

const REVEAL_FROM = {
  'fade-up': { y: 34, opacity: 0 },
  'blur-up': { y: 38, opacity: 0, filter: 'blur(9px)' },
  'flip-3d': { y: 42, rotateX: 16, scale: 0.94, opacity: 0, transformPerspective: 1200, transformOrigin: 'center top' },
  'floral-arch': { clipPath: 'inset(12% 16% 12% 16% round 190px 190px 24px 24px)', scale: 0.94, opacity: 0 },
  'pin-drop': { y: -42, scale: 0.72, opacity: 0 },
  'slide-left': { x: -18, y: 16, opacity: 0 },
  'slide-right': { x: 18, y: 16, opacity: 0 },
  'scale-in': { scale: 0.86, y: 16, opacity: 0 },
  'mask-up': { clipPath: 'inset(0% 0% 100% 0%)', y: 20, opacity: 0 },
  'line-expand': { scaleX: 0.3, opacity: 0 },
}

const REVEAL_TO = {
  'fade-up': { y: 0, opacity: 1 },
  'blur-up': { y: 0, opacity: 1, filter: 'blur(0px)' },
  'flip-3d': { y: 0, rotateX: 0, scale: 1, opacity: 1, transformPerspective: 1200 },
  'floral-arch': { clipPath: 'inset(0% 0% 0% 0% round 21px 21px 21px 21px)', scale: 1, opacity: 1 },
  'pin-drop': { y: 0, scale: 1, opacity: 1 },
  'slide-left': { x: 0, y: 0, opacity: 1 },
  'slide-right': { x: 0, y: 0, opacity: 1 },
  'scale-in': { scale: 1, y: 0, opacity: 1 },
  'mask-up': { clipPath: 'inset(0% 0% 0% 0%)', y: 0, opacity: 1 },
  'line-expand': { scaleX: 1, opacity: 1 },
}

const REVEAL_EASE = {
  'pin-drop': 'bounce.out',
  'floral-arch': 'expo.out',
  'flip-3d': 'expo.out',
}

/**
 * Attaches fully bidirectional GSAP ScrollTrigger animations
 * (`toggleActions: "play reverse play reverse"` and `scrub` effects)
 * to all `[data-reveal]`, `[data-stagger]`, and `[data-scrub]` elements.
 */
export function useBidirectionalScroll(rootRef, enabled = true) {
  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root || !enabled) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const ctx = gsap.context(() => {
      // 1. Reversible element reveals (distinct transitions per section)
      root.querySelectorAll('[data-reveal]').forEach((el) => {
        const type = el.getAttribute('data-reveal') || 'fade-up'
        const delay = Number(el.getAttribute('data-delay') || 0)
        const duration = Number(el.getAttribute('data-duration') || (type === 'pin-drop' ? 0.95 : 0.85))
        const ease = REVEAL_EASE[type] || 'power3.out'

        gsap.fromTo(el, REVEAL_FROM[type] || REVEAL_FROM['fade-up'], {
          ...(REVEAL_TO[type] || REVEAL_TO['fade-up']),
          duration,
          delay,
          ease,
          overwrite: 'auto',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            end: 'bottom 6%',
            toggleActions: 'play reverse play reverse',
            fastScrollEnd: true,
          },
        })
      })

      // 2. Reversible staggered groups
      root.querySelectorAll('[data-stagger]').forEach((group) => {
        const items = group.querySelectorAll('[data-stagger-item]')
        if (!items.length) return
        const stagger = Number(group.getAttribute('data-stagger') || 0.08)

        gsap.fromTo(
          items,
          { y: 28, scale: 0.92, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.72,
            stagger,
            ease: 'power3.out',
            overwrite: 'auto',
            scrollTrigger: {
              trigger: group,
              start: 'top 90%',
              end: 'bottom 8%',
              toggleActions: 'play reverse play reverse',
              fastScrollEnd: true,
            },
          },
        )
      })

      // 3. Continuous scroll-scrubbed effects
      root.querySelectorAll('[data-scrub]').forEach((el) => {
        const mode = el.getAttribute('data-scrub')
        if (mode === 'timeline-spine') {
          gsap.fromTo(
            el,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: el.parentElement || el,
                start: 'top 78%',
                end: 'bottom 78%',
                scrub: 0.6,
              },
            },
          )
        } else if (mode === 'scale-scrub') {
          gsap.fromTo(
            el,
            { scale: 0.96 },
            {
              scale: 1.01,
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                start: 'top 95%',
                end: 'center 45%',
                scrub: 0.7,
              },
            },
          )
        }
      })

      // 4. Scrubbed multi-plane parallax (bi-directional, GPU transform only)
      root.querySelectorAll('[data-parallax]').forEach((el) => {
        const dist = Number(el.getAttribute('data-parallax') || 28)
        gsap.fromTo(
          el,
          { y: -dist },
          {
            y: dist,
            ease: 'none',
            scrollTrigger: {
              trigger: el.closest('section') || el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.85,
            },
          },
        )
      })

      // 5. Connected cinematic section depth glide (subtle camera-like continuity)
      root.querySelectorAll('[data-section-depth]').forEach((sec) => {
        gsap.fromTo(
          sec,
          { y: 24, opacity: 0.86 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sec,
              start: 'top 94%',
              end: 'bottom 8%',
              toggleActions: 'play reverse play reverse',
              fastScrollEnd: true,
            },
          },
        )
      })
    }, root)

    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 180)
    return () => {
      window.clearTimeout(refreshId)
      ctx.revert()
    }
  }, [rootRef, enabled])
}