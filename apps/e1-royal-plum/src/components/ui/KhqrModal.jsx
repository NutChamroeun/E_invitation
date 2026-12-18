import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'

/**
 * Generates a realistic-looking decorative (non-functional) 25x25 sample QR matrix
 * with standard finder patterns and a clear center space for the KHQR emblem.
 */
function buildSampleQrCells() {
  const N = 25
  const cells = []

  const inFinder = (r, c) =>
    (r < 7 && c < 7) || (r < 7 && c >= N - 7) || (r >= N - 7 && c < 7)
  const inSeparator = (r, c) =>
    (r < 8 && c < 8) || (r < 8 && c >= N - 8) || (r >= N - 8 && c < 8)
  const inCenter = (r, c) => r >= 9 && r <= 15 && c >= 9 && c <= 15

  // Deterministic pseudo-random pattern for crisp, realistic QR texture
  let seed = 42197
  const nextBit = () => {
    seed = (seed * 1103515245 + 12345) & 0x7fffffff
    return (seed >> 16) % 100 < 52
  }

  for (let r = 0; r < N; r++) {
    for (let c = 0; c < N; c++) {
      if (inFinder(r, c) || inSeparator(r, c) || inCenter(r, c)) continue
      if (r === 6 || c === 6) {
        if ((r + c) % 2 === 0) cells.push([r, c])
      } else if (nextBit()) {
        cells.push([r, c])
      }
    }
  }
  return cells
}

const SAMPLE_CELLS = buildSampleQrCells()

function FinderSquare({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="0" y="0" width="7" height="7" rx="0.6" fill="#18121B" />
      <rect x="1" y="1" width="5" height="5" rx="0.3" fill="#FFFFFF" />
      <rect x="2" y="2" width="3" height="3" rx="0.25" fill="#18121B" />
    </g>
  )
}

function SampleKhqrSvg() {
  return (
    <svg viewBox="0 0 25 25" className="h-56 w-56 sm:h-60 sm:w-60" aria-label="Sample QR Code">
      <rect width="25" height="25" fill="#FFFFFF" />
      <FinderSquare x={0} y={0} />
      <FinderSquare x={18} y={0} />
      <FinderSquare x={0} y={18} />
      {SAMPLE_CELLS.map(([r, c]) => (
        <rect key={`${r}-${c}`} x={c} y={r} width="0.96" height="0.96" rx="0.14" fill="#18121B" />
      ))}
      {/* Center KHQR crimson floral emblem */}
      <circle cx="12.5" cy="12.5" r="3.1" fill="#FFFFFF" />
      <circle cx="12.5" cy="12.5" r="2.65" fill="#D91F26" />
      <path
        d="M12.5 10.6L13.2 11.4H14.2L13.9 12.4L14.5 13.2L13.5 13.6L13.1 14.5L12.5 13.9L11.9 14.5L11.5 13.6L10.5 13.2L11.1 12.4L10.8 11.4H11.8Z"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="0.32"
        strokeLinejoin="round"
      />
      <circle cx="12.5" cy="12.5" r="0.65" fill="none" stroke="#FFFFFF" strokeWidth="0.3" />
    </svg>
  )
}

export default function KhqrModal({ open, onClose, giftQr }) {
  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (typeof document === 'undefined') return null

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Sample KHQR Wedding Gift"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto bg-plum-deep/75 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[340px] overflow-hidden rounded-3xl border border-gold/55 bg-white shadow-[0_28px_70px_rgba(24,12,34,0.45)]"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close QR modal"
              className="absolute top-3 right-3 z-20 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-black/20 text-white transition-colors hover:bg-black/35"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            </button>

            {giftQr.imageSrc ? (
              <img src={giftQr.imageSrc} alt={giftQr.accountName} className="w-full object-contain" />
            ) : (
              <>
                {/* Authentic KHQR Crimson Header with signature corner cut */}
                <div className="relative bg-[#E1232E] py-4 text-center text-white">
                  <span className="font-sans text-xl font-extrabold tracking-[0.22em]">KHQR</span>
                  <div
                    className="pointer-events-none absolute right-0 -bottom-5 h-5 w-8 bg-[#E1232E]"
                    style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%)' }}
                    aria-hidden="true"
                  />
                </div>

                {/* Account Name & Demo Amount */}
                <div className="px-6 pt-5 pb-4 text-left">
                  <p className="font-sans text-base font-semibold tracking-wide text-[#1E1A22] uppercase">
                    {giftQr.accountName}
                  </p>
                  <p className="mt-1 font-sans text-2xl font-bold text-[#1E1A22]">0</p>
                </div>

                {/* Dashed receipt divider */}
                <div className="border-t border-dashed border-gray-300" />

                {/* Sample QR Code */}
                <div className="flex flex-col items-center px-6 pt-6 pb-5">
                  <SampleKhqrSvg />
                  <p className="font-khmer mt-4 text-center text-xs leading-relaxed text-ink-muted">
                    {giftQr.note}
                  </p>
                  <span className="mt-2 rounded-full bg-lilac-mist px-3 py-0.5 font-serif-en text-[11px] tracking-[0.18em] text-plum uppercase">
                    Sample QR · Demo Only
                  </span>
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  )
}