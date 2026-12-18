/** Line icons for the traditional ceremonies (48×48, gold stroke). */
const ICONS = {
  procession: (
    <>
      <path d="M9 33H39M12 33Q24 40 36 33M20 39H28M22 37.5V39M26 37.5V39" />
      <circle cx="17" cy="29.5" r="3.2" />
      <circle cx="24" cy="29.5" r="3.2" />
      <circle cx="31" cy="29.5" r="3.2" />
      <circle cx="20.5" cy="23.8" r="3.2" />
      <circle cx="27.5" cy="23.8" r="3.2" />
      <circle cx="24" cy="18" r="3.2" />
      <path d="M24 14.8C23 11 25.5 9 28 8.5M24 13C21.5 11.5 20 11.8 19 12.5" />
    </>
  ),
  chanting: (
    <>
      <path d="M24 9C21 13 21.5 16.5 24 16.5S27 13 24 9Z" />
      <path d="M22 18H26V31H22Z" />
      <path d="M11 31Q24 45 37 31Z" />
      <path d="M15 32Q16 25 21 31M33 32Q32 25 27 31" />
      <path d="M14 39.5H34" strokeWidth=".8" />
    </>
  ),
  blessing: (
    <>
      <path d="M24 5C22 8 22 10.5 24 11.5C26 10.5 26 8 24 5Z" />
      <path d="M20 14H28L30 19H18Z" />
      <path d="M17 21H31L33 27H15Z" />
      <path d="M14 29H34L36 35H12Z" />
      <path d="M18 37H30L28 42H20Z" />
      <path d="M24 11.5V14" />
    </>
  ),
  haircut: (
    <>
      <circle cx="15" cy="36" r="5" />
      <circle cx="33" cy="36" r="5" />
      <path d="M18 32L32 8M30 32L16 8" />
      <circle cx="24" cy="21.6" r="1.1" fill="currentColor" />
      <path d="M38 12c4 2 4 6 0 8s-3 6 1 7" strokeWidth=".9" />
    </>
  ),
  sompeah: (
    <>
      <path d="M24 7C21 11 19 19 19 27L17 33C16 36.5 18 39.5 21 39.5H27C30 39.5 32 36.5 31 33L29 27C29 19 27 11 24 7Z" />
      <path d="M24 9.5V39.5" strokeWidth=".8" />
      <path d="M21.2 27C20.4 24.5 20.4 22 21.2 19.5M26.8 27C27.6 24.5 27.6 22 26.8 19.5" strokeWidth=".8" />
      <path d="M17 39.5H31L32 44H16Z" />
    </>
  ),
  reception: (
    <>
      <g transform="rotate(-14 16 22)">
        <path d="M11 9H21C21 17 19.5 22 16 22S11 17 11 9Z" />
        <path d="M16 22V35M12 35H20M11.5 13H20.5" />
      </g>
      <g transform="rotate(14 32 22)">
        <path d="M27 9H37C37 17 35.5 22 32 22S27 17 27 9Z" />
        <path d="M32 22V35M28 35H36M27.5 13H36.5" />
      </g>
      <path d="M24 2.5V7M21.8 4.8H26.2M30 3l1 1.5M18 3l-1 1.5" strokeWidth=".9" />
    </>
  ),
}

export default function CeremonyIcon({ name, className = '' }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONS[name] ?? ICONS.blessing}
    </svg>
  )
}