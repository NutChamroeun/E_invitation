/**
 * Soft lilac, pearl, and champagne petals drifting gently down the screen.
 */
const PETALS = [
  { left: '7%', size: 15, delay: '0s', duration: '18s', drift: '42px', opacity: 0.44, tone: '#D4BFE2' },
  { left: '21%', size: 13, delay: '4s', duration: '21s', drift: '-35px', opacity: 0.36, tone: '#E8D59C' },
  { left: '36%', size: 17, delay: '8s', duration: '19s', drift: '50px', opacity: 0.4, tone: '#B89FC4' },
  { left: '54%', size: 14, delay: '2s', duration: '23s', drift: '-38px', opacity: 0.38, tone: '#EFE6F5' },
  { left: '70%', size: 16, delay: '6s', duration: '17s', drift: '36px', opacity: 0.42, tone: '#CBB3DB' },
  { left: '85%', size: 14, delay: '10s', duration: '20s', drift: '-44px', opacity: 0.36, tone: '#E8D59C' },
  { left: '94%', size: 12, delay: '13s', duration: '22s', drift: '-26px', opacity: 0.32, tone: '#D9C8E6' },
]

export default function FloatingPetals() {
  return (
    <div className="pointer-events-none fixed inset-0 z-20 overflow-hidden" aria-hidden="true">
      {PETALS.map((p, i) => (
        <svg
          key={i}
          viewBox="0 0 24 34"
          className="animate-petal absolute -top-10"
          style={{
            left: p.left,
            width: p.size,
            height: p.size * 1.4,
            '--petal-delay': p.delay,
            '--petal-duration': p.duration,
            '--petal-drift': p.drift,
            '--petal-opacity': p.opacity,
          }}
        >
          <path
            d="M12 1C5 9 4 22 12 33C20 22 19 9 12 1Z"
            fill={p.tone}
            fillOpacity="0.72"
            stroke="#9D83AE"
            strokeWidth="0.55"
          />
          <path d="M12 6C11 14 11 22 12 29" stroke="#FAF8FC" strokeWidth="0.6" strokeOpacity="0.7" />
        </svg>
      ))}
    </div>
  )
}