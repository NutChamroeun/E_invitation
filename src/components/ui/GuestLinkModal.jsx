import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { buildGuestInviteUrl, buildKhmerGreeting } from '@lurnlurn/guest-kit'
import { invitation } from '../../config/invitation'

const PREFIX_CHIPS = ['លោក ', 'លោកស្រី ', 'អ្នកនាង ', 'កញ្ញា ', 'បង ']
const SUFFIX_CHIPS = [' និងភរិយា', ' និងស្វាមី', ' និងគ្រួសារ']

export default function GuestLinkModal({ open, onClose, initialName = '', onPreview }) {
  const [name, setName] = useState(initialName)
  const [copiedMode, setCopiedMode] = useState('') // '' | 'link' | 'msg'

  useEffect(() => {
    if (open) setName(initialName)
  }, [open, initialName])

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (typeof document === 'undefined') return null

  const trimmed = name.trim()
  const baseUrl =
    typeof window !== 'undefined' ? `${window.location.origin}${window.location.pathname}` : ''
  const shareUrl = trimmed ? `${baseUrl}?to=${encodeURIComponent(trimmed)}` : baseUrl

  const greetingText = trimmed
    ? `សូមគោរពអញ្ជើញ ${trimmed} ចូលរួមពិធីមង្គលការរបស់ ${invitation.couple.groom.khmer} និង ${invitation.couple.bride.khmer} 💍\n${shareUrl}`
    : `សូមគោរពអញ្ជើញចូលរួមពិធីមង្គលការរបស់ ${invitation.couple.groom.khmer} និង ${invitation.couple.bride.khmer} 💍\n${shareUrl}`

  const copyText = async (text, mode) => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = text
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }
    setCopiedMode(mode)
    window.setTimeout(() => setCopiedMode(''), 2200)
  }

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${invitation.couple.groom.khmer} និង ${invitation.couple.bride.khmer}`,
          text: greetingText.replace(`\n${shareUrl}`, ''),
          url: shareUrl,
        })
        return
      } catch {
        // user cancelled
      }
    }
    const tgUrl = `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(
      greetingText.replace(`\n${shareUrl}`, ''),
    )}`
    window.open(tgUrl, '_blank', 'noopener,noreferrer')
  }

  return createPortal(
    <AnimatePresence>
      {open ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Create personalized guest invitation link"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[85] flex items-center justify-center overflow-y-auto bg-plum-deep/75 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[400px] overflow-hidden rounded-3xl border border-gold/65 bg-cream p-6 text-left shadow-[0_28px_70px_rgba(24,12,34,0.45)]"
          >
            {/* Close */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute top-3.5 right-3.5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-lilac/50 bg-lilac-mist text-plum transition-colors hover:bg-plum hover:text-cream"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            </button>

            <p className="font-serif-en text-[10.5px] font-semibold tracking-[0.28em] text-gold-dark uppercase">
              Personalized Guest Link
            </p>
            <h3 className="font-moul mt-0.5 text-lg text-plum">បង្កើតតំណអញ្ជើញភ្ញៀវ</h3>
            <p className="font-khmer mt-1 text-xs text-ink-muted">
              វាយឈ្មោះភ្ញៀវ ដើម្បីបង្ហាញលើក្របធៀបអញ្ជើញ រួចចម្លងតំណភ្ជាប់ផ្ញើជូនភ្ញៀវ។
            </p>

            {/* Guest name input */}
            <div className="mt-4">
              <label htmlFor="guest-name-input" className="font-khmer block text-xs font-bold text-plum">
                ឈ្មោះភ្ញៀវកិត្តិយស (Guest Name)
              </label>
              <div className="relative mt-1.5">
                <input
                  id="guest-name-input"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={80}
                  placeholder="ឧ. លោក សុខា និងភរិយា"
                  className="font-khmer w-full rounded-xl border border-gold/60 bg-white px-3.5 py-2.5 pr-9 text-sm text-ink outline-none transition-colors focus:border-plum"
                />
                {name ? (
                  <button
                    type="button"
                    onClick={() => setName('')}
                    aria-label="Clear name"
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer text-xs text-ink-muted hover:text-plum"
                  >
                    ✕
                  </button>
                ) : null}
              </div>

              {/* Quick Khmer honorific chips */}
              <div className="mt-2 flex flex-wrap gap-1.5">
                {PREFIX_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setName((prev) => (prev.startsWith(chip) ? prev : chip + prev))}
                    className="font-khmer cursor-pointer rounded-full border border-lilac/60 bg-lilac-mist/70 px-2.5 py-0.5 text-[11px] text-plum transition-colors hover:bg-plum hover:text-cream"
                  >
                    + {chip.trim()}
                  </button>
                ))}
                {SUFFIX_CHIPS.map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => setName((prev) => (prev.endsWith(chip) ? prev : prev.trimEnd() + chip))}
                    className="font-khmer cursor-pointer rounded-full border border-gold/50 bg-cream px-2.5 py-0.5 text-[11px] text-gold-dark transition-colors hover:bg-gold hover:text-white"
                  >
                    + {chip.trim()}
                  </button>
                ))}
              </div>
            </div>

            {/* Generated URL preview */}
            <div className="mt-4 rounded-xl border border-lilac/55 bg-lilac-mist/55 p-3">
              <p className="font-serif-en text-[10px] font-semibold tracking-[0.22em] text-ink-muted uppercase">
                Invitation Link
              </p>
              <p className="mt-1 break-all font-mono text-[11px] leading-relaxed text-plum">
                {shareUrl}
              </p>
            </div>

            {/* Primary Actions */}
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => copyText(shareUrl, 'link')}
                className="font-khmer inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-gold/80 bg-plum px-4 py-2.5 text-xs font-bold text-gold-light shadow-sm transition-colors hover:bg-plum-deep"
              >
                {copiedMode === 'link' ? '✓ បានចម្លងតំណ!' : 'ចម្លងតំណភ្ជាប់'}
              </button>
              <button
                type="button"
                onClick={() => copyText(greetingText, 'msg')}
                className="font-khmer inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-gold/65 bg-white px-4 py-2.5 text-xs font-bold text-plum transition-colors hover:bg-lilac-mist"
              >
                {copiedMode === 'msg' ? '✓ បានចម្លងសារ!' : 'ចម្លងសារ + តំណ'}
              </button>
            </div>

            <div className="mt-2.5 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleNativeShare}
                className="font-khmer inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-lilac/70 bg-lilac-mist px-4 py-2 text-xs font-bold text-plum transition-colors hover:bg-lilac/40"
              >
                ផ្ញើតាម Telegram / Share
              </button>
              {onPreview ? (
                <button
                  type="button"
                  onClick={() => {
                    onPreview(trimmed)
                    onClose()
                  }}
                  className="font-khmer inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full border border-gold/55 bg-cream px-4 py-2 text-xs font-bold text-gold-dark transition-colors hover:bg-gold/15"
                >
                  មើលគំរូលើក្រប
                </button>
              ) : null}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  )
}