import { useState } from 'react'
import { motion } from 'framer-motion'
import { invitation } from '../../config/invitation'
import { formatWedding } from '../../lib/khmer'
import KbachCorner from '../ornaments/KbachCorner'
import KbachDivider from '../ornaments/KbachDivider'
import KhmerUnionSymbol from '../ornaments/KhmerUnionSymbol'
import LotusFlower from '../ornaments/LotusFlower'
import InteractiveCard from '../ui/InteractiveCard'
import KhqrModal from '../ui/KhqrModal'
import MagneticButton from '../ui/MagneticButton'

export default function FooterSection({ onOpenShare }) {
  const [qrOpen, setQrOpen] = useState(false)
  const weddingDate = formatWedding(invitation.date)

  return (
    <footer id="footer" className="relative px-4 pt-12 pb-20 text-center sm:px-6 sm:pt-16 sm:pb-24">
      <div data-reveal="scale-in" className="mx-auto max-w-2xl">
        <InteractiveCard className="linen-card relative rounded-[28px] border border-gold/65 p-2 shadow-[0_22px_56px_rgba(62,39,77,0.12)] sm:p-2.5">
          {/* Inner royal stationery frame */}
          <div className="relative overflow-hidden rounded-[21px] border border-lilac/55 bg-cream/75 px-6 py-10 sm:px-12 sm:py-14">
            {/* 4 Khmer Kbach Corner Flourishes */}
            <KbachCorner position="top-left" className="pointer-events-none absolute top-2 left-2 h-12 w-12 sm:h-15 sm:w-15" />
            <KbachCorner position="top-right" className="pointer-events-none absolute top-2 right-2 h-12 w-12 sm:h-15 sm:w-15" />
            <KbachCorner position="bottom-left" className="pointer-events-none absolute bottom-2 left-2 h-12 w-12 sm:h-15 sm:w-15" />
            <KbachCorner position="bottom-right" className="pointer-events-none absolute right-2 bottom-2 h-12 w-12 sm:h-15 sm:w-15" />

            {/* Top Floating Golden Lotus + Royal Heading */}
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <LotusFlower bloom={false} className="mx-auto h-11 w-13 sm:h-12 sm:w-14" />
            </motion.div>

            <h2 data-reveal="mask-up" className="font-moul mt-1.5 text-2xl text-plum sm:text-3xl">
              សូមអរគុណ
            </h2>
            <p data-reveal="fade-up" data-delay="0.05" className="font-serif-en -mt-0.5 text-base italic text-gold-dark sm:text-lg">
              With Deepest Gratitude
            </p>

            {/* Thank-You Message Band */}
            <div
              data-reveal="fade-up"
              data-delay="0.08"
              className="mx-auto mt-6 max-w-lg rounded-2xl border border-gold/25 bg-lilac-mist/55 px-5 py-5 sm:px-7"
            >
              <p className="font-khmer text-sm leading-[2.1] text-ink sm:text-base">
                {invitation.closing}
              </p>
              {invitation.closingSub ? (
                <p className="font-khmer mt-2.5 text-sm font-bold leading-[2.05] text-plum sm:text-base">
                  {invitation.closingSub}
                </p>
              ) : null}
            </div>

            <div data-reveal="line-expand" data-delay="0.1">
              <KbachDivider className="mx-auto mt-7 h-6 w-48 text-gold sm:w-56" />
            </div>

            {/* 100% Symmetrical Couple Signature */}
            <div data-reveal="scale-in" data-delay="0.12" className="mt-5 flex flex-col items-center">
              <p className="font-moul text-2xl text-plum sm:text-3xl">
                {invitation.couple.groom.khmer}
              </p>
              <KhmerUnionSymbol className="-my-0.5 scale-90 sm:scale-95" />
              <p className="font-moul text-2xl text-plum sm:text-3xl">
                {invitation.couple.bride.khmer}
              </p>

              <p className="font-serif-en mt-2 text-xs tracking-[0.26em] text-ink-muted uppercase sm:text-sm">
                {invitation.couple.groom.english} <span className="text-gold">·</span> {invitation.couple.bride.english}
              </p>

              <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-gold/35 bg-cream px-4 py-1 shadow-2xs">
                <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
                <span className="font-khmer text-xs font-bold text-gold-dark sm:text-sm">
                  {weddingDate.fullKh}
                </span>
                <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
              </div>
            </div>

            {/* Dedicated KHQR Gift Section */}

      {invitation.giftQr?.enabled ? (
              <div
                data-reveal="fade-up"
                data-delay="0.16"
                className="mt-8 border-t border-gold/25 pt-7 flex flex-col items-center"
              >
                <MagneticButton>
                  <button
                    type="button"
                    onClick={() => setQrOpen(true)}
                    className="gold-shimmer relative inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-gold/75 bg-plum px-7 py-2.5 text-cream shadow-[0_10px_28px_rgba(90,62,107,0.28)] transition-all duration-300 hover:scale-[1.03] hover:bg-plum-deep active:scale-[0.98]"
                  >
                    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 text-gold-light" fill="none" stroke="currentColor" strokeWidth="1.9">
                      <rect x="3" y="3" width="7" height="7" rx="1" />
                      <rect x="14" y="3" width="7" height="7" rx="1" />
                      <rect x="3" y="14" width="7" height="7" rx="1" />
                      <path d="M14 14h3v3h-3zM19 14h2v2M19 19h2v2M14 19h3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span className="font-khmer text-sm font-bold text-gold-light sm:text-base">
                      {invitation.giftQr.buttonKhmer}
                    </span>
                  </button>
                </MagneticButton>
                <p className="font-serif-en mt-2 text-[11px] tracking-[0.24em] text-ink-muted uppercase">
                  {invitation.giftQr.buttonEnglish}
                </p>
              </div>
            ) : null}
          </div>
        </InteractiveCard>
      </div>

      {/* Discreet Personalized Guest Link Generator trigger */}
      {onOpenShare ? (
        <div data-reveal="fade-up" className="mt-7 flex justify-center">
          <button
            type="button"
            onClick={onOpenShare}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-lilac/70 bg-cream/85 px-4 py-1.5 font-khmer text-xs font-bold text-plum shadow-2xs backdrop-blur-sm transition-all hover:border-gold hover:bg-plum hover:text-gold-light"
          >
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span>បង្កើតតំណអញ្ជើញភ្ញៀវ · Share Link</span>
          </button>
        </div>
      ) : null}

      {/* Compact Studio Credit Badge: Powered by LurnLurn Cambodia */}
      <div data-reveal="fade-up" className="mt-8 flex justify-center">
        <a
          href="https://lurnlurn.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit LurnLurn Cambodia"
          className="inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-gold/50 bg-cream/88 px-3.5 py-1.5 shadow-[0_6px_20px_rgba(62,39,77,0.08)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:bg-cream hover:shadow-[0_10px_24px_rgba(62,39,77,0.14)]"
        >
          <img
            src="./images/lurnlurn-logo.webp"
            alt="LurnLurn Cambodia"
            loading="lazy"
            className="h-6 w-6 rounded-md border border-gold/60 object-cover"
          />
          <span className="font-serif-en text-[11px] tracking-[0.18em] text-ink-muted uppercase sm:text-xs">
            Powered by <span className="font-semibold text-plum">LurnLurn Cambodia</span>
          </span>
        </a>
      </div>

      {invitation.giftQr?.enabled ? (
        <KhqrModal open={qrOpen} onClose={() => setQrOpen(false)} giftQr={invitation.giftQr} />
      ) : null}
    </footer>
  )
}