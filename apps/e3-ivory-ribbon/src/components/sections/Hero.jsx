import React, { useEffect, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { MonogramCrest } from '../ornaments/MonogramCrest';
import { segmentKhmerGraphemes } from '../../lib/khmer';
import { getPortraitSources } from '../../lib/images';
import { ensureScrollTriggerConfig, prefersReducedMotion } from '../../hooks/useBidirectionalScroll';

function GraphemeName({ text, className = '' }) {
  const graphemes = useMemo(() => segmentKhmerGraphemes(text), [text]);
  return (
    <span className={`inline-block ${className}`} aria-label={text}>
      {graphemes.map((cluster, idx) => (
        <span
          key={`${cluster}-${idx}`}
          data-grapheme
          aria-hidden="true"
          className="inline-block will-change-transform"
        >
          {cluster === ' ' ? '\u00A0' : cluster}
        </span>
      ))}
    </span>
  );
}

/**
 * Clean Editorial Magazine-Cover Wedding Hero Poster
 * - Dedicated top Royal Burgundy crown header ABOVE the portrait so zero text or dark shadow
 *   ever overlaps the couple's heads, crown, or faces.
 * - Full-bleed bright couple portrait melting smoothly only below the waist into the lower velvet stage.
 */
export function Hero({ config, isReady = false }) {
  const sectionRef = useRef(null);
  const portrait = useMemo(
    () => getPortraitSources(config.hero.portraitBase),
    [config.hero.portraitBase]
  );

  useEffect(() => {
    ensureScrollTriggerConfig();
    const el = sectionRef.current;
    if (!el || !isReady || prefersReducedMotion()) return undefined;

    const ctx = gsap.context(() => {
      const graphemes = el.querySelectorAll('[data-grapheme]');
      const metaItems = el.querySelectorAll('[data-hero-fade]');
      const frameEl = el.querySelector('[data-hero-frame]');

      if (frameEl) {
        gsap.fromTo(
          frameEl,
          { opacity: 0, scale: 0.96, y: 14 },
          { opacity: 1, scale: 1, y: 0, duration: 0.95, ease: 'power3.out' }
        );
      }

      gsap.fromTo(
        metaItems,
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.78,
          stagger: 0.09,
          delay: 0.12,
          ease: 'power3.out',
        }
      );

      if (graphemes.length) {
        gsap.fromTo(
          graphemes,
          { opacity: 0, y: 14, filter: 'blur(4px)' },
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.68,
            stagger: 0.032,
            delay: 0.22,
            ease: 'power3.out',
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, [isReady]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative w-full max-w-xl mx-auto px-3 pt-3 pb-6 sm:px-4 sm:pt-6 sm:pb-10"
    >
      <div
        data-hero-frame
        className="relative w-full rounded-[26px] overflow-hidden bg-[#230F17] shadow-[0_28px_70px_-16px_rgba(38,18,24,0.48),0_0_0_1px_rgba(198,162,76,0.58)] will-change-transform"
      >
        {/* Whisper-thin inset champagne-gold couture hairline frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 sm:inset-3.5 rounded-[18px] border border-[#EAD18F]/50 z-20"
        >
          <span className="absolute -top-1 -left-1 w-2 h-2 rotate-45 bg-[#EAD18F]" />
          <span className="absolute -top-1 -right-1 w-2 h-2 rotate-45 bg-[#EAD18F]" />
          <span className="absolute -bottom-1 -left-1 w-2 h-2 rotate-45 bg-[#EAD18F]" />
          <span className="absolute -bottom-1 -right-1 w-2 h-2 rotate-45 bg-[#EAD18F]" />
        </div>

        {/* 1. Dedicated Top Velvet Header (sits cleanly ABOVE the photo — zero face/head overlap) */}
        <header
          data-hero-fade
          className="relative z-10 bg-gradient-to-b from-[#3A1421] to-[#260D16] pt-4 pb-3 px-6 text-center border-b border-[#EAD18F]/40"
        >
          <p className="font-moul text-base sm:text-xl text-[#FFFDF8] !leading-[1.55]">
            {config.hero.headerKh}
          </p>
          <p className="font-editorial italic text-[10.5px] sm:text-xs uppercase tracking-[0.32em] text-[#F4DF9E] mt-0.5">
            {config.hero.headerEn}
          </p>
        </header>

        {/* 2. Clean, Bright, Unobstructed Couple Portrait Stage */}
        <div className="relative w-full aspect-[4/5] sm:aspect-[5/6] overflow-hidden bg-[#2A161D]">
          <img
            src={portrait.src800}
            srcSet={portrait.srcSet}
            sizes="(max-width: 640px) 96vw, 576px"
            width="640"
            height="960"
            fetchPriority="high"
            decoding="async"
            alt={config.hero.portraitAltKh}
            className="w-full h-full object-cover object-[50%_12%] animate-ken-burns"
          />
          {/* Smooth bottom silk melt ONLY along the bottom 24% below the couple's hands */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#230F17] via-[#230F17]/65 to-transparent"
          />
        </div>

        {/* 3. Lower Velvet Typography & Letterpress Date Stage */}
        <div className="relative z-10 -mt-10 px-5 pb-7 sm:px-8 sm:pb-9 text-center flex flex-col items-center">
          <div data-hero-fade className="mb-1.5 scale-[0.82] origin-center">
            <MonogramCrest initials={config.monogram?.initials || ['V', 'S']} />
          </div>

          <h1 className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <GraphemeName
              text={config.groom.khmerName}
              className="font-moul text-2xl sm:text-[30px] text-[#FAF0D2] drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]"
            />
            <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full bg-[#7C2338] border border-[#EAD18F]/75 font-khmer text-xs sm:text-sm text-[#FFF6DC] shadow-sm">
              និង
            </span>
            <GraphemeName
              text={config.bride.khmerName}
              className="font-moul text-2xl sm:text-[30px] text-[#FAF0D2] drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]"
            />
          </h1>

          <p
            data-hero-fade
            className="font-editorial italic text-sm sm:text-base tracking-[0.2em] uppercase text-[#EAD18F] mt-1"
          >
            {config.groom.englishName} <span className="text-[#C6A24C] mx-1">&amp;</span>{' '}
            {config.bride.englishName}
          </p>

          <div data-hero-fade className="mt-4 w-full max-w-[320px] sm:max-w-[360px]">
            <time
              dateTime={config.wedding.isoDate}
              className="grid grid-cols-3 items-center py-2 px-3 rounded-2xl bg-[#FFFDF8]/[0.08] border border-[#EAD18F]/40"
            >
              <div className="text-center pr-2 border-r border-[#EAD18F]/35">
                <p className="font-khmer text-xs sm:text-sm font-semibold text-[#FFFDF8]">ថ្ងៃសៅរ៍</p>
                <p className="font-editorial italic text-[10px] uppercase tracking-[0.14em] text-[#EAD18F]">Saturday</p>
              </div>
              <div className="text-center px-2">
                <p className="font-moul text-xl sm:text-2xl leading-none text-[#F7E3AA]">២០</p>
                <p className="font-khmer text-[10.5px] text-[#FAF0D2] mt-0.5">ខែកុម្ភៈ</p>
              </div>
              <div className="text-center pl-2 border-l border-[#EAD18F]/35">
                <p className="font-khmer text-xs sm:text-sm font-semibold text-[#FFFDF8]">ឆ្នាំ២០២៧</p>
                <p className="font-khmer text-[10.5px] text-[#EAD18F]">{config.wedding.timeKh}</p>
              </div>
            </time>

            <p className="font-khmer text-[11.5px] sm:text-xs text-[#F4E6C8]/90 mt-2.5">
              {config.venue.nameKh}
            </p>
          </div>

          <div
            data-hero-fade
            aria-hidden="true"
            className="mt-3.5 flex flex-col items-center gap-0.5 text-[#EAD18F]/80"
          >
            <span className="font-editorial italic text-[9.5px] uppercase tracking-[0.26em]">
              Scroll to discover
            </span>
            <svg width="14" height="12" viewBox="0 0 16 14" fill="none" className="animate-scroll-cue">
              <path d="M2 3L8 8.5L14 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              <path d="M4 7.5L8 11.5L12 7.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.65" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;