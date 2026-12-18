import React from 'react';

const POSITION_CLASSES = {
  'top-left': 'top-1.5 left-1.5',
  'top-right': 'top-1.5 right-1.5 -scale-x-100',
  'bottom-left': 'bottom-1.5 left-1.5 -scale-y-100',
  'bottom-right': 'bottom-1.5 right-1.5 -scale-x-100 -scale-y-100',
};

export function KbachCorner({ position = 'top-left', sizeClass = 'w-14 h-14 sm:w-16 sm:h-16', className = '' }) {
  const posClass = POSITION_CLASSES[position] || POSITION_CLASSES['top-left'];
  return (
    <img
      src="/images/gold-flourish-corner.webp"
      alt=""
      aria-hidden="true"
      width="160"
      height="160"
      decoding="async"
      className={`pointer-events-none select-none absolute z-10 ${posClass} ${sizeClass} object-contain opacity-95 drop-shadow-[0_2px_4px_rgba(138,106,31,0.18)] ${className}`}
    />
  );
}

export function KbachFrameCorners({ sizeClass = 'w-13 h-13 sm:w-16 sm:h-16' }) {
  return (
    <>
      <KbachCorner position="top-left" sizeClass={sizeClass} />
      <KbachCorner position="top-right" sizeClass={sizeClass} />
      <KbachCorner position="bottom-left" sizeClass={sizeClass} />
      <KbachCorner position="bottom-right" sizeClass={sizeClass} />
    </>
  );
}

export default KbachCorner;