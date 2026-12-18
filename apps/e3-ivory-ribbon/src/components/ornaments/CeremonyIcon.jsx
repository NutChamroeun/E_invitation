import React from 'react';

export function CeremonyIcon({ type = 'lotus', className = 'w-5 h-5' }) {
  switch (type) {
    case 'procession':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" className={className} aria-hidden="true">
          <path d="M12 3L15 8H9L12 3Z" />
          <path d="M6 11H18L16.5 19H7.5L6 11Z" />
          <path d="M4 11H20" strokeLinecap="round" />
          <path d="M9 21H15" strokeLinecap="round" />
        </svg>
      );
    case 'rings':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" className={className} aria-hidden="true">
          <circle cx="9.5" cy="13.5" r="5" />
          <circle cx="14.5" cy="13.5" r="5" />
          <path d="M12 5L13.6 7.2L12 8.8L10.4 7.2L12 5Z" />
        </svg>
      );
    case 'scissors':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" className={className} aria-hidden="true">
          <circle cx="6.5" cy="6.5" r="2.5" />
          <circle cx="6.5" cy="17.5" r="2.5" />
          <path d="M8.6 8.1L19 17.5" strokeLinecap="round" />
          <path d="M8.6 15.9L19 6.5" strokeLinecap="round" />
        </svg>
      );
    case 'knot':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" className={className} aria-hidden="true">
          <path d="M12 5C9 8 7 11 12 15C17 11 15 8 12 5Z" />
          <path d="M5 13C8 13 10 15 12 19C14 15 16 13 19 13" strokeLinecap="round" />
        </svg>
      );
    case 'banquet':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" className={className} aria-hidden="true">
          <path d="M8 3H16L14.8 10.5C14.6 12 13.4 13 12 13C10.6 13 9.4 12 9.2 10.5L8 3Z" />
          <path d="M12 13V20" strokeLinecap="round" />
          <path d="M8.5 20H15.5" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" className={className} aria-hidden="true">
          <path d="M12 4C9.5 8.5 9 13 12 18C15 13 14.5 8.5 12 4Z" />
          <path d="M12 18C7.5 16 5 12 6 7.5C8.5 9.5 10.5 13 12 18Z" />
          <path d="M12 18C16.5 16 19 12 18 7.5C15.5 9.5 13.5 13 12 18Z" />
        </svg>
      );
  }
}

export default CeremonyIcon;