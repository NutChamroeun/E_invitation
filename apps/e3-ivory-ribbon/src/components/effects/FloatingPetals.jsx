import React from 'react';
import { motion } from 'framer-motion';
import { prefersReducedMotion } from '../../hooks/useBidirectionalScroll';

// Multi-depth ivory & champagne-gold silk petals with organic breeze sway and 3D tumble
const AMBIENT_PETALS = [
  { id: 1, left: '7%', size: 11, duration: 15, delay: 0.3, driftX: [0, 28, -14, 18, 0], blur: 0, opacity: 0.56 },
  { id: 2, left: '19%', size: 8, duration: 19, delay: 3.1, driftX: [0, -22, 16, -12, 0], blur: 0.6, opacity: 0.42 },
  { id: 3, left: '33%', size: 12, duration: 16.5, delay: 1.4, driftX: [0, 24, -18, 20, 0], blur: 0, opacity: 0.52 },
  { id: 4, left: '48%', size: 9, duration: 21, delay: 5.2, driftX: [0, -18, 26, -10, 0], blur: 0.8, opacity: 0.38 },
  { id: 5, left: '62%', size: 11, duration: 15.8, delay: 2.3, driftX: [0, 30, -16, 12, 0], blur: 0, opacity: 0.54 },
  { id: 6, left: '76%', size: 10, duration: 18.2, delay: 4.4, driftX: [0, -26, 18, -14, 0], blur: 0.4, opacity: 0.48 },
  { id: 7, left: '89%', size: 9, duration: 16.8, delay: 0.9, driftX: [0, -20, 14, -18, 0], blur: 0, opacity: 0.50 },
  { id: 8, left: '41%', size: 7, duration: 22.5, delay: 7.0, driftX: [0, 18, -22, 16, 0], blur: 1, opacity: 0.34 },
  { id: 9, left: '83%', size: 12, duration: 17.4, delay: 6.1, driftX: [0, -28, 12, -20, 0], blur: 0, opacity: 0.46 },
];

const BURST_PETALS = Array.from({ length: 18 }, (_, idx) => {
  const angle = (idx / 18) * Math.PI * 2;
  const dist = 90 + (idx % 4) * 42;
  return {
    id: idx,
    tx: Math.cos(angle) * dist,
    ty: Math.sin(angle) * dist - 32,
    rot: (idx % 2 === 0 ? 1 : -1) * (95 + idx * 14),
    size: 8 + (idx % 3) * 3.5,
    delay: (idx % 6) * 0.03,
  };
});

export function FloatingPetals({ burst = false }) {
  if (prefersReducedMotion()) return null;

  if (burst) {
    return (
      <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center overflow-hidden" aria-hidden="true">
        {BURST_PETALS.map((p) => (
          <motion.span
            key={p.id}
            initial={{ opacity: 0, x: 0, y: 0, scale: 0.35, rotate: 0 }}
            animate={{
              opacity: [0, 0.95, 0.78, 0],
              x: p.tx,
              y: p.ty,
              scale: [0.35, 1.12, 0.82],
              rotate: p.rot,
            }}
            transition={{ duration: 1.55, delay: p.delay, ease: [0.22, 1, 0.36, 1] }}
            style={{ width: p.size, height: p.size * 1.38 }}
            className={`absolute rounded-[80%_20%_75%_25%] shadow-[0_2px_10px_rgba(198,162,76,0.38)] ${p.id % 3 === 0 ? "bg-gradient-to-br from-[#FFF9FA] via-[#F3D1D6] to-[#C98591]" : "bg-gradient-to-br from-[#FFFDF9] via-[#F5E6C3] to-[#C6A24C]"}`}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="pointer-events-none fixed inset-0 z-[2] overflow-hidden" aria-hidden="true">
      {AMBIENT_PETALS.map((p) => (
        <motion.span
          key={p.id}
          initial={{ y: -28, x: 0, opacity: 0, rotate: 0, rotateX: 0, rotateY: 0 }}
          animate={{
            y: ['-4vh', '106vh'],
            x: p.driftX,
            opacity: [0, p.opacity, p.opacity, p.opacity * 0.8, 0],
            rotate: [0, 145, 290, 410],
            rotateX: [0, 55, -35, 65, 0],
            rotateY: [0, -45, 50, -30, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            left: p.left,
            width: p.size,
            height: p.size * 1.4,
            filter: p.blur ? `blur(${p.blur}px)` : undefined,
          }}
          className={`absolute top-0 rounded-[78%_22%_74%_26%] shadow-[0_1px_5px_rgba(198,162,76,0.22)] ${p.id % 3 === 0 ? "bg-gradient-to-br from-[#FFF9FA] via-[#F2D3D7] to-[#D498A1]/80" : "bg-gradient-to-br from-[#FFFDF8] via-[#F4E7CA] to-[#C6A24C]/80"}`}
        />
      ))}
    </div>
  );
}

export default FloatingPetals;