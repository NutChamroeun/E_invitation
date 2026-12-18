import { useId } from 'react'

/**
 * Modern-luxury Khmer wedding union symbol ("ជាគូនិង") framed by symmetrical
 * Kbach Phni Tes flame-scrolls and a delicate Romduol diamond-cartouche medallion.
 */
export default function KhmerUnionSymbol({ className = '', compact = false }) {
  const id = useId().replace(/:/g, '')

  if (compact) {
    return (
      <span className={`inline-flex items-center gap-2 align-middle ${className}`}>
        <svg viewBox="0 0 36 16" className="h-3.5 w-8 text-gold" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
          <path d="M2 8H24M24 8C27 3 32 3 34 8C32 13 27 13 24 8Z" />
          <circle cx="29" cy="8" r="1.4" fill="currentColor" stroke="none" />
        </svg>
        <span className="font-moul text-xs text-gold-dark sm:text-sm">ជាគូនិង</span>
        <svg viewBox="0 0 36 16" className="h-3.5 w-8 -scale-x-100 text-gold" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
          <path d="M2 8H24M24 8C27 3 32 3 34 8C32 13 27 13 24 8Z" />
          <circle cx="29" cy="8" r="1.4" fill="currentColor" stroke="none" />
        </svg>
      </span>
    )
  }

  return (
    <div className={`relative my-1.5 flex items-center justify-center ${className}`} aria-label="united with">
      <svg
        viewBox="0 0 300 54"
        className="h-11 w-64 sm:h-12 sm:w-72"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`ku${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#9B7820" />
            <stop offset="0.5" stopColor="#D8B65A" />
            <stop offset="1" stopColor="#9B7820" />
          </linearGradient>
        </defs>

        {/* Left & Right tapering gold hairlines */}
        <path d="M10 27H72M228 27H290" stroke={`url(#ku${id})`} strokeWidth="0.9" strokeLinecap="round" />
        <circle cx="8" cy="27" r="1.8" fill="#C6A24C" />
        <circle cx="292" cy="27" r="1.8" fill="#C6A24C" />

        {/* Left Kbach Phni Tes flame-scroll flourish */}
        <path
          d="M72 27C78 17 88 15 94 22C90 24 87 21 88 18M72 27C78 37 88 39 94 32C90 30 87 33 88 36"
          stroke={`url(#ku${id})`}
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        <path d="M58 27L63 23L68 27L63 31Z" fill="#C6A24C" fillOpacity="0.45" stroke="#C6A24C" strokeWidth="0.7" />

        {/* Right Kbach Phni Tes flame-scroll flourish (mirror) */}
        <path
          d="M228 27C222 17 212 15 206 22C210 24 213 21 212 18M228 27C222 37 212 39 206 32C210 30 213 33 212 36"
          stroke={`url(#ku${id})`}
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        <path d="M242 27L237 23L232 27L237 31Z" fill="#C6A24C" fillOpacity="0.45" stroke="#C6A24C" strokeWidth="0.7" />

        {/* Wide Khmer Cartouche Medallion for ជាគូនិង */}
        <path
          d="M112 10H188C194 18 200 22 206 27C200 32 194 36 188 44H112C106 36 100 32 94 27C100 22 106 18 112 10Z"
          fill="#FAF8FC"
          fillOpacity="0.82"
          stroke={`url(#ku${id})`}
          strokeWidth="1.15"
        />
        <path
          d="M115 13.5H185C190 20 195 23 200 27C195 31 190 34 185 40.5H115C110 34 105 31 100 27C105 23 110 20 115 13.5Z"
          stroke="#B89FC4"
          strokeOpacity="0.65"
          strokeWidth="0.75"
        />

        {/* Top & Bottom Khmer Crown Diamonds */}
        <path d="M150 5L152.5 9L150 11L147.5 9Z" fill="#C6A24C" />
        <path d="M150 49L152.5 45L150 43L147.5 45Z" fill="#C6A24C" />
      </svg>

      {/* Authentic Khmer "ជាគូនិង" centered inside the cartouche */}
      <span className="font-moul pointer-events-none absolute text-[11px] text-plum sm:text-xs">
        ជាគូនិង
      </span>
    </div>
  )
}

/**
 * Traditional Khmer auspicious framing flourish (inspired by ៙ Phnek Moan & Kbach Chann)
 * used around the wedding date & venue in the Hero section.
 */
export function KhmerAuspiciousFrame({ children, className = '' }) {
  return (
    <div className={`relative flex flex-col items-center px-6 py-3 ${className}`}>
      <svg
        viewBox="0 0 24 80"
        className="pointer-events-none absolute top-1/2 left-0 h-16 w-5 -translate-y-1/2 text-gold/80 sm:h-20 sm:w-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M20 4C11 10 9 20 9 32C9 37 5 39 2 40C5 41 9 43 9 48C9 60 11 70 20 76" />
        <path d="M14 26C10 29 10 35 14 38M14 54C10 51 10 45 14 42" strokeWidth="0.8" />
        <circle cx="3.5" cy="40" r="1.5" fill="currentColor" stroke="none" />
      </svg>

      {children}

      <svg
        viewBox="0 0 24 80"
        className="pointer-events-none absolute top-1/2 right-0 h-16 w-5 -translate-y-1/2 -scale-x-100 text-gold/80 sm:h-20 sm:w-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="M20 4C11 10 9 20 9 32C9 37 5 39 2 40C5 41 9 43 9 48C9 60 11 70 20 76" />
        <path d="M14 26C10 29 10 35 14 38M14 54C10 51 10 45 14 42" strokeWidth="0.8" />
        <circle cx="3.5" cy="40" r="1.5" fill="currentColor" stroke="none" />
      </svg>
    </div>
  )
}