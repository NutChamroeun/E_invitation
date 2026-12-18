import React from 'react';
import { prefersReducedMotion } from '../../hooks/useBidirectionalScroll';

const MOTES = [
  { id: 1, top: '12%', left: '12%', size: 3.5, delay: '0s', dur: '6.5s' },
  { id: 2, top: '22%', left: '84%', size: 4.5, delay: '1.1s', dur: '7.4s' },
  { id: 3, top: '34%', left: '8%', size: 3, delay: '2.4s', dur: '8.1s' },
  { id: 4, top: '44%', left: '91%', size: 4, delay: '0.6s', dur: '6.9s' },
  { id: 5, top: '56%', left: '16%', size: 3.5, delay: '1.9s', dur: '7.8s' },
  { id: 6, top: '63%', left: '82%', size: 5, delay: '2.9s', dur: '8.6s' },
  { id: 7, top: '74%', left: '11%', size: 3, delay: '0.9s', dur: '7.1s' },
  { id: 8, top: '82%', left: '87%', size: 4, delay: '2.1s', dur: '6.6s' },
  { id: 9, top: '18%', left: '54%', size: 2.5, delay: '3.2s', dur: '8.2s' },
  { id: 10, top: '49%', left: '48%', size: 3, delay: '1.5s', dur: '7.6s' },
  { id: 11, top: '89%', left: '34%', size: 3.5, delay: '2.7s', dur: '7.0s' },
  { id: 12, top: '91%', left: '68%', size: 3, delay: '0.4s', dur: '8.4s' },
];

export function GoldenParticles() {
  if (prefersReducedMotion()) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[1] overflow-hidden" aria-hidden="true">
      {MOTES.map((m) => (
        <span
          key={m.id}
          style={{
            top: m.top,
            left: m.left,
            width: m.size,
            height: m.size,
            animation: `gold-twinkle ${m.dur} ease-in-out ${m.delay} infinite`,
          }}
          className="absolute rounded-full bg-[#E8CE82] shadow-[0_0_10px_rgba(210,167,82,0.75)]"
        />
      ))}
    </div>
  );
}

export default GoldenParticles;