/** Horizontal divider: gold lines, diamonds, flame scrolls and a small lotus. */
export default function KbachDivider({ className = '' }) {
  return (
    <svg
      viewBox="0 0 300 40"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M8 22H112M188 22H292" strokeWidth=".8" />
      <path d="M30 26H104M196 26H270" strokeWidth=".4" />
      <path d="M116 22l4-4 4 4-4 4zM176 22l4-4 4 4-4 4z" fill="currentColor" />
      <path d="M126 22c6-12 16-12 18-4M174 22c-6-12-16-12-18-4" />
      <path d="M126 22c6 8 12 8 14 4M174 22c-6 8-12 8-14 4" strokeWidth=".7" />
      <g transform="translate(150 28)">
        <path d="M0 0C-5-6-5-15 0-22C5-15 5-6 0 0Z" fill="currentColor" fillOpacity=".35" />
        <path d="M0 0C-9-3-12-10-11-16C-6-12-2-6 0 0ZM0 0C9-3 12-10 11-16C6-12 2-6 0 0Z" fill="currentColor" fillOpacity=".2" />
        <path d="M-12 2Q0 7 12 2" />
      </g>
      <circle cx="6" cy="22" r="1.6" fill="currentColor" stroke="none" />
      <circle cx="294" cy="22" r="1.6" fill="currentColor" stroke="none" />
    </svg>
  )
}