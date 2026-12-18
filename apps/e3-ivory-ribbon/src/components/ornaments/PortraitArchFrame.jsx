import React from 'react';

/**
 * Luxury Museum Passe-Partout Portrait Frame
 * - Displays the full native 2:3 couple portrait with zero head clipping
 * - Cream-ivory beveled museum mat with engraved double champagne-gold hairlines
 * - Delicate corner gold filigree brackets resting strictly on the mat (never over the couple)
 * - Subtle top lotus diamond & bottom engraved monogram plaque
 */
export function PortraitArchFrame({ children, className = '' }) {
  return (
    <div className={`relative mx-auto w-[min(82vw,306px)] sm:w-[336px] py-3 select-none ${className}`}>
      {/* Soft warm champagne-gold ambient glow behind the frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1 rounded-[26px] bg-[radial-gradient(ellipse_at_50%_50%,rgba(234,209,143,0.42),rgba(198,162,76,0.1)_65%,transparent_100%)] blur-lg"
      />

      {/* Outer Luxury Ivory Passe-Partout Mat Card */}
      <div className="relative rounded-[22px] p-[14px] sm:p-[16px] bg-gradient-to-b from-[#FFFDF9] via-[#FAF4E8] to-[#F1E6D0] border border-[#C6A24C]/70 shadow-[0_24px_56px_-16px_rgba(62,46,18,0.34),0_4px_14px_-2px_rgba(198,162,76,0.22),inset_0_1px_0_rgba(255,255,255,0.9)]">
        {/* Outer fine gold engraved border rule on the mat */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[6px] rounded-[16px] border border-[#C6A24C]/55"
        />

        {/* Four Delicate Engraved Gold Corner Brackets (strictly on the mat margin) */}
        {[
          'top-[3px] left-[3px]',
          'top-[3px] right-[3px] -scale-x-100',
          'bottom-[3px] left-[3px] -scale-y-100',
          'bottom-[3px] right-[3px] -scale-x-100 -scale-y-100',
        ].map((pos, idx) => (
          <svg
            key={idx}
            aria-hidden="true"
            viewBox="0 0 36 36"
            fill="none"
            className={`pointer-events-none absolute z-20 w-7 h-7 sm:w-8 sm:h-8 ${pos}`}
          >
            <path
              d="M4 28V12C4 7.5 7.5 4 12 4H28"
              stroke="#B88E32"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d="M8.5 22V13C8.5 10.5 10.5 8.5 13 8.5H22"
              stroke="#DFC072"
              strokeWidth="1"
              strokeLinecap="round"
            />
            <path d="M5 5L11 11" stroke="#C6A24C" strokeWidth="1.1" strokeLinecap="round" />
            <circle cx="8" cy="8" r="2.2" fill="#EAD18F" stroke="#8E6D20" strokeWidth="0.9" />
          </svg>
        ))}

        {/* Top Center Mini Gold Lotus Diamond Crest (above photo, zero overlap) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 z-20 px-2.5 py-0.5 rounded-full bg-gradient-to-b from-[#FFFDF8] to-[#F4E9D2] border border-[#C6A24C]/75 shadow-[0_2px_8px_rgba(138,106,31,0.22)] flex items-center gap-1.5"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#C6A24C]" />
          <span className="w-2 h-2 rotate-45 bg-[#7C2338] border border-[#EAD18F]" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#C6A24C]" />
        </div>

        {/* Recessed Inner Gold Bevel Hugging the Native 2:3 Portrait */}
        <div className="relative rounded-[12px] p-[2px] bg-gradient-to-b from-[#DFC072] via-[#C6A24C] to-[#987222] shadow-[inset_0_2px_6px_rgba(62,46,18,0.28)]">
          <figure className="relative overflow-hidden rounded-[10px] bg-[#EAE0CD] aspect-[2/3]">
            {children}
            {/* Subtle warm inner edge vignette */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[10px] shadow-[inset_0_0_18px_rgba(46,34,16,0.16)]"
            />
          </figure>
        </div>

        {/* Bottom Floating Engraved Gold Plaque resting cleanly on the lower mat border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-3 left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-2 px-4 py-1 rounded-full bg-gradient-to-r from-[#FFFDF8] via-[#FAF2E0] to-[#FFFDF8] border border-[#C6A24C]/80 shadow-[0_4px_14px_rgba(62,46,18,0.18)]"
        >
          <span className="text-[9px] text-[#C6A24C]">✦</span>
          <span className="font-editorial text-[11px] sm:text-xs font-semibold tracking-[0.22em] text-[#5A4314] whitespace-nowrap">
            V &amp; S · 2027
          </span>
          <span className="text-[9px] text-[#C6A24C]">✦</span>
        </div>
      </div>
    </div>
  );
}

export default PortraitArchFrame;