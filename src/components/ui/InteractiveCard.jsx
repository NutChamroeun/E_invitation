import { useRef } from 'react'
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion'

export default function InteractiveCard({ children, className = '', initial, whileInView, viewport, transition }) {
  const cardRef = useRef(null)
  const mx = useMotionValue(-200)
  const my = useMotionValue(-200)

  const sheen = useMotionTemplate`radial-gradient(260px circle at ${mx}px ${my}px, rgba(232,213,156,0.22), rgba(184,159,196,0.08) 45%, transparent 75%)`

  const handleMove = (e) => {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    mx.set(e.clientX - rect.left)
    my.set(e.clientY - rect.top)
  }

  const handleLeave = () => {
    mx.set(-200)
    my.set(-200)
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      initial={initial}
      whileInView={whileInView}
      viewport={viewport}
      transition={transition}
      whileHover={{ y: -3 }}
      className={`group relative overflow-hidden transition-[border-color,box-shadow] duration-300 hover:border-gold/75 hover:shadow-[0_22px_52px_rgba(62,39,77,0.12)] ${className}`}
    >
      <motion.div
        style={{ background: sheen }}
        className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        aria-hidden="true"
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  )
}