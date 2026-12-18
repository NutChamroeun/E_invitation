import React from 'react';

export function LotusFlower({ className = 'w-9 h-9', color = '#C6A24C' }) {
  return (
    <svg viewBox="0 0 64 48" fill="none" className={className} aria-hidden="true">
      <path
        d="M32 6C27 15 25 24 32 36C39 24 37 15 32 6Z"
        stroke={color}
        strokeWidth="1.6"
        fill="#E8C2C6"
        fillOpacity="0.48"
      />
      <path
        d="M32 36C22 31 16 22 18 12C24 16 28 24 32 36Z"
        stroke={color}
        strokeWidth="1.5"
        fill="#F2D9D9"
        fillOpacity="0.42"
      />
      <path
        d="M32 36C42 31 48 22 46 12C40 16 36 24 32 36Z"
        stroke={color}
        strokeWidth="1.5"
        fill="#F2D9D9"
        fillOpacity="0.42"
      />
      <path
        d="M31 37C18 36 9 29 7 20C15 22 23 28 31 37Z"
        stroke={color}
        strokeWidth="1.35"
        fill={`${color}1F`}
      />
      <path
        d="M33 37C46 36 55 29 57 20C49 22 41 28 33 37Z"
        stroke={color}
        strokeWidth="1.35"
        fill={`${color}1F`}
      />
      <path d="M18 41H46" stroke={color} strokeWidth="1.3" strokeLinecap="round" opacity="0.75" />
      <circle cx="32" cy="41" r="2.2" fill="#8C2A42" stroke={color} strokeWidth="0.9" />
    </svg>
  );
}

export default LotusFlower;