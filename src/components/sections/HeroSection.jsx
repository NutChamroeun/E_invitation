import { useMemo, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { invitation } from '../../config/invitation'
import { photo } from '../../lib/images'
import KbachCorner from '../ornaments/KbachCorner'
import { formatWedding } from '../../lib/khmer'
import GoldenParticles from '../effects/GoldenParticles'
import LotusFlower from '../ornaments/LotusFlower'

const ease = [0.22, 1, 0.36, 1]

/**
 * Splits Khmer text into intact grapheme clusters using Intl.Segmenter
 * so subscripts (Coeng ្) and dependent vowels are never separated.
 */
function splitKhmerClusters(text) {
  if (typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function') {
    const seg = new Intl.Segmenter('km', { granularity: 'grapheme' })
    return Array.from(seg.segment(text), (s) => s.segment)
  }
  return [text]
}

function KhmerClusterText({ text, delayOffset = 0, className = '' }) {
  const clusters = useMemo(() => splitKhmerClusters(text), [text])
  return (
    <span className={className} aria-label={text}>
      {clusters.map((cluster, idx) => (
        <motion.span
          key={`${cluster}-${idx}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: delayOffset + idx * 0.028, ease }}
          className="inline-block"
        >
          {cluster === ' ' ? '\u00A0' : cluster}
        </motion.span>
      ))}
    </span>
  )
}

export default function HeroSection({ guestName }) {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08])

  const weddingDate = formatWedding(invitation.date)

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex h-dvh min-h-[580px] w-full items-center justify-center overflow-hidden px-4 py-4 sm:px-8 sm:py-7"
    >
      <div className="pointer-events-none absolute inset-0">
        <GoldenParticles count={18} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.85, ease }}
        className="relative z-10 h-full max-h-[710px] w-full max-w-[390px] sm:max-w-[430px]"
      >
        <div className="relative h-full w-full rounded-[28px] border border-gold/75 bg-cream/90 p-2 shadow-[0_24px_64px_rgba(62,39,77,0.22)] backdrop-blur-sm sm:p-2.5">
          {/* Mask reveal from a floral arch */}
          <div
            data-reveal="floral-arch"
            data-duration="1.05"
            className="relative flex h-full w-full flex-col overflow-hidden rounded-[21px] border border-gold/40 bg-cream"
          >
            <KbachCorner position="top-left" className="absolute top-1 left-1 z-20 h-14 w-14 sm:h-16 sm:w-16" />
            <KbachCorner position="top-right" className="absolute top-1 right-1 z-20 h-14 w-14 sm:h-16 sm:w-16" />
            <KbachCorner position="bottom-left" className="absolute bottom-1 left-1 z-20 h-14 w-14 sm:h-16 sm:w-16" />
            <KbachCorner position="bottom-right" className="absolute right-1 bottom-1 z-20 h-14 w-14 sm:h-16 sm:w-16" />

            <div className="relative z-10 flex shrink-0 flex-col items-center border-b border-gold/30 bg-cream px-6 pt-3 pb-2.5 text-center">
              <motion.div
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <LotusFlower className="h-6 w-8 sm:h-7 sm:w-9" delay={0.05} duration={1.1} />
              </motion.div>

              <p className="font-moul -mt-0.5 text-sm text-plum sm:text-base">
                សិរីមង្គលអាពាហ៍ពិពាហ៍
              </p>
              <p className="font-serif-en -mt-1 text-[9.5px] tracking-[0.3em] text-gold-dark uppercase sm:text-[10.5px]">
                The Wedding Celebration Of
              </p>
              {guestName ? (
                <p className="font-khmer mt-0.5 text-[11px] text-ink-muted">
                  សូមគោរពអញ្ជើញ <span className="font-bold text-plum">{guestName}</span>
                </p>
              ) : null}
            </div>

            <div className="relative min-h-0 flex-1 overflow-hidden bg-plum-deep">
              <motion.img
                style={{ scale: imgScale }}
                {...photo(invitation.hero.photo, '(min-width: 1024px) 430px, 390px')}
                alt={`${invitation.couple.groom.english} and ${invitation.couple.bride.english}`}
                fetchPriority="high"
                className="h-full w-full object-cover object-[50%_10%]"
              />

              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(44,24,58,0) 0%, rgba(44,24,58,0) 58%, rgba(44,24,58,0.72) 80%, rgba(34,16,48,0.96) 100%)',
                }}
              />

              {/* Khmer Grapheme-Cluster Animated Couple Names */}
              <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col items-center px-5 pb-4 text-center sm:px-6 sm:pb-5">
                <div className="flex items-center justify-center gap-2 whitespace-nowrap sm:gap-2.5">
                  <h1 className="font-moul text-[18px] leading-[1.5] text-cream drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)] sm:text-[21px]">
                    <KhmerClusterText text={invitation.couple.groom.khmer} delayOffset={0.1} />
                  </h1>
                  <span className="font-khmer text-xs font-bold text-gold-light sm:text-sm">
                    និង
                  </span>
                  <p className="font-moul text-[18px] leading-[1.5] text-cream drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)] sm:text-[21px]">
                    <KhmerClusterText text={invitation.couple.bride.khmer} delayOffset={0.26} />
                  </p>
                </div>

                <div className="my-1.5 flex items-center gap-2">
                  <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold-light/70" />
                  <span className="h-1.5 w-1.5 rotate-45 bg-gold-light" />
                  <span className="h-px w-10 bg-gradient-to-l from-transparent to-gold-light/70" />
                </div>

                <p className="font-khmer text-xs font-bold text-cream sm:text-sm">
                  {weddingDate.fullKh}
                </p>
                <p className="font-khmer mt-0.5 text-[11px] text-lilac-light/90 sm:text-xs">
                  {invitation.venue.khmer}
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}