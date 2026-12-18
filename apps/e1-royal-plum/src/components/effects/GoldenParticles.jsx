import { useEffect, useRef } from 'react'

/**
 * Delicate golden dust particles tuned for warm ivory linen.
 */
export default function GoldenParticles({ count = 24, className = '' }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let rafId = 0

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = rect.width
      height = rect.height
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize, { passive: true })

    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * (width || 400),
      y: Math.random() * (height || 700),
      r: 1 + Math.random() * 1.9,
      vy: -(0.14 + Math.random() * 0.34),
      vx: (Math.random() - 0.5) * 0.2,
      phase: Math.random() * Math.PI * 2,
      speed: 0.01 + Math.random() * 0.018,
    }))

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i]
        p.y += p.vy
        p.x += p.vx + Math.sin(p.phase) * 0.16
        p.phase += p.speed

        if (p.y < -10) {
          p.y = height + 10
          p.x = Math.random() * width
        }
        if (p.x < -10) p.x = width + 10
        if (p.x > width + 10) p.x = -10

        const alpha = 0.18 + (Math.sin(p.phase) * 0.5 + 0.5) * 0.45
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 2.8)
        grad.addColorStop(0, `rgba(200, 161, 53, ${alpha})`)
        grad.addColorStop(0.55, `rgba(182, 134, 36, ${alpha * 0.55})`)
        grad.addColorStop(1, 'rgba(200, 161, 53, 0)')

        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r * 2.8, 0, Math.PI * 2)
        ctx.fill()
      }
      rafId = window.requestAnimationFrame(draw)
    }

    rafId = window.requestAnimationFrame(draw)

    const onVisibility = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(rafId)
      } else {
        rafId = window.requestAnimationFrame(draw)
      }
    }
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [count])

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none h-full w-full ${className}`}
      aria-hidden="true"
    />
  )
}