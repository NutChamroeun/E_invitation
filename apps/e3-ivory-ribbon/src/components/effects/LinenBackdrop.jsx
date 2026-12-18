import React from 'react';

export function LinenBackdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#FBF8F1]"
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 opacity-80"
        style={{ backgroundImage: "url('/images/damask-tile.webp')", backgroundSize: '340px 340px' }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 18%, rgba(255,253,249,0.58) 0%, rgba(231,222,201,0.22) 65%, rgba(138,106,31,0.08) 100%)',
        }}
      />
    </div>
  );
}

export default LinenBackdrop;