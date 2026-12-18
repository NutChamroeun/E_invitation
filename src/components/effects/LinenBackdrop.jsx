import { motion, useScroll, useTransform } from 'framer-motion'
import { decor } from '../../lib/images'

/**
 * Main background pattern: ivory woven floral lace linen with gentle
 * scroll-linked parallax depth and a soft lavender-pearl glaze.
 */
export default function LinenBackdrop() {
  const { scrollYProgress } = useScroll()
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '-4%'])

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-linen" aria-hidden="true">
      <motion.div
        style={{
          y: bgY,
          backgroundImage: `url(${decor('bg-lace-linen')})`,
        }}
        className="absolute -inset-y-8 inset-x-0 scale-[1.03] bg-cover bg-center bg-no-repeat will-change-transform"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 45%, rgba(250,248,252,0.5) 0%, rgba(241,234,247,0.34) 60%, rgba(232,222,240,0.28) 100%)',
        }}
      />
    </div>
  )
}