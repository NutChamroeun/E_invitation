import React from 'react';

export function KhmerUnionSymbol({ className = '' }) {
  return (
    <div className={`inline-flex items-center justify-center gap-2.5 my-1.5 ${className}`}>
      <span className="h-px w-9 bg-gradient-to-r from-transparent to-[#C6A24C]" aria-hidden="true" />
      <span className="relative inline-flex items-center justify-center px-3.5 py-0.5 rounded-full border border-[#EAD18F]/80 bg-gradient-to-r from-[#6E1E32] via-[#84263D] to-[#6E1E32] shadow-[0_4px_14px_rgba(124,35,56,0.28)]">
        <span className="font-khmer text-xs sm:text-sm text-[#FAF0D2] font-semibold tracking-wide">
          និង
        </span>
      </span>
      <span className="h-px w-9 bg-gradient-to-l from-transparent to-[#C6A24C]" aria-hidden="true" />
    </div>
  );
}

export default KhmerUnionSymbol;