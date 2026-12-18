import { AnimatePresence, motion } from 'framer-motion'
import { invitation } from '../../config/invitation'
import { useCountdown } from '../../hooks/useCountdown'
import { downloadIcsFile, getGoogleCalendarUrl } from '../../lib/calendar'
import { formatTimeKh, formatWedding, toKhmerDigits } from '../../lib/khmer'
import InteractiveCard from '../ui/InteractiveCard'
import MagneticButton from '../ui/MagneticButton'
import SectionHeading from '../ui/SectionHeading'

const ease = [0.22, 1, 0.36, 1]

/** 3D split-flap flip-digit tile counting down to 20.02.2027 */
function FlipCountdownTile({ value, khmerLabel, englishLabel }) {
  const padded = String(value).padStart(2, '0')
  return (
    <div
      data-stagger-item
      style={{ perspective: '560px' }}
      className="linen-card flex flex-col items-center justify-center rounded-2xl px-2.5 py-3.5 transition-all duration-300 hover:-translate-y-1 hover:border-gold/75 hover:shadow-[0_18px_40px_rgba(62,39,77,0.12)] sm:px-4 sm:py-5"
    >
      <div className="relative flex h-12 w-full items-center justify-center overflow-hidden rounded-xl border border-gold/40 bg-gradient-to-b from-[#FAF6FD] via-[#F2E9F7] to-[#E9DCF2] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_6px_14px_rgba(62,39,77,0.1)] sm:h-14">
        {/* Split-flap horizontal hinge seam */}
        <span className="pointer-events-none absolute inset-x-0 top-1/2 z-10 h-px bg-plum/15" aria-hidden="true" />
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={padded}
            initial={{ rotateX: -82, opacity: 0, y: -6 }}
            animate={{ rotateX: 0, opacity: 1, y: 0 }}
            exit={{ rotateX: 82, opacity: 0, y: 6 }}
            transition={{ duration: 0.48, ease }}
            style={{ transformOrigin: 'center center' }}
            className="font-moul backface-hidden block text-2xl text-plum sm:text-4xl"
          >
            {toKhmerDigits(padded)}
          </motion.span>
        </AnimatePresence>
      </div>
      <span className="font-khmer mt-2 text-xs font-bold text-gold-dark sm:text-sm">{khmerLabel}</span>
      <span className="font-serif-en text-[10px] tracking-[0.22em] text-ink-muted uppercase">{englishLabel}</span>
    </div>
  )
}

export default function WeddingInfoSection() {
  const countdown = useCountdown(invitation.date)
  const weddingDate = formatWedding(invitation.date)
  const googleCalUrl = getGoogleCalendarUrl(invitation)

  return (
    <section id="wedding-info" className="relative px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <div data-reveal="blur-up">
          <SectionHeading eyebrow="Save The Date" khmer="ព័ត៌មានអំពីពិធីមង្គលការ" english="Wedding Information" />
        </div>

        {/* 3D Flip-Digit Countdown */}
        <div className="mx-auto mt-10 max-w-2xl">
          {countdown.done ? (
            <div data-reveal="scale-in" className="linen-card rounded-2xl px-6 py-5 text-center">
              <p className="font-moul text-lg text-plum sm:text-xl">ថ្ងៃមង្គលការបានមកដល់ហើយ!</p>
              <p className="font-serif-en mt-1 text-sm text-ink-muted">Today is our wedding day!</p>
            </div>
          ) : (
            <div data-stagger="0.08" className="grid grid-cols-4 gap-2.5 sm:gap-5">
              <FlipCountdownTile value={countdown.days} khmerLabel="ថ្ងៃ" englishLabel="Days" />
              <FlipCountdownTile value={countdown.hours} khmerLabel="ម៉ោង" englishLabel="Hours" />
              <FlipCountdownTile value={countdown.minutes} khmerLabel="នាទី" englishLabel="Minutes" />
              <FlipCountdownTile value={countdown.seconds} khmerLabel="វិនាទី" englishLabel="Seconds" />
            </div>
          )}
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {/* Date & Schedule Card — Blur-to-sharp entrance */}
          <div data-reveal="blur-up">
            <InteractiveCard className="linen-card flex h-full flex-col justify-between rounded-2xl p-7 text-center sm:p-9">
              <div>
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-gold/55 bg-cream text-plum">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6">
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <path d="M16 2v4M8 2v4M3 10h18" strokeLinecap="round" />
                  </svg>
                </div>
                <h3 className="font-moul mt-4 text-lg text-plum sm:text-xl">កាលបរិច្ឆេទ និងពេលវេលា</h3>
                <p className="font-serif-en text-xs tracking-[0.22em] text-gold-dark uppercase">Date &amp; Schedule</p>

                <div className="mt-5 rounded-xl border border-gold/25 bg-cream/70 px-4 py-4">
                  <p className="font-khmer text-lg font-bold text-plum sm:text-xl">{weddingDate.dayKh}</p>
                  <p className="font-khmer mt-0.5 text-base text-ink sm:text-lg">{weddingDate.dateKh}</p>
                  <p className="font-serif-en mt-1 text-sm tracking-[0.18em] text-ink-muted uppercase">
                    {weddingDate.dayEn}, {weddingDate.dateEn}
                  </p>
                  {invitation.lunarDate ? <p className="font-khmer mt-1.5 text-xs text-ink-muted">{invitation.lunarDate}</p> : null}
                </div>

                <div data-stagger="0.08" className="mt-5 space-y-2.5 text-left">
                  {invitation.scheduleSummary.map((item) => (
                    <div key={item.time} data-stagger-item className="flex items-center justify-between gap-3 rounded-xl border border-gold/25 bg-cream/65 px-4 py-2.5">
                      <div>
                        <p className="font-khmer text-sm font-bold text-ink">{item.khmer}</p>
                        <p className="font-serif-en text-xs text-ink-muted">{item.english}</p>
                      </div>
                      <span className="font-khmer shrink-0 rounded-full border border-gold/45 bg-lilac-mist px-3 py-0.5 text-xs font-bold text-plum">
                        {formatTimeKh(item.time)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-col items-center">
                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  <MagneticButton>
                    <a
                      href={googleCalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="gold-shimmer relative inline-flex items-center justify-center gap-2 rounded-full border border-gold/75 bg-plum px-6 py-2.5 text-cream shadow-[0_8px_24px_rgba(90,62,107,0.24)] transition-all duration-300 hover:scale-[1.03] hover:bg-plum-deep active:scale-[0.98]"
                    >
                      <svg viewBox="0 0 24 24" className="h-4 w-4 text-gold-light" fill="none" stroke="currentColor" strokeWidth="2">
                        <rect x="3" y="4" width="18" height="18" rx="2" />
                        <path d="M16 2v4M8 2v4M3 10h18M12 14v4M10 16h4" strokeLinecap="round" />
                      </svg>
                      <span className="font-khmer text-sm font-bold text-gold-light">រំលឹកក្នុងប្រតិទិន</span>
                    </a>
                  </MagneticButton>
                  <button
                    type="button"
                    onClick={() => downloadIcsFile(invitation)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-lilac/80 bg-cream px-4 py-2.5 font-serif-en text-xs font-semibold tracking-wider text-plum uppercase transition-colors hover:bg-lilac-mist"
                    title="Download .ics file for Apple Calendar or Outlook"
                  >
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 3v12m0 0l-4-4m4 4l4-4M4 19h16" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span>Apple / .ICS</span>
                  </button>
                </div>
                <p className="font-serif-en mt-2 text-xs tracking-[0.2em] text-ink-muted uppercase">Add To Calendar Reminder</p>
              </div>
            </InteractiveCard>
          </div>

          {/* Venue & Map Card — Pin Drops with Bounce & Ripple */}
          <div data-reveal="blur-up" data-delay="0.1">
            <InteractiveCard className="linen-card flex h-full flex-col justify-between rounded-2xl p-7 text-center sm:p-9">
              <div>
                <div className="relative mx-auto flex h-14 w-14 items-center justify-center">
                  {/* Expanding lilac & gold ripple waves */}
                  <span className="animate-pin-ripple pointer-events-none absolute inset-1 rounded-full border border-gold/65" aria-hidden="true" />
                  <span
                    className="animate-pin-ripple pointer-events-none absolute inset-1 rounded-full border border-lilac/70"
                    style={{ animationDelay: '0.9s' }}
                    aria-hidden="true"
                  />
                  {/* Map pin dropping with bounce.out */}
                  <div
                    data-reveal="pin-drop"
                    className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-gold/65 bg-cream text-plum shadow-[0_6px_16px_rgba(90,62,107,0.18)]"
                  >
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.75">
                      <path d="M12 21s-6.5-5.6-6.5-11A6.5 6.5 0 1 1 18.5 10c0 5.4-6.5 11-6.5 11Z" />
                      <circle cx="12" cy="10" r="2.4" fill="currentColor" />
                    </svg>
                  </div>
                </div>
                <h3 className="font-moul mt-3 text-lg text-plum sm:text-xl">ទីតាំងប្រារព្ធពិធី</h3>
                <p className="font-serif-en text-xs tracking-[0.22em] text-gold-dark uppercase">Venue &amp; Location</p>

                <div className="mt-5 rounded-xl border border-gold/25 bg-cream/70 px-5 py-5">
                  <p className="font-khmer text-base font-bold text-plum sm:text-lg">{invitation.venue.khmer}</p>
                  <p className="font-serif-en mt-1 text-sm italic text-gold-dark sm:text-base">{invitation.venue.english}</p>
                  <div className="mx-auto my-3 h-px w-16 bg-gradient-to-r from-transparent via-gold/55 to-transparent" />
                  <p className="font-khmer text-sm leading-relaxed text-ink-muted">{invitation.venue.address}</p>
                </div>
              </div>

              <div className="mt-7">
                <MagneticButton>
                  <a
                    href={invitation.venue.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gold-shimmer relative inline-flex items-center justify-center gap-2.5 rounded-full border border-gold/75 bg-plum px-7 py-2.5 text-cream shadow-[0_8px_24px_rgba(90,62,107,0.24)] transition-all duration-300 hover:scale-[1.03] hover:bg-plum-deep active:scale-[0.98]"
                  >
                    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 text-gold-light" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 21s-6.5-5.6-6.5-11A6.5 6.5 0 1 1 18.5 10c0 5.4-6.5 11-6.5 11Z" />
                      <circle cx="12" cy="10" r="2.2" />
                    </svg>
                    <span className="font-khmer text-sm font-bold text-gold-light sm:text-base">បើកផែនទី Google Maps</span>
                  </a>
                </MagneticButton>
                <p className="font-serif-en mt-2 text-xs tracking-[0.2em] text-ink-muted uppercase">Get Directions</p>
              </div>
            </InteractiveCard>
          </div>
        </div>
      </div>
    </section>
  )
}