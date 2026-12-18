import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

/**
 * Luxury royal-plum & champagne-gold floating music medallion with Next Song switch
 * and a brief song-name toast when switching tracks.
 */
export default function MusicButton({ isPlaying, onToggle, onNext, hasPlaylist = false, trackTitle = '' }) {
  const [showToast, setShowToast] = useState(false)

  useEffect(() => {
    if (!trackTitle) return undefined
    setShowToast(true)
    const id = window.setTimeout(() => setShowToast(false), 2600)
    return () => window.clearTimeout(id)
  }, [trackTitle])

  const handleNext = (e) => {
    e.stopPropagation()
    onNext?.()
    setShowToast(true)
  }

  return (
    <div
      style={{ bottom: 'max(1.25rem, calc(env(safe-area-inset-bottom, 0px) + 0.85rem))' }}
      className="fixed right-4 z-50 flex items-center gap-2 sm:right-6"
    >
      {/* Brief floating track title toast when switching songs */}
      <AnimatePresence>
        {showToast && trackTitle ? (
          <motion.div
            key={trackTitle}
            initial={{ opacity: 0, x: 10, scale: 0.94 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 8, scale: 0.94 }}
            transition={{ duration: 0.28 }}
            className="pointer-events-none max-w-[175px] truncate rounded-full border border-gold/65 bg-cream/95 px-3 py-1 font-khmer text-[11px] font-bold text-plum shadow-md backdrop-blur-md sm:max-w-[230px]"
          >
            ♪ {trackTitle}
          </motion.div>
        ) : null}
      </AnimatePresence>

      {hasPlaylist ? (
        <motion.button
          type="button"
          onClick={handleNext}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.92 }}
          aria-label="Next wedding song"
          title={trackTitle ? `ប្តូរបទចម្រៀង · កំពុងចាក់: ${trackTitle}` : 'ប្តូរបទចម្រៀង (Next song)'}
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-gold/80 bg-cream/95 text-plum shadow-[0_8px_22px_rgba(44,22,60,0.24)] backdrop-blur-md transition-colors hover:bg-plum hover:text-gold-light"
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
            <path d="M5 6.5v11l8.5-5.5L5 6.5zm10.5 0h2.5v11h-2.5v-11z" />
          </svg>
        </motion.button>
      ) : null}

      <motion.button
        type="button"
        onClick={onToggle}
        initial={{ opacity: 0, scale: 0.85 }}
        animate={
          isPlaying
            ? { opacity: 1, scale: 1, y: [0, -5, 0] }
            : { opacity: 1, scale: 1, y: 0 }
        }
        transition={
          isPlaying
            ? {
                opacity: { duration: 0.4 },
                scale: { duration: 0.4 },
                y: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' },
              }
            : { duration: 0.35 }
        }
        whileHover={{ scale: 1.09 }}
        whileTap={{ scale: 0.93 }}
        style={{
          background: 'linear-gradient(135deg, #3D1F54 0%, #664183 50%, #371A4D 100%)',
        }}
        aria-label={isPlaying ? 'Pause wedding music' : 'Play wedding music'}
        title={trackTitle ? `${isPlaying ? 'ផ្អាកភ្លេង' : 'ចាក់ភ្លេង'} · ${trackTitle}` : 'ភ្លេងមង្គលការ'}
        className="relative flex h-13 w-13 cursor-pointer items-center justify-center rounded-full border-[1.5px] border-gold-light/95 text-gold-light shadow-[0_12px_30px_rgba(44,22,60,0.42),0_0_20px_rgba(212,175,55,0.28)] ring-2 ring-cream/70 sm:h-14 sm:w-14"
      >
        {isPlaying ? (
          <span
            className="pointer-events-none absolute -inset-1.5 rounded-full border border-gold-light/70 animate-ping opacity-35"
            aria-hidden="true"
          />
        ) : null}

        <div
          className={`vinyl-spin relative flex h-full w-full items-center justify-center ${
            isPlaying ? '' : 'vinyl-paused opacity-75'
          }`}
        >
          <svg viewBox="0 0 56 56" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
            <circle cx="28" cy="28" r="22.5" fill="none" stroke="#E8D59C" strokeOpacity="0.45" strokeWidth="0.9" strokeDasharray="3 3" />
            <circle cx="28" cy="5.5" r="1.4" fill="#F2E2B0" />
            <circle cx="28" cy="50.5" r="1.4" fill="#F2E2B0" />
            <circle cx="5.5" cy="28" r="1.4" fill="#F2E2B0" />
            <circle cx="50.5" cy="28" r="1.4" fill="#F2E2B0" />
          </svg>

          <svg
            viewBox="0 0 24 24"
            className="relative z-10 h-5.5 w-5.5 drop-shadow-[0_1px_4px_rgba(0,0,0,0.35)] sm:h-6 sm:w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M9 17.5V6l10.5-2v11.5" />
            <circle cx="6.5" cy="17.5" r="2.4" fill="currentColor" stroke="none" />
            <circle cx="17" cy="15.5" r="2.4" fill="currentColor" stroke="none" />
          </svg>
        </div>

        {!isPlaying ? (
          <span
            className="pointer-events-none absolute h-[2px] w-8 -rotate-45 rounded-full bg-cream/90 shadow-xs"
            aria-hidden="true"
          />
        ) : null}
      </motion.button>
    </div>
  )
}