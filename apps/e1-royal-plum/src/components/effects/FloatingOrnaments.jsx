import { motion, useScroll, useTransform } from 'framer-motion'

/**
 * Multi-depth floating Khmer diamond & lotus spark ornaments that drift
 * gently at different parallax speeds as the guest scrolls.
 */
export default function FloatingOrnaments() {
  const { scrollYProgress } = useScroll()
  const ySlow = useTransform(scrollYProgress, [0, 1], ['0%', '-12%'])
  const yMed = useTransform(scrollYProgress, [0, 1], ['0%', '-22%'])
  const yFast = useTransform(scrollYProgress, [0, 1], ['0%', '-30%'])

  return (
    <div className="pointer-events-none fixed inset-0 z-[5] overflow-hidden" aria-hidden="true">
      {/* Far depth layer */}
      <motion.div style={{ y: ySlow }} className="absolute inset-0">
        <motion.svg
          viewBox="0 0 40 40"
          animate={{ y: [0, -10, 0], rotate: [0, 8, 0] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[18%] left-[7%] h-7 w-7 text-gold/30 sm:h-9 sm:w-9"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        >
          <path d="M20 3L25 15L37 20L25 25L20 37L15 25L3 20L15 15Z" fill="currentColor" fillOpacity="0.14" />
        </motion.svg>

        <motion.svg
          viewBox="0 0 40 40"
          animate={{ y: [0, 12, 0], rotate: [0, -10, 0] }}
          transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[64%] right-[6%] h-8 w-8 text-lilac/45 sm:h-10 sm:w-10"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        >
          <path d="M20 4C15 12 15 24 20 34C25 24 25 12 20 4Z" fill="currentColor" fillOpacity="0.18" />
          <path d="M20 34C11 31 6 24 6 16C13 19 17 26 20 34ZM20 34C29 31 34 24 34 16C27 19 23 26 20 34Z" fill="currentColor" fillOpacity="0.1" />
        </motion.svg>
      </motion.div>

      {/* Mid depth layer */}
      <motion.div style={{ y: yMed }} className="absolute inset-0">
        <motion.svg
          viewBox="0 0 32 32"
          animate={{ y: [0, -8, 0], opacity: [0.28, 0.5, 0.28] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[42%] right-[10%] h-5 w-5 text-gold/40 sm:h-6 sm:w-6"
          fill="currentColor"
        >
          <path d="M16 2L19 13L30 16L19 19L16 30L13 19L2 16L13 13Z" />
        </motion.svg>
      </motion.div>

      {/* Near depth layer */}
      <motion.div style={{ y: yFast }} className="absolute inset-0">
        <motion.svg
          viewBox="0 0 32 32"
          animate={{ y: [0, 9, 0], rotate: [0, 12, 0] }}
          transition={{ duration: 6.8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[82%] left-[9%] h-5 w-5 text-gold/35 sm:h-6 sm:w-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        >
          <rect x="9" y="9" width="14" height="14" transform="rotate(45 16 16)" />
          <circle cx="16" cy="16" r="2" fill="currentColor" stroke="none" />
        </motion.svg>
      </motion.div>
    </div>
  )
}