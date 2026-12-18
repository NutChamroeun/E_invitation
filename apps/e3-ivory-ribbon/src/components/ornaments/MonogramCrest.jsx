import React from 'react';

export function MonogramCrest({ initials = ['V', 'S'], className = '' }) {
  const [first, second] = initials;
  return (
    <div className={`inline-flex flex-col items-center select-none ${className}`} aria-hidden="true">
      <div className="relative w-16 h-16 sm:w-18 sm:h-18 flex items-center justify-center">
        {/* Outer rotating fine dashed gold halo */}
        <svg viewBox="0 0 88 88" fill="none" className="absolute inset-0 w-full h-full">
          <defs>
            <linearGradient id="monoGold" x1="0" y1="0" x2="88" y2="88" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#9A7222" />
              <stop offset="45%" stopColor="#EED68D" />
              <stop offset="100%" stopColor="#8A6A1F" />
            </linearGradient>
          </defs>
          <circle cx="44" cy="44" r="41" stroke="url(#monoGold)" strokeWidth="1.2" strokeDasharray="2 4.5" />
          <circle cx="44" cy="44" r="35" stroke="url(#monoGold)" strokeWidth="1.6" />
          <circle cx="44" cy="44" r="31.5" stroke="#7C2338" strokeWidth="0.7" strokeOpacity="0.45" />
          {/* Four cardinal diamond studs */}
          <path d="M44 1L46.5 4.5L44 8L41.5 4.5Z" fill="#C6A24C" />
          <path d="M44 80L46.5 83.5L44 87L41.5 83.5Z" fill="#C6A24C" />
          <path d="M1 44L4.5 41.5L8 44L4.5 46.5Z" fill="#C6A24C" />
          <path d="M80 44L83.5 41.5L87 44L83.5 46.5Z" fill="#C6A24C" />
        </svg>

        {/* Inner ivory-gold crest disc */}
        <div className="relative w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-gradient-to-b from-[#FFFDF7] to-[#F3E6C9] shadow-[inset_0_1px_5px_rgba(138,106,31,0.22)] flex items-center justify-center">
          <span className="font-editorial text-lg sm:text-xl font-bold tracking-tight text-[#5A4314] -mr-0.5">
            {first}
          </span>
          <span className="font-editorial italic text-xs text-[#7C2338] mx-0.5">&amp;</span>
          <span className="font-editorial text-lg sm:text-xl font-bold tracking-tight text-[#5A4314] -ml-0.5">
            {second}
          </span>
        </div>
      </div>
    </div>
  );
}

export default MonogramCrest;