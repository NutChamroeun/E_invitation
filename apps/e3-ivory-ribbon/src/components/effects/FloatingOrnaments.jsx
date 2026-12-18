import React from 'react';

export function FloatingOrnaments() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-[5] overflow-hidden select-none" aria-hidden="true">
      <div className="hidden lg:block absolute top-24 left-6 w-32 h-32 opacity-[0.11]">
        <img src="/images/gold-flourish-corner.webp" alt="" className="w-full h-full object-contain" />
      </div>
      <div className="hidden lg:block absolute bottom-24 right-6 w-32 h-32 opacity-[0.11] -scale-x-100 -scale-y-100">
        <img src="/images/gold-flourish-corner.webp" alt="" className="w-full h-full object-contain" />
      </div>
    </div>
  );
}

export default FloatingOrnaments;