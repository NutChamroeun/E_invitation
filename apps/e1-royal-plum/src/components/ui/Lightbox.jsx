import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { photo } from '../../lib/images'
import { toKhmerDigits } from '../../lib/khmer'
import KbachCorner from '../ornaments/KbachCorner'

export default function Lightbox({ items, index, onClose, onChange }) {
  const isOpen = index !== null && index >= 0 && index < items.length
  const total = items.length

  useEffect(() => {
    if (!isOpen) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') onChange((index + 1) % total)
      else if (e.key === 'ArrowLeft') onChange((index - 1 + total) % total)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, index, total, onClose, onChange])

  const current = isOpen ? items[index] : null

  if (typeof document === 'undefined') return null

  return createPortal(
    <AnimatePresence>
      {isOpen && current ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Couple photo preview"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-plum-deep/92 p-4 backdrop-blur-md sm:p-8"
        >
          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="absolute top-4 right-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-gold/60 bg-plum-deep/80 text-champagne transition-colors hover:border-gold hover:text-gold sm:top-6 sm:right-6"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>

          {/* Previous */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onChange((index - 1 + total) % total)
            }}
            aria-label="Previous photo"
            className="absolute left-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-gold/50 bg-plum-deep/75 text-champagne transition-colors hover:border-gold hover:text-gold sm:left-6"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M15 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          {/* Image frame */}
          <motion.div
            key={current.photo}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[84vh] max-w-[88vw] overflow-hidden rounded-lg border border-gold/65 bg-plum-deep p-2 shadow-[0_24px_80px_rgba(0,0,0,0.65)] sm:p-3"
          >
            <KbachCorner position="top-left" className="pointer-events-none absolute top-1.5 left-1.5 z-10 h-9 w-9 text-gold/80" />
            <KbachCorner position="top-right" className="pointer-events-none absolute top-1.5 right-1.5 z-10 h-9 w-9 text-gold/80" />
            <KbachCorner position="bottom-left" className="pointer-events-none absolute bottom-1.5 left-1.5 z-10 h-9 w-9 text-gold/80" />
            <KbachCorner position="bottom-right" className="pointer-events-none absolute right-1.5 bottom-1.5 z-10 h-9 w-9 text-gold/80" />

            <img
              {...photo(current.photo, '90vw')}
              alt={current.alt}
              className="max-h-[76vh] max-w-[82vw] rounded object-contain"
            />
            <div className="mt-2 flex items-center justify-between px-2 text-xs text-champagne/90 sm:text-sm">
              <span className="font-serif-en italic">{current.alt}</span>
              <span className="font-khmer text-gold">
                {toKhmerDigits(index + 1)} / {toKhmerDigits(total)}
              </span>
            </div>
          </motion.div>

          {/* Next */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onChange((index + 1) % total)
            }}
            aria-label="Next photo"
            className="absolute right-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-gold/50 bg-plum-deep/75 text-champagne transition-colors hover:border-gold hover:text-gold sm:right-6"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  )
}