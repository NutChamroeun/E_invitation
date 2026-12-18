import React from 'react';
import { motion } from 'framer-motion';

export function MagneticButton({
  as = 'button',
  href,
  onClick,
  children,
  variant = 'primary',
  className = '',
  ...rest
}) {
  const variantClasses =
    variant === 'primary'
      ? 'bg-gradient-to-r from-[#8A6A1F] via-[#A07D28] to-[#5A4314] text-[#FBF8F1] border border-[#C6A24C]/70 shadow-[0_10px_24px_-6px_rgba(138,106,31,0.45)] hover:brightness-105'
      : 'bg-[#FFFDF9]/95 text-[#5A4314] border border-[#C6A24C]/60 shadow-[0_6px_18px_-6px_rgba(198,162,76,0.3)] hover:bg-[#FAF4E6]';

  const Component = as === 'a' ? motion.a : motion.button;

  return (
    <Component
      href={href}
      onClick={onClick}
      whileTap={{ scale: 0.97 }}
      whileHover={{ y: -1.5 }}
      transition={{ type: 'spring', stiffness: 420, damping: 26 }}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 font-khmer text-sm font-medium transition cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A24C] ${variantClasses} ${className}`}
      {...rest}
    >
      {children}
    </Component>
  );
}

export default MagneticButton;