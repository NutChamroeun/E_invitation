import React, { useCallback, useRef } from 'react';
import { prefersReducedMotion } from '../../hooks/useBidirectionalScroll';

const CORNER = '/images/gold-flourish-corner.webp';

function GoldFrame({ dark = false }) {
  const lineInset = 'calc(var(--fi) + var(--fc) * 0.11)';
  const lineStart = 'calc(var(--fi) + var(--fc) * 0.96)';
  const rule = dark
    ? 'absolute bg-gradient-to-r from-[#C6A24C] via-[#F4DF9E] to-[#C6A24C]'
    : 'absolute bg-gradient-to-r from-[#B8862E] via-[#D2A752] to-[#B8862E]';
  const ruleV = dark
    ? 'absolute bg-gradient-to-b from-[#C6A24C] via-[#F4DF9E] to-[#C6A24C]'
    : 'absolute bg-gradient-to-b from-[#B8862E] via-[#D2A752] to-[#B8862E]';
  const corner = `absolute w-[var(--fc)] h-[var(--fc)] object-contain select-none ${
    dark
      ? 'brightness-125 drop-shadow-[0_2px_4px_rgba(0,0,0,0.45)]'
      : 'drop-shadow-[0_1px_1px_rgba(110,80,20,0.18)]'
  }`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] [--fc:58px] [--fi:7px] sm:[--fc:74px] sm:[--fi:10px]"
    >
      <span className={`${rule} h-[1.5px]`} style={{ top: lineInset, left: lineStart, right: lineStart }} />
      <span className={`${rule} h-[1.5px]`} style={{ bottom: lineInset, left: lineStart, right: lineStart }} />
      <span className={`${ruleV} w-[1.5px]`} style={{ left: lineInset, top: lineStart, bottom: lineStart }} />
      <span className={`${ruleV} w-[1.5px]`} style={{ right: lineInset, top: lineStart, bottom: lineStart }} />

      <img src={CORNER} alt="" width="136" height="136" decoding="async" className={corner} style={{ top: 'var(--fi)', left: 'var(--fi)' }} />
      <img src={CORNER} alt="" width="136" height="136" decoding="async" className={`${corner} -scale-x-100`} style={{ top: 'var(--fi)', right: 'var(--fi)' }} />
      <img src={CORNER} alt="" width="136" height="136" decoding="async" className={`${corner} -scale-y-100`} style={{ bottom: 'var(--fi)', left: 'var(--fi)' }} />
      <img src={CORNER} alt="" width="136" height="136" decoding="async" className={`${corner} -scale-x-100 -scale-y-100`} style={{ bottom: 'var(--fi)', right: 'var(--fi)' }} />
    </div>
  );
}

const VARIANT_CLASSES = {
  ivory: 'couture-card',
  emerald:
    'bg-gradient-to-br from-[#163D33] via-[#1F5648] to-[#112F27] text-[#FAF6EC] shadow-[0_26px_60px_-16px_rgba(17,47,39,0.45),0_4px_18px_-4px_rgba(198,162,76,0.28)] ring-1 ring-[#C6A24C]/45',
  burgundy:
    'bg-gradient-to-br from-[#5B1729] via-[#7A2237] to-[#420E1C] text-[#FAF6EC] shadow-[0_26px_60px_-16px_rgba(66,14,28,0.48),0_4px_18px_-4px_rgba(198,162,76,0.28)] ring-1 ring-[#C6A24C]/45',
};

export function InteractiveCard({ children, variant = 'ivory', className = '', innerClassName = '' }) {
  const cardRef = useRef(null);
  const sheenRef = useRef(null);
  const isDark = variant === 'emerald' || variant === 'burgundy';

  const handlePointerMove = useCallback((e) => {
    if (e.pointerType !== 'mouse' || prefersReducedMotion()) return;
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotY = (x - 0.5) * 3.0;
    const rotX = (0.5 - y) * 2.4;
    card.style.transform = `perspective(1200px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
    if (sheenRef.current) {
      sheenRef.current.style.opacity = '1';
      sheenRef.current.style.background = isDark
        ? `radial-gradient(circle at ${(x * 100).toFixed(1)}% ${(y * 100).toFixed(1)}%, rgba(244,223,158,0.18), transparent 58%)`
        : `radial-gradient(circle at ${(x * 100).toFixed(1)}% ${(y * 100).toFixed(1)}%, rgba(255,247,220,0.34), transparent 58%)`;
    }
  }, [isDark]);

  const handlePointerLeave = useCallback(() => {
    if (cardRef.current) {
      cardRef.current.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg)';
    }
    if (sheenRef.current) {
      sheenRef.current.style.opacity = '0';
    }
  }, []);

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`${VARIANT_CLASSES[variant] || VARIANT_CLASSES.ivory} relative rounded-[20px] overflow-hidden transition-transform duration-300 ease-out will-change-transform ${className}`}
    >
      <div
        ref={sheenRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] opacity-0 transition-opacity duration-300"
      />
      <GoldFrame dark={isDark} />
      <div className={`relative z-[2] ${innerClassName}`}>{children}</div>
    </div>
  );
}

export default InteractiveCard;