import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { invitation } from '../../config/invitation'
import { photo } from '../../lib/images'
import { toKhmerDigits } from '../../lib/khmer'
import Lightbox from '../ui/Lightbox'
import SectionHeading from '../ui/SectionHeading'

const ease = [0.22, 1, 0.36, 1]

/**
 * Auto-scrolling Stacked 3D Photo Cards that fan out, tilt in 3D on swipe,
 * and open the full Lightbox on tap.
 * SWAP COUPLE PHOTOS IN src/config/invitation.js
 */
export default function GallerySection() {
  const items = invitation.gallery
  const [current, setCurrent] = useState(0)
  const [dragX, setDragX] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [paused, setPaused] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(null)
  const dragRef = useRef({ active: false, startX: 0, moved: false })

  const step = (dir) => {
    setCurrent((prev) => (prev + dir + items.length) % items.length)
  }

  // Smooth auto-scroll through the stacked 3D deck (pauses on drag, hover, or Lightbox)
  useEffect(() => {
    if (dragging || paused || lightboxIndex !== null) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const id = window.setInterval(() => {
      setCurrent((prev) => (prev + 1) % items.length)
    }, 3200)

    return () => window.clearInterval(id)
  }, [dragging, paused, lightboxIndex, items.length])

  const onPointerDown = (e) => {
    dragRef.current = { active: true, startX: e.clientX, moved: false }
    setDragging(true)
    setDragX(0)
  }

  const onPointerMove = (e) => {
    if (!dragRef.current.active) return
    const dx = e.clientX - dragRef.current.startX
    if (Math.abs(dx) > 6) dragRef.current.moved = true
    setDragX(dx)
  }

  const onPointerUp = () => {
    if (!dragRef.current.active) return
    dragRef.current.active = false
    setDragging(false)
    if (dragX < -55) step(1)
    else if (dragX > 55) step(-1)
    setDragX(0)
  }

  return (
    <section id="gallery" className="relative overflow-x-clip py-14 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div data-reveal="blur-up">
          <SectionHeading
            eyebrow="Our Moments"
            khmer="រូបភាពអនុស្សាវរីយ៍"
            english="Couple Photo Gallery"
          />
        </div>

        {/* Auto-Scrolling Stacked 3D Photo Deck */}
        <div
          data-reveal="scale-in"
          style={{ perspective: '1200px' }}
          className="relative mx-auto mt-10 flex h-[475px] max-w-[420px] select-none items-center justify-center touch-pan-y sm:h-[570px] sm:max-w-[520px] md:h-[620px] md:max-w-[560px]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => {
            setPaused(false)
            onPointerUp()
          }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          {items.map((item, idx) => {
            let rel = idx - current
            if (rel > items.length / 2) rel -= items.length
            if (rel < -items.length / 2) rel += items.length

            const abs = Math.abs(rel)
            if (abs > 2) return null

            const isFront = rel === 0
            const dragProgress = isFront ? dragX : dragX * 0.25
            const fanStep = typeof window !== "undefined" && window.innerWidth < 640 ? 28 : 52; const baseX = rel * fanStep + (isFront ? dragProgress : dragProgress * 0.35)
            const baseY = abs * 12
            const baseRotate = rel * 7.5 + (isFront ? dragX * 0.065 : 0)
            const baseRotateY = rel * -12 + (isFront ? dragX * 0.09 : 0)
            const baseScale = 1 - abs * 0.085
            const zIndex = 30 - abs * 8
            const num = toKhmerDigits(String(idx + 1).padStart(2, '0'))

            return (
              <motion.button
                key={item.photo}
                type="button"
                onClick={() => {
                  if (dragRef.current.moved) return
                  if (isFront) setLightboxIndex(idx)
                  else setCurrent(idx)
                }}
                animate={{
                  x: baseX,
                  y: baseY,
                  rotate: baseRotate,
                  rotateY: baseRotateY,
                  scale: baseScale,
                  opacity: abs === 2 ? 0.62 : 1,
                }}
                transition={dragging ? { duration: 0.05 } : { duration: 0.72, ease }}
                style={{ zIndex }}
                aria-label={isFront ? `View photo ${idx + 1}: ${item.alt}` : `Bring photo ${idx + 1} to front`}
                className="preserve-3d group absolute aspect-[3/4] w-[min(78vw,315px)] cursor-grab overflow-hidden rounded-[26px] border border-gold/65 bg-cream shadow-[0_24px_56px_rgba(62,39,77,0.24)] active:cursor-grabbing sm:w-[385px] md:w-[420px]"
              >
                <img
                  {...photo(item.photo, '(min-width: 768px) 420px, (min-width: 640px) 385px, 315px')}
                  alt={item.alt}
                  draggable={false}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-104"
                />

                <div className="pointer-events-none absolute inset-2.5 rounded-[18px] border border-cream/60" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-plum-deep/75 via-plum-deep/25 to-transparent" />
                <div className="pointer-events-none absolute inset-x-5 bottom-4 flex items-center justify-between text-cream">
                  <span className="font-khmer text-xs tracking-wider text-gold-light">{num}</span>
                  <span className="rounded-full border border-cream/55 bg-plum-deep/45 px-3 py-0.5 font-serif-en text-[11px] tracking-[0.2em] uppercase backdrop-blur-xs">
                    {isFront ? 'Tap to Zoom' : 'Select'}
                  </span>
                </div>
              </motion.button>
            )
          })}
        </div>

        {/* Clean minimal progress dots (scroll buttons removed) */}
        <div className="mt-5 flex flex-col items-center gap-2.5">
          <div className="flex items-center gap-1.5">
            {items.map((item, i) => (
              <button
                key={item.photo}
                type="button"
                onClick={() => setCurrent(i)}
                aria-label={`Go to photo ${i + 1}`}
                className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                  i === current ? 'w-6 bg-plum' : 'w-2 bg-lilac/65 hover:bg-plum/60'
                }`}
              />
            ))}
          </div>
          <p className="font-serif-en text-[11px] tracking-[0.24em] text-ink-muted uppercase">
            Swipe or Tap Card to Zoom
          </p>
        </div>
      </div>

      <Lightbox
        items={items}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChange={(next) => {
          setLightboxIndex(next)
          setCurrent(next)
        }}
      />
    </section>
  )
}