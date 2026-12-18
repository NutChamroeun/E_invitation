import React from 'react';

export function MusicButton({
  isPlaying,
  onToggle,
  onNext,
  hasMultipleTracks = true,
  currentTrack,
  visible = true,
}) {
  if (!visible) return null;

  return (
    <div
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[60] flex items-center gap-1.5 rounded-full p-1.5 bg-[#322512]/88 backdrop-blur-md border border-[#C6A24C]/55 shadow-[0_10px_28px_rgba(46,34,16,0.36)]"
      role="group"
      aria-label="កម្មវិធីចាក់ភ្លេងមង្គលការ"
    >
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? 'ផ្អាកភ្លេង (Pause Music)' : 'ចាក់ភ្លេង (Play Music)'}
        title={currentTrack ? `${currentTrack.titleKh} — ${currentTrack.titleEn}` : 'Wedding Music'}
        className="relative w-11 h-11 rounded-full flex items-center justify-center cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EAD18F]"
      >
        {/* Outer rotating antique-gold & champagne-gold medallion */}
        <span
          aria-hidden="true"
          className={`absolute inset-0 rounded-full border-2 border-[#C6A24C] bg-gradient-to-br from-[#8D2941] via-[#762236] to-[#4E2F12] shadow-[inset_0_0_10px_rgba(234,209,143,0.32)] animate-medallion-spin ${
            isPlaying ? '' : 'animate-medallion-paused opacity-80'
          }`}
        >
          {/* Decorative medallion rim notches */}
          <span className="absolute top-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#EAD18F]" />
          <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#C6A24C]" />
          <span className="absolute left-1 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-[#C6A24C]/80" />
          <span className="absolute right-1 top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-[#C6A24C]/80" />
        </span>

        {/* Center musical glyph */}
        <span className="relative z-10 text-[#F7E6B7] text-lg leading-none select-none drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)]">
          ♫
        </span>

        {/* Subtle active pulse halo */}
        {isPlaying ? (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-0.5 rounded-full border border-[#EAD18F]/45 animate-ping opacity-30"
          />
        ) : null}
      </button>

      {hasMultipleTracks ? (
        <button
          type="button"
          onClick={onNext}
          aria-label="បទបន្ទាប់ (Next Song)"
          title="បទបន្ទាប់ · Next Song"
          className="w-9 h-9 rounded-full flex items-center justify-center text-[#F3DFAA] hover:text-white hover:bg-[#8A6A1F]/80 active:scale-95 transition cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EAD18F]"
        >
          <span className="text-sm leading-none select-none" aria-hidden="true">
            ⏭
          </span>
        </button>
      ) : null}
    </div>
  );
}

export default MusicButton;