import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { FloatingPetals } from '../effects/FloatingPetals';
import { prefersReducedMotion } from '../../hooks/useBidirectionalScroll';

/**
 * Reusable Borderless Calligraphic Guest Crest
 * Used on the live `/invite/:guestSlug` cover and in the `/dashboard` Live Preview.
 */
export function GuestCalligraphyCrest({ guestName, className = '' }) {
  if (!guestName) return null;

  // Compact, dainty royal lettering with generous clearance above the VS wax seal
  const len = Array.from(guestName).length;
  const nameSizeClass =
    len > 26
      ? 'text-[12.5px] sm:text-[14px] leading-[1.55]'
      : len > 17
      ? 'text-[14px] sm:text-[15.5px] leading-[1.55]'
      : 'text-[15.5px] sm:text-[17.5px] leading-[1.55]';

  return (
    <div
      className={`pointer-events-none select-none flex flex-col items-center text-center px-4 py-1.5 ${className}`}
      style={{
        background:
          'radial-gradient(ellipse at 50% 50%, rgba(255,253,248,0.92) 0%, rgba(252,247,236,0.78) 46%, rgba(250,245,235,0) 76%)',
      }}
    >
      {/* Dainty Khmer Filigree Crown with Royal Burgundy Jewel */}
      <svg
        width="82"
        height="16"
        viewBox="0 0 108 22"
        fill="none"
        aria-hidden="true"
        className="mb-0.5 drop-shadow-[0_1px_1px_rgba(255,253,248,0.9)]"
      >
        <path
          d="M6 16C20 16 30 11 41 11C47 11 51 6.5 54 2.5C57 6.5 61 11 67 11C78 11 88 16 102 16"
          stroke="#C6A24C"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <path d="M54 6.5L57.5 11.5L54 16L50.5 11.5L54 6.5Z" fill="#7C2338" stroke="#EAD18F" strokeWidth="0.9" />
        <circle cx="34" cy="13.5" r="1.4" fill="#C6A24C" />
        <circle cx="74" cy="13.5" r="1.4" fill="#C6A24C" />
      </svg>

      <p className="font-editorial italic text-[8.5px] sm:text-[9.5px] uppercase tracking-[0.24em] text-[#9A7426] leading-none mb-0.5">
        Cordially Inviting
      </p>

      <div className="flex items-center justify-center gap-1.5">
        <span className="h-px w-3.5 bg-gradient-to-r from-transparent to-[#C6A24C]" aria-hidden="true" />
        <p className="font-khmer text-[10.5px] sm:text-[11.5px] font-semibold tracking-[0.03em] text-[#8A6A1F] leading-snug">
          សូមគោរពអញ្ជើញ
        </p>
        <span className="h-px w-3.5 bg-gradient-to-l from-transparent to-[#C6A24C]" aria-hidden="true" />
      </div>

      {/* Compact Royal Burgundy Letterpress Guest Name */}
      <p
        data-testid="cover-guest-name"
        style={{ textWrap: 'balance' }}
        className={`font-khmer font-bold text-[#5C1A2C] mt-0.5 max-w-[215px] sm:max-w-[255px] break-words drop-shadow-[0_1px_0_rgba(255,253,248,0.98)] ${nameSizeClass}`}
      >
        {guestName}
      </p>

      {/* Delicate Bottom Gold Flourish */}
      <div className="mt-1 flex items-center gap-1" aria-hidden="true">
        <span className="h-px w-6 bg-gradient-to-r from-transparent to-[#C6A24C]" />
        <span className="w-1 h-1 rotate-45 bg-[#C6A24C]" />
        <span className="w-1 h-1 rounded-full bg-[#7C2338]/75" />
        <span className="w-1 h-1 rotate-45 bg-[#C6A24C]" />
        <span className="h-px w-6 bg-gradient-to-l from-transparent to-[#C6A24C]" />
      </div>
    </div>
  );
}

export function OpeningEnvelope({
  guestName = '',
  isOpen,
  onOpenStart,
  onDoorsSwingStart,
  onOpened,
}) {
  const overlayRef = useRef(null);
  const stageRef = useRef(null);
  const backdropRef = useRef(null);
  const videoRef = useRef(null);
  const leftDoorRef = useRef(null);
  const rightDoorRef = useRef(null);
  const seamGlowRef = useRef(null);
  const crestWrapRef = useRef(null);
  const promptRef = useRef(null);

  const hasStartedRef = useRef(false);
  const doorsTriggeredRef = useRef(false);
  const safetyTimerRef = useRef(null);

  const [petalBurst, setPetalBurst] = useState(false);

  // Pre-decode unribboned doors image on mount so handoff has 0ms decode flash
  useEffect(() => {
    const preImg = new Image();
    preImg.src = '/images/intro-doors-unribboned.webp';
    if (typeof preImg.decode === 'function') {
      preImg.decode().catch(() => {});
    }
    return () => {
      if (safetyTimerRef.current) {
        window.clearTimeout(safetyTimerRef.current);
      }
    };
  }, []);

  const trigger3DDoors = useCallback(() => {
    if (doorsTriggeredRef.current) return;
    doorsTriggeredRef.current = true;

    if (safetyTimerRef.current) {
      window.clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }

    onDoorsSwingStart?.();
    setPetalBurst(true);

    const tl = gsap.timeline({
      onComplete: () => {
        onOpened?.();
      },
    });

    // Cross-fade video layer (0.24s) into the pre-decoded 3D unribboned doors right behind it
    if (videoRef.current) {
      tl.to(
        videoRef.current,
        {
          autoAlpha: 0,
          duration: 0.24,
          ease: 'power1.out',
        },
        0
      );
    }

    // Golden vertical seam glow flare & dissipate
    if (seamGlowRef.current) {
      tl.fromTo(
        seamGlowRef.current,
        { autoAlpha: 0, scaleY: 0.72 },
        { autoAlpha: 0.95, scaleY: 1, duration: 0.24, ease: 'power2.out' },
        0
      ).to(
        seamGlowRef.current,
        { autoAlpha: 0, scaleX: 2.4, duration: 0.72, ease: 'power2.out' },
        0.22
      );
    }

    // 3D double doors swing open (±108°, power2.inOut — zero initial stall)
    if (leftDoorRef.current && rightDoorRef.current) {
      tl.to(
        leftDoorRef.current,
        {
          rotateY: -108,
          duration: 1.32,
          ease: 'power2.inOut',
        },
        0.04
      ).to(
        rightDoorRef.current,
        {
          rotateY: 108,
          duration: 1.32,
          ease: 'power2.inOut',
        },
        0.04
      );
    }

    // Fade away outer desktop raw-linen frame & overlay cleanly near end of door swing
    if (backdropRef.current) {
      tl.to(
        backdropRef.current,
        {
          autoAlpha: 0,
          duration: 0.58,
          ease: 'power2.inOut',
        },
        0.74
      );
    }

    if (overlayRef.current) {
      tl.to(
        overlayRef.current,
        {
          autoAlpha: 0,
          duration: 0.36,
          ease: 'power1.out',
        },
        1.04
      );
    }
  }, [onDoorsSwingStart, onOpened]);

  const handleTapOpen = useCallback(() => {
    if (hasStartedRef.current || isOpen) return;
    hasStartedRef.current = true;

    // 0ms instant audio start on the very first click tick!
    onOpenStart?.();

    if (prefersReducedMotion()) {
      onDoorsSwingStart?.();
      gsap.to(overlayRef.current, {
        autoAlpha: 0,
        duration: 0.42,
        ease: 'power2.out',
        onComplete: () => onOpened?.(),
      });
      return;
    }

    // Fade out guest crest & bottom tap hint gracefully as ribbon unties
    if (crestWrapRef.current) {
      gsap.to(crestWrapRef.current, { autoAlpha: 0, y: -6, duration: 0.28, ease: 'power2.out' });
    }
    if (promptRef.current) {
      gsap.to(promptRef.current, { autoAlpha: 0, y: 6, duration: 0.24, ease: 'power2.out' });
    }

    // 2.8s safety timer for mobile in-app browsers (Telegram / Facebook / LINE)
    safetyTimerRef.current = window.setTimeout(() => {
      trigger3DDoors();
    }, 2800);

    const vid = videoRef.current;
    if (!vid) {
      trigger3DDoors();
      return;
    }

    vid.currentTime = 0;
    const playPromise = vid.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Fallback directly to 3D doors if video autoplay is blocked by Low Power Mode
        trigger3DDoors();
      });
    }
  }, [isOpen, onOpenStart, onDoorsSwingStart, onOpened, trigger3DDoors]);

  const handleVideoTimeUpdate = useCallback(() => {
    const vid = videoRef.current;
    if (!vid || doorsTriggeredRef.current) return;
    if (vid.duration > 0 && vid.duration - vid.currentTime <= 0.24) {
      trigger3DDoors();
    }
  }, [trigger3DDoors]);

  if (isOpen) return null;

  return (
    <div
      ref={overlayRef}
      onClick={handleTapOpen}
      role="button"
      tabIndex={0}
      aria-label={
        guestName
          ? `សូមគោរពអញ្ជើញ ${guestName} — ចុចដើម្បីបើកធៀបអញ្ជើញ`
          : 'ចុចដើម្បីបើកធៀបអញ្ជើញ (Tap anywhere to open wedding invitation)'
      }
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleTapOpen();
        }
      }}
      className="fixed inset-0 z-50 flex items-center justify-center cursor-pointer select-none overflow-hidden focus:outline-none"
    >
      {/* Desktop/tablet warm raw-linen gallery backdrop (never upscales the 720:874 portrait) */}
      <div
        ref={backdropRef}
        aria-hidden="true"
        className="absolute inset-0 bg-[#E7DEC9]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 50%, rgba(255,252,245,0.38) 0%, rgba(138,106,31,0.14) 100%), url('/images/damask-tile.webp')",
          backgroundSize: 'cover, 300px 300px',
        }}
      />

      {/* Aspect-locked gatefold stage: full-bleed on mobile, native 720:874 framed portrait on sm+ */}
      <div
        ref={stageRef}
        style={{ perspective: '1600px' }}
        className="relative h-dvh w-full sm:h-[min(92dvh,840px)] sm:w-auto sm:aspect-[720/874] sm:rounded-[24px] sm:shadow-[0_30px_80px_rgba(46,34,16,0.32),0_0_0_1px_rgba(198,162,76,0.45)] overflow-visible"
      >
        {/* z-20: Pre-decoded 3D Left & Right Unribboned Double Doors sitting behind the video */}
        <div className="pointer-events-none absolute inset-0 z-20 flex preserve-3d">
          {/* Left Door (0% .. 50%) */}
          <div
            ref={leftDoorRef}
            style={{ transformOrigin: 'left center' }}
            className="relative w-1/2 h-full overflow-hidden sm:rounded-l-[24px] backface-hidden will-change-transform shadow-[4px_0_18px_rgba(46,34,16,0.14)]"
          >
            <img
              src="/images/intro-doors-unribboned.webp"
              alt=""
              aria-hidden="true"
              width="720"
              height="874"
              decoding="sync"
              className="absolute top-0 left-0 w-[200%] max-w-none h-full object-cover"
            />
          </div>

          {/* Right Door (50% .. 100%) */}
          <div
            ref={rightDoorRef}
            style={{ transformOrigin: 'right center' }}
            className="relative w-1/2 h-full overflow-hidden sm:rounded-r-[24px] backface-hidden will-change-transform shadow-[-4px_0_18px_rgba(46,34,16,0.14)]"
          >
            <img
              src="/images/intro-doors-unribboned.webp"
              alt=""
              aria-hidden="true"
              width="720"
              height="874"
              decoding="sync"
              className="absolute top-0 right-0 w-[200%] max-w-none h-full object-cover"
            />
          </div>
        </div>

        {/* z-22: Trimmed Ribbon-Untie Video (Frame 0 matches intro-gatefold-poster.webp) */}
        <video
          ref={videoRef}
          src="/video/intro-gatefold.mp4"
          poster="/images/intro-gatefold-poster.webp"
          preload="auto"
          muted
          playsInline
          webkit-playsinline="true"
          onTimeUpdate={handleVideoTimeUpdate}
          onEnded={trigger3DDoors}
          className="pointer-events-none absolute inset-0 z-[22] w-full h-full object-cover sm:rounded-[24px]"
        />

        {/* z-25: Golden center seam light beam during 3D door swing */}
        <div
          ref={seamGlowRef}
          aria-hidden="true"
          className="pointer-events-none opacity-0 absolute top-[6%] bottom-[6%] left-1/2 -translate-x-1/2 z-[25] w-4 rounded-full blur-[5px]"
          style={{
            background:
              'linear-gradient(180deg, rgba(255,244,206,0) 0%, rgba(246,220,148,0.95) 35%, rgba(255,250,230,1) 50%, rgba(246,220,148,0.95) 65%, rgba(255,244,206,0) 100%)',
          }}
        />

        {/* Petal burst on 3D door opening */}
        {petalBurst ? <FloatingPetals burst /> : null}

        {/* z-26: Personalized Borderless Calligraphic Guest Crest ABOVE the ribbon */}
        {guestName ? (
          <div
            ref={crestWrapRef}
            className="pointer-events-none absolute inset-x-4 top-[10.5%] sm:top-[11.5%] z-[26] flex justify-center"
          >
            <GuestCalligraphyCrest guestName={guestName} />
          </div>
        ) : null}

        {/* z-26: Whisper-subtle tap-to-open invitation prompt below the wax seal */}
        <div
          ref={promptRef}
          className="pointer-events-none absolute inset-x-0 bottom-[11%] sm:bottom-[12%] z-[26] flex flex-col items-center text-center px-4"
        >
          <span
            className="inline-flex flex-col items-center px-5 py-1.5 rounded-full"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(255,253,249,0.88) 0%, rgba(255,253,249,0.45) 62%, rgba(255,253,249,0) 100%)',
            }}
          >
            <span className="font-khmer text-[13px] sm:text-sm font-medium text-[#8A6A1F] tracking-wide">
              ចុចដើម្បីបើកធៀបអញ្ជើញ
            </span>
            <span className="font-editorial italic text-[11px] sm:text-xs tracking-[0.18em] uppercase text-[#8E6D20]">
              Tap anywhere to open
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}

export default OpeningEnvelope;