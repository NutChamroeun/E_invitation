import { useId } from 'react'
import { motion } from 'framer-motion'

const PETAL = 'M0 0C-14-16-12-42 0-60C12-42 14-16 0 0Z'
const BACK = [-78, -52, 52, 78]
const FRONT = [-30, 30, -56, 56]

/**
 * A golden lotus that blooms open — petals unfold from the centre.
 * Set `bloom={false}` to render it already open (no animation).
 */
export default function LotusFlower({ className = '', delay = 0, bloom = true, duration = 1.6 }) {
  const id = useId().replace(/:/g, '')
  const petal = (angle, i, layer) => {
    const scale = layer === 'back' ? 0.92 : layer === 'front' ? (Math.abs(angle) > 40 ? 0.78 : 0.9) : 1
    const target = { rotate: angle, scale, opacity: 1 }
    return (
      <motion.path
        key={`${layer}${i}`}
        d={PETAL}
        fill={`url(#${layer === 'back' ? `lb${id}` : `lf${id}`})`}
        stroke="#8a6a1c"
        strokeWidth="0.8"
        style={{ originX: 0.5, originY: 1 }}
        initial={bloom ? { rotate: 0, scale: 0.35, opacity: 0 } : target}
        animate={target}
        transition={{ duration, delay: delay + (layer === 'back' ? 0.15 : 0.3) + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
      />
    )
  }

  return (
    <svg viewBox="0 0 120 100" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`lf${id}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#b8892b" />
          <stop offset=".55" stopColor="#f3d98b" />
          <stop offset="1" stopColor="#fff3c9" />
        </linearGradient>
        <linearGradient id={`lb${id}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#9c7424" />
          <stop offset="1" stopColor="#e8cf8f" />
        </linearGradient>
      </defs>
      <motion.path
        d="M14 84Q60 100 106 84Q60 92 14 84Z"
        fill="#D4AF37"
        fillOpacity=".55"
        initial={bloom ? { opacity: 0, scaleX: 0.2 } : false}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ duration: 1, delay }}
        style={{ originX: 0.5 }}
      />
      <g transform="translate(60 82)">
        {BACK.map((a, i) => petal(a, i, 'back'))}
        {FRONT.map((a, i) => petal(a, i, 'front'))}
        {petal(0, 0, 'center')}
      </g>
      <motion.g
        initial={bloom ? { opacity: 0 } : false}
        animate={{ opacity: 1 }}
        transition={{ delay: delay + duration * 0.8, duration: 0.8 }}
        fill="#fff6d6"
      >
        <circle cx="60" cy="24" r="1.4" />
        <circle cx="54" cy="29" r="1" />
        <circle cx="66" cy="29" r="1" />
      </motion.g>
    </svg>
  )
}