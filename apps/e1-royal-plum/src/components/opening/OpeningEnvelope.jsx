import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { decor } from '../../lib/images'
import GoldenParticles from '../effects/GoldenParticles'

const VIDEO_SRC = '/video/intro-gatefold.mp4'

// Precomputed petal & gold dust burst vectors as the 3D doors part to reveal your homepage
const BURST_PARTICLES = Array.from({ length: 18 }, (_, i) => {
  const angle = (i / 18) * Math.PI * 2
  const dist = 120 + (i % 4) * 55
  return {
    dx: Math.round(Math.cos(angle) * dist),
    dy: Math.round(Math.sin(angle) * dist),
    rot: (i % 2 === 0 ? 1 : -1) * (120 + i * 16),
    size: i % 3 === 0 ? 9 : 13,
    isGold: i % 3 === 0,
  }
})

export default function OpeningEnvelope({ guestName, onOpenStart, onRevealMain, onDoorsOpen, onComplete }) {
  const [clicked, setClicked] = useState(false)
  const doorsStartedRef = useRef(false)
  const safetyTimerRef = useRef(null)

  const wrapperRef = useRef(null)
  const videoStageRef = useRef(null)
  const posterRef = useRef(null)
  const videoRef = useRef(null)
  const leftDoorRef = useRef(null)
  const rightDoorRef = useRef(null)
  const leftShadowRef = useRef(null)
  const rightShadowRef = useRef(null)
  const seamGlowRef = useRef(null)
  const guestCardRef = useRef(null)
  const hintRef = useRef(null)
  const burstRef = useRef(null)

  // Preload & decode the unribboned door image so Stage 1 -> Stage 2 swap has ZERO flash
  useEffect(() => {
    const img = new Image()
    img.src = decor('intro-doors-unribboned')
    if (img.decode) img.decode().catch(() => {})
    return () => {
      if (safetyTimerRef.current) window.clearTimeout(safetyTimerRef.current)
    }
  }, [])

  // Stage 2: Smooth, zero-pause 3D Double-Door swing revealing YOUR Hero homepage
  const startDoorReveal = () => {
    if (doorsStartedRef.current) return
    doorsStartedRef.current = true
    if (safetyTimerRef.current) window.clearTimeout(safetyTimerRef.current)

    onRevealMain?.()
    onDoorsOpen?.()

    const tl = gsap.timeline({ onComplete: () => onComplete?.() })

    tl.to(videoStageRef.current, { autoAlpha: 0, duration: 0.24, ease: 'power2.out' }, 0)
      .fromTo(
        seamGlowRef.current,
        { opacity: 0, scaleX: 0.35 },
        { opacity: 0.85, scaleX: 1.4, duration: 0.28, ease: 'power2.out' },
        0.04,
      )
      .to(seamGlowRef.current, { opacity: 0, scaleX: 3.2, duration: 0.65, ease: 'power3.out' }, 0.28)

    if (burstRef.current) {
      const nodes = burstRef.current.querySelectorAll('[data-burst]')
      nodes.forEach((el, i) => {
        const p = BURST_PARTICLES[i]
        tl.fromTo(
          el,
          { x: 0, y: 0, scale: 0.4, opacity: 1 },
          { x: p.dx, y: p.dy, rotation: p.rot, scale: 1.12, opacity: 0, duration: 1.05, ease: 'expo.out' },
          0.08 + (i % 5) * 0.022,
        )
      })
    }

    tl.to(wrapperRef.current, { scale: 1.045, duration: 1.25, ease: 'power2.inOut' }, 0.04)
      .to(leftDoorRef.current, { rotateY: -108, duration: 1.18, ease: 'power2.inOut' }, 0.06)
      .to(leftShadowRef.current, { opacity: 0.54, duration: 1.0, ease: 'power2.inOut' }, 0.06)
      .to(rightDoorRef.current, { rotateY: 108, duration: 1.22, ease: 'power2.inOut' }, 0.09)
      .to(rightShadowRef.current, { opacity: 0.54, duration: 1.04, ease: 'power2.inOut' }, 0.09)
      .to(wrapperRef.current, { opacity: 0, duration: 0.34, ease: 'power3.out' }, 1.08)
  }

  // Stage 1: Guest taps anywhere on the clean cover -> fade hint + play ribbon-untie video -> 3D doors open
  const handleOpen = () => {
    if (clicked) return
    onOpenStart?.()
    setClicked(true)
    onRevealMain?.()

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      onDoorsOpen?.()
      onComplete?.()
      return
    }

    gsap.to(hintRef.current, { opacity: 0, y: 10, duration: 0.3, ease: 'power2.in' })
    if (guestCardRef.current) { gsap.to(guestCardRef.current, { rotateX: -40, y: -18, opacity: 0, duration: 0.45, ease: 'power3.in' }) }

    const vid = videoRef.current
    if (vid) {
      gsap.set(vid, { opacity: 1 })
      gsap.to(posterRef.current, { opacity: 0, duration: 0.18, ease: 'power2.out' })
      vid.currentTime = 0
      const p = vid.play()
      if (p && typeof p.catch === 'function') {
        p.catch(() => startDoorReveal())
      }
      safetyTimerRef.current = window.setTimeout(startDoorReveal, 2800)
    } else {
      startDoorReveal()
    }
  }

  const handleTimeUpdate = () => {
    const vid = videoRef.current
    if (!vid || !clicked || doorsStartedRef.current) return
    if (vid.duration && vid.currentTime >= vid.duration - 0.24) {
      startDoorReveal()
    }
  }

  return (
    <div
      ref={wrapperRef}
      onClick={handleOpen}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          handleOpen()
        }
      }}
      aria-label="Click to open wedding invitation"
      className={`fixed inset-0 z-50 flex min-h-dvh w-full items-center justify-center overflow-hidden sm:p-5 ${
        clicked ? 'cursor-default' : 'cursor-pointer'
      }`}
    >
      {/* Seamless warm raw-linen gallery backdrop on tablet/desktop */}
      <div
        className="pointer-events-none absolute inset-0 hidden sm:block"
        style={{
          backgroundColor: '#E5DCC8',
          backgroundImage: `radial-gradient(circle at 50% 45%, rgba(255,250,240,0.25) 0%, rgba(74,44,94,0.22) 100%), url(${decor('cover-linen-tile')})`,
          backgroundSize: 'cover, 240px 185px',
          backgroundRepeat: 'no-repeat, repeat',
        }}
        aria-hidden="true"
      />

      {/* Unobstructed, native-resolution portrait gatefold stage */}
      <div
        style={{ perspective: '1400px' }}
        className="relative flex h-dvh w-full items-center justify-center overflow-hidden sm:h-[min(92dvh,840px)] sm:w-auto sm:aspect-[720/874] sm:rounded-[30px] sm:border sm:border-gold/75 sm:shadow-[0_32px_90px_rgba(44,24,58,0.3)]"
      >
        {/* ── STAGE 2: CLEAN UNRIBBONED 3D DOUBLE DOORS ── */}
        <div
          ref={leftDoorRef}
          style={{ transformOrigin: 'left center' }}
          className="preserve-3d backface-hidden absolute inset-y-0 left-0 z-20 w-1/2 overflow-hidden bg-[#E7DEC9] shadow-[6px_0_26px_rgba(45,32,20,0.28)] will-change-transform"
        >
          <div className="pointer-events-none absolute top-0 left-0 h-full w-[200%]">
            <img src={decor('intro-doors-unribboned')} alt="" draggable={false} className="h-full w-full object-cover object-center" />
          </div>
          <div ref={leftShadowRef} className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#2B1D36]/85 via-[#2B1D36]/35 to-transparent opacity-0" />
        </div>

        <div
          ref={rightDoorRef}
          style={{ transformOrigin: 'right center' }}
          className="preserve-3d backface-hidden absolute inset-y-0 right-0 z-20 w-1/2 overflow-hidden bg-[#E7DEC9] shadow-[-6px_0_26px_rgba(45,32,20,0.28)] will-change-transform"
        >
          <div className="pointer-events-none absolute top-0 -left-full h-full w-[200%]">
            <img src={decor('intro-doors-unribboned')} alt="" draggable={false} className="h-full w-full object-cover object-center" />
          </div>
          <div ref={rightShadowRef} className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#2B1D36]/85 via-[#2B1D36]/35 to-transparent opacity-0" />
        </div>

        {/* Warm champagne-gold seam light bloom */}
        <div
          ref={seamGlowRef}
          className="pointer-events-none absolute inset-y-0 left-1/2 z-25 w-20 -translate-x-1/2 opacity-0"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(255,248,225,0.92) 0%, rgba(232,213,156,0.45) 45%, transparent 75%)',
          }}
          aria-hidden="true"
        />

        {/* ── STAGE 1: CLEAR STATIC COVER + CLICK-TRIGGERED RIBBON-UNTIE VIDEO ── */}
        <div ref={videoStageRef} className="pointer-events-none absolute inset-0 z-22 overflow-hidden bg-[#E7DEC9]">
          <video
            ref={videoRef}
            src={VIDEO_SRC}
            poster={decor('intro-gatefold-poster')}
            muted
            playsInline
            preload="auto"
            onTimeUpdate={handleTimeUpdate}
            onEnded={startDoorReveal}
            className="h-full w-full object-cover object-center opacity-0"
          />
          <img
            ref={posterRef}
            src={decor('intro-gatefold-poster')}
            alt=""
            draggable={false}
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        </div>

        {/* Subtle golden dust particles while closed */}
        {!clicked ? (
          <div className="pointer-events-none absolute inset-0 z-25">
            <GoldenParticles count={10} />
          </div>
        ) : null}

        {/* Delicate petal & gold burst as doors swing open */}
        <div ref={burstRef} className="pointer-events-none absolute top-1/2 left-1/2 z-40" aria-hidden="true">
          {BURST_PARTICLES.map((p, i) => (
            <span
              key={i}
              data-burst
              style={{
                width: `${p.size}px`,
                height: `${p.isGold ? p.size : p.size * 0.65}px`,
                background: p.isGold
                  ? 'radial-gradient(circle, #FFF5CC 0%, #D4AF37 70%, transparent 100%)'
                  : 'radial-gradient(circle at 30% 30%, #FFF7FA, #D8BFE8)',
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0"
            />
          ))}
        </div>

        {/* ── COUTURE CALLIGRAPHIC GUEST NAME CALLOUT ON FRONT PAPER (NO HEAVY BOX) ── */}
        {guestName ? (
          <div
            style={{ paddingTop: 'max(8.5dvh, env(safe-area-inset-top, 20px))', perspective: '1200px' }}
            className="pointer-events-none absolute inset-x-0 top-0 z-30 flex justify-center px-8"
          >
            <div
              ref={guestCardRef}
              style={{
                background:
                  'radial-gradient(ellipse 66% 58% at 50% 50%, rgba(251,247,239,0.9) 0%, rgba(251,247,239,0.42) 48%, rgba(251,247,239,0) 74%)',
              }}
              className="preserve-3d relative flex w-full max-w-[272px] flex-col items-center px-5 py-4 text-center sm:max-w-[310px]"
            >
              {/* Delicate top champagne-gold filigree crown */}
              <svg viewBox="0 0 180 18" className="mb-1 h-4 w-36 text-gold-dark/85" fill="none" aria-hidden="true">
                <path d="M12 10H68M112 10H168" stroke="currentColor" strokeOpacity="0.55" strokeWidth="0.9" strokeLinecap="round" />
                <path d="M74 10C80 4 86 4 90 10C94 4 100 4 106 10C100 15 94 15 90 10C86 15 80 15 74 10Z" stroke="currentColor" strokeWidth="1" fill="#E8D59C" fillOpacity="0.45" />
                <circle cx="90" cy="10" r="1.8" fill="currentColor" />
              </svg>

              <p className="font-khmer text-[12px] font-bold tracking-wide text-gold-dark drop-shadow-[0_1px_6px_rgba(255,250,242,1)] sm:text-[13px]">
                សូមគោរពអញ្ជើញ
              </p>

              {/* Harmonized Khmer + Latin serif typography */}
              <p
                style={{ fontFamily: '"Battambang", "Cormorant Garamond", Georgia, serif' }}
                className="mt-1 text-[20px] font-bold leading-[1.5] tracking-[0.02em] text-[#3B1E50] drop-shadow-[0_1px_10px_rgba(255,251,244,1)] sm:text-[23px]"
              >
                {guestName}
              </p>

              {/* Slender tapered gold underline */}
              <div className="mt-2 flex items-center justify-center gap-2">
                <span className="h-px w-12 bg-gradient-to-r from-transparent via-gold/80 to-gold" />
                <span className="h-1.5 w-1.5 rotate-45 bg-gold-dark" />
                <span className="h-px w-12 bg-gradient-to-l from-transparent via-gold/80 to-gold" />
              </div>
            </div>
          </div>
        ) : null}

        {/* ── MINIMAL, CRYSTAL-CLEAR "TAP TO OPEN" TYPOGRAPHIC CUE ONLY ── */}
        <div
          ref={hintRef}
          style={{ paddingBottom: 'max(6.5dvh, env(safe-area-inset-bottom, 22px))' }}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex flex-col items-center px-6 text-center"
        >

          <motion.div
            animate={{ opacity: [0.72, 1, 0.72], y: [0, -3, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            className="flex flex-col items-center"
          >
            <p className="font-moul text-[15px] tracking-wide text-[#4A2C5E] drop-shadow-[0_1px_10px_rgba(255,250,242,1)] sm:text-[17px]">
              ចុចដើម្បីបើកធៀបអញ្ជើញ
            </p>
            <p className="font-serif-en mt-0.5 text-[11px] font-semibold tracking-[0.34em] text-gold-dark uppercase drop-shadow-[0_1px_8px_rgba(255,250,242,1)]">
              Tap Anywhere to Open
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  )
}