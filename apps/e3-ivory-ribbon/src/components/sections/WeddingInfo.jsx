import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CalendarPlus, Download, ExternalLink, MapPin } from '../ui/Icons';
import { KbachDivider } from '../ornaments/KbachDivider';
import { InteractiveCard } from '../ui/InteractiveCard';
import { MagneticButton } from '../ui/MagneticButton';
import { useCountdown } from '../../hooks/useCountdown';
import { useBidirectionalScroll } from '../../hooks/useBidirectionalScroll';
import { buildGoogleCalendarUrl, downloadWeddingIcs } from '../../lib/calendar';

function SplitFlapKhmerDigit({ digit }) {
  const [prevDigit, setPrevDigit] = useState(digit);
  const [flipKey, setFlipKey] = useState(0);

  useEffect(() => {
    if (digit !== prevDigit) {
      setFlipKey((k) => k + 1);
      const t = window.setTimeout(() => setPrevDigit(digit), 340);
      return () => window.clearTimeout(t);
    }
    return undefined;
  }, [digit, prevDigit]);

  return (
    <div
      style={{ perspective: '420px' }}
      className="relative w-9 h-12 sm:w-11 sm:h-14 rounded-lg bg-gradient-to-b from-[#7E243A] via-[#6C1D31] to-[#4A1221] border border-[#DFC072]/80 shadow-[0_6px_14px_rgba(46,34,16,0.28)] overflow-hidden flex items-center justify-center select-none"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-white/[0.08] border-b border-black/25 z-10"
      />
      <span aria-hidden="true" className="pointer-events-none absolute left-0.5 top-1/2 -translate-y-1/2 w-1 h-1.5 rounded-full bg-[#EAD18F]/70 z-20" />
      <span aria-hidden="true" className="pointer-events-none absolute right-0.5 top-1/2 -translate-y-1/2 w-1 h-1.5 rounded-full bg-[#EAD18F]/70 z-20" />

      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={`${flipKey}-${digit}`}
          initial={{ rotateX: -78, opacity: 0.35 }}
          animate={{ rotateX: 0, opacity: 1 }}
          exit={{ rotateX: 78, opacity: 0 }}
          transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          className="font-khmer text-xl sm:text-2xl font-bold text-[#F7E5B4] leading-none will-change-transform"
        >
          {digit}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

function CountdownUnit({ digits, labelKh, labelEn }) {
  return (
    <div data-countdown-unit className="flex flex-col items-center gap-1.5 will-change-transform">
      <div className="flex items-center gap-1">
        {digits.map((d, idx) => (
          <SplitFlapKhmerDigit key={idx} digit={d} />
        ))}
      </div>
      <div className="text-center">
        <p className="font-khmer text-xs font-semibold text-[#5A4314] leading-tight">{labelKh}</p>
        <p className="font-editorial text-[10px] uppercase tracking-[0.16em] text-[#8E6D20]">
          {labelEn}
        </p>
      </div>
    </div>
  );
}

export function WeddingInfo({ config }) {
  const sectionRef = useRef(null);
  const countdown = useCountdown(config.wedding.isoDate);
  const googleCalUrl = buildGoogleCalendarUrl(config);

  useBidirectionalScroll(sectionRef, (gsap, _ScrollTrigger, el) => {
    const blocks = el.querySelectorAll('[data-blur-card]');
    const units = el.querySelectorAll('[data-countdown-unit]');

    blocks.forEach((block) => {
      gsap.fromTo(
        block,
        { opacity: 0, y: 18, scale: 0.98, filter: 'blur(7px)' },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: 'blur(0px)',
          duration: 0.84,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: block,
            start: 'top 85%',
            end: 'bottom 15%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );
    });

    if (units.length) {
      gsap.fromTo(
        units,
        { opacity: 0, y: 16, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: 'back.out(1.4)',
          scrollTrigger: {
            trigger: el,
            start: 'top 78%',
            end: 'bottom 15%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );
    }
  });

  return (
    <section
      ref={sectionRef}
      id="wedding-info"
      className="relative w-full max-w-xl mx-auto px-4 py-6 sm:py-9 space-y-6"
    >
      {/* Card 1: Date, Lunar Date, 3D Split-Flap Khmer Countdown & Calendar Reminders */}
      <div data-blur-card className="will-change-transform">
        <InteractiveCard innerClassName="px-4 py-8 sm:px-8 sm:py-9 text-center">
          <p className="font-editorial italic text-xs uppercase tracking-[0.24em] text-[#8E6D20]">
            Save The Auspicious Date
          </p>
          <h2 className="font-moul text-lg sm:text-xl text-[#8A6A1F] mt-1">
            កាលបរិច្ឆេទពិធីមង្គលការ
          </h2>

          <div className="mt-4 space-y-1">
            <p className="font-khmer text-base sm:text-lg font-bold text-[#3E2E12]">
              {config.wedding.dateKh}
            </p>
            <p className="font-khmer text-xs sm:text-sm text-[#7A5C1E]">
              {config.wedding.lunarDateKh}
            </p>
            <p className="font-editorial text-sm text-[#8A6A1F] font-medium">
              {config.wedding.dateEn} · {config.wedding.timeEn}
            </p>
          </div>

          <KbachDivider className="my-5" />

          <div
            className="flex flex-wrap items-start justify-center gap-2.5 sm:gap-4"
            aria-label="រាប់ថយក្រោយទៅកាន់ថ្ងៃមង្គលការ"
          >
            <CountdownUnit digits={countdown.daysKh} labelKh="ថ្ងៃ" labelEn="Days" />
            <CountdownUnit digits={countdown.hoursKh} labelKh="ម៉ោង" labelEn="Hours" />
            <CountdownUnit digits={countdown.minutesKh} labelKh="នាទី" labelEn="Mins" />
            <CountdownUnit digits={countdown.secondsKh} labelKh="វិនាទី" labelEn="Secs" />
          </div>

          <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-2.5">
            <MagneticButton
              as="a"
              href={googleCalUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              className="w-full sm:w-auto text-xs sm:text-sm"
            >
              <CalendarPlus className="w-4 h-4 text-[#EAD18F]" />
              <span>កត់ទុកក្នុង Google Calendar</span>
            </MagneticButton>

            <MagneticButton
              type="button"
              onClick={() => downloadWeddingIcs(config)}
              variant="secondary"
              className="w-full sm:w-auto text-xs sm:text-sm"
            >
              <Download className="w-4 h-4 text-[#8E6D20]" />
              <span>ទាញយកប្រតិទិន (.ics)</span>
            </MagneticButton>
          </div>
        </InteractiveCard>
      </div>

      {/* Card 2: Venue Card with Bouncing Map Pin + 3 Concentric Gold Ripple Rings */}
      <div data-blur-card className="will-change-transform">
        <InteractiveCard innerClassName="px-5 py-8 sm:px-8 sm:py-9 text-center">
          <div className="relative mx-auto w-16 h-16 flex items-center justify-center mb-3" aria-hidden="true">
            <span className="absolute w-11 h-11 rounded-full border border-[#C6A24C]/75 animate-ripple-1" />
            <span className="absolute w-11 h-11 rounded-full border border-[#1F5648]/50 animate-ripple-2" />
            <span className="absolute w-11 h-11 rounded-full border border-[#EAD18F]/65 animate-ripple-3" />
            <div className="relative z-10 w-11 h-11 rounded-full bg-gradient-to-br from-[#2B6E5C] to-[#1A493D] border border-[#EAD18F]/90 shadow-[0_6px_18px_rgba(31,86,72,0.36)] flex items-center justify-center">
              <MapPin className="w-5 h-5 text-[#F6E3B2] animate-pin-bounce" />
            </div>
          </div>

          <p className="font-editorial italic text-xs uppercase tracking-[0.24em] text-[#8E6D20]">
            Celebration Venue
          </p>
          <h3 className="font-moul text-lg sm:text-xl text-[#8A6A1F] mt-1">
            ទីតាំងប្រារព្ធពិធីមង្គលការ
          </h3>

          <div className="mt-3 space-y-1 max-w-md mx-auto">
            <p className="font-khmer text-sm sm:text-base font-bold text-[#3E2E12]">
              {config.venue.nameKh}
            </p>
            {config.venue.hallKh ? (
              <p className="font-khmer text-xs sm:text-sm text-[#7A5C1E]">
                {config.venue.hallKh}
              </p>
            ) : null}
            <p className="font-editorial text-sm text-[#8A6A1F]/90">
              {config.venue.nameEn}
            </p>
          </div>

          <div className="mt-5">
            <MagneticButton
              as="a"
              href={config.venue.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
            >
              <MapPin className="w-4 h-4 text-[#EAD18F]" />
              <span>បើកមើលផែនទី Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </MagneticButton>
          </div>
        </InteractiveCard>
      </div>
      {/* Card 3: Dress Code & Royal Silk Palette Swatches */}
      {config.dressCode ? (
        <div data-blur-card className="will-change-transform">
          <InteractiveCard innerClassName="px-5 py-7 sm:px-8 sm:py-8 text-center">
            <p className="font-editorial italic text-xs uppercase tracking-[0.24em] text-[#8E6D20]">
              {config.dressCode.titleEn}
            </p>
            <h3 className="font-moul text-base sm:text-lg text-[#8A6A1F] mt-1">
              {config.dressCode.titleKh}
            </h3>
            <p className="font-khmer text-xs sm:text-[13px] text-[#5A4314]/90 mt-2 max-w-md mx-auto">
              {config.dressCode.noteKh}
            </p>

            <div className="mt-5 grid grid-cols-4 gap-2 sm:gap-4 max-w-sm mx-auto">
              {config.dressCode.swatches.map((swatch) => (
                <div
                  key={swatch.id}
                  className="group flex flex-col items-center gap-1.5"
                >
                  <span
                    style={{ backgroundColor: swatch.hex }}
                    className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border-2 border-[#EAD18F] shadow-[0_6px_16px_rgba(62,46,18,0.22),inset_0_2px_6px_rgba(255,255,255,0.35)] transition-transform duration-300 group-hover:scale-110"
                  />
                  <span className="font-khmer text-[10.5px] sm:text-[11px] font-semibold text-[#3E2E12] leading-tight">
                    {swatch.nameKh}
                  </span>
                  <span className="font-editorial italic text-[10px] text-[#8E6D20] leading-none">
                    {swatch.nameEn}
                  </span>
                </div>
              ))}
            </div>
          </InteractiveCard>
        </div>
      ) : null}
    </section>
  );
}

export default WeddingInfo;