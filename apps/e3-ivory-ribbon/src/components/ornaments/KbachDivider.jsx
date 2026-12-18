import React from 'react';

export function KbachDivider({ className = '', variant = 'gold' }) {
  const strokeColor = variant === 'plum' ? '#8A6A1F' : '#C6A24C';
  return (
    <div className={`flex items-center justify-center gap-3 select-none ${className}`} aria-hidden="true">
      <span
        className="h-px flex-1 max-w-24 sm:max-w-32"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${strokeColor}99 70%, ${strokeColor} 100%)`,
        }}
      />
      <svg width="46" height="18" viewBox="0 0 46 18" fill="none" className="shrink-0">
        <path
          d="M23 1.5L28.5 9L23 16.5L17.5 9L23 1.5Z"
          stroke={strokeColor}
          strokeWidth="1.25"
          fill={`${strokeColor}1F`}
        />
        <circle cx="23" cy="9" r="2.2" fill={strokeColor} />
        <path
          d="M14 9C10.5 5.2 6.5 5.2 2 9C6.5 12.8 10.5 12.8 14 9Z"
          stroke={strokeColor}
          strokeWidth="1.1"
          fill="none"
        />
        <path
          d="M32 9C35.5 5.2 39.5 5.2 44 9C39.5 12.8 35.5 12.8 32 9Z"
          stroke={strokeColor}
          strokeWidth="1.1"
          fill="none"
        />
      </svg>
      <span
        className="h-px flex-1 max-w-24 sm:max-w-32"
        style={{
          background: `linear-gradient(90deg, ${strokeColor} 0%, ${strokeColor}99 30%, transparent 100%)`,
        }}
      />
    </div>
  );
}

export default KbachDivider;