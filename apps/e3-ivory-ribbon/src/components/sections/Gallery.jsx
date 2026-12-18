import React, { useCallback, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand } from '../ui/Icons';
import { KbachDivider } from '../ornaments/KbachDivider';
import { Lightbox } from '../ui/Lightbox';
import { getPortraitSources } from '../../lib/images';
import { toKhmerDigits } from '../../lib/khmer';
import { useBidirectionalScroll } from '../../hooks/useBidirectionalScroll';

function SwipeableFrontCard({ photo, currentIndex, total, onNext, onPrev, onOpenLightbox }) {
  const dragX = useMotionValue(0);
  const rotateZ = useTransform(dragX, [-220, 0, 220], [-13, 0, 13]);
  const dragMovedRef = useRef(false);
  const sources = getPortraitSources(photo.base);

  return (
    <motion.div
      key={photo.id}
      style={{ x: dragX, rotateZ, zIndex: 30 }}
      initial={{ scale: 0.95, y: 12, opacity: 0.85 }}
      animate={{ scale: 1, y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.34}
      whileTap={{ scale: 0.985 }}
      onDragStart={() => {
        dragMovedRef.current = false;
      }}
      onDrag={(_, info) => {
        if (Math.abs(info.offset.x) > 8) {
          dragMovedRef.current = true;
        }
      }}
      onDragEnd={(_, info) => {
        if (info.offset.x < -48 || info.velocity.x < -340) {
          onNext();
        } else if (info.offset.x > 48 || info.velocity.x > 340) {
          onPrev();
        }
      }}
      onClick={() => {
        if (!dragMovedRef.current) {
          onOpenLightbox();
        }
      }}
      className="absolute inset-0 rounded-[24px] overflow-hidden ring-1 ring-[#C6A24C]/45 bg-[#EDE3D0] shadow-[0_22px_50px_-12px_rgba(46,34,16,0.36)] cursor-grab active:cursor-grabbing will-change-transform"
    >
      <img
        src={sources.src800}
        srcSet={sources.srcSet}
        sizes="(max-width: 640px) 315px, (max-width: 1024px) 365px, 420px"
        alt={photo.captionKh}
        loading="eager"
        decoding="async"
        className="w-full h-full object-cover pointer-events-none"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-[#231A0B]/82 via-[#231A0B]/30 to-transparent flex items-end justify-between text-[#FBF8F1]">
        <span className="font-khmer text-xs px-2.5 py-0.5 rounded-full bg-black/35 border border-[#C6A24C]/55 text-[#F4E1AF]">
          {toKhmerDigits(currentIndex + 1)} / {toKhmerDigits(total)}
        </span>
        <span className="inline-flex items-center gap-1 text-[11px] font-khmer px-2.5 py-0.5 rounded-full bg-black/35 border border-white/20">
          <Expand className="w-3 h-3 text-[#EAD18F]" />
          <span>ពង្រីក</span>
        </span>
      </div>
    </motion.div>
  );
}

export function Gallery({ config }) {
  const photos = config.gallery || [];
  const sectionRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const goNext = useCallback(() => {
    if (!photos.length) return;
    setCurrentIndex((prev) => (prev + 1) % photos.length);
  }, [photos.length]);

  const goPrev = useCallback(() => {
    if (!photos.length) return;
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
  }, [photos.length]);

  useBidirectionalScroll(sectionRef, (gsap, _ScrollTrigger, el) => {
    gsap.fromTo(
      el.querySelector('[data-gallery-stage]'),
      { opacity: 0, y: 18, scale: 0.97 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.82,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 84%',
          end: 'bottom 15%',
          toggleActions: 'play reverse play reverse',
        },
      }
    );
  });

  if (!photos.length) return null;

  const backOffsets = [3, 2, 1].filter((offset) => offset < photos.length);
  const frontPhoto = photos[currentIndex];

  return (
    <section
      ref={sectionRef}
      id="photo-gallery"
      className="relative w-full max-w-2xl mx-auto px-4 py-8 sm:py-12 text-center"
    >
      <div aria-hidden="true" data-blush-spotlight className="pointer-events-none absolute inset-x-3 inset-y-4 -z-[1] rounded-[32px] bg-[radial-gradient(ellipse_at_50%_46%,rgba(232,197,200,0.42),rgba(247,237,225,0.28)_55%,transparent_80%)] border border-[#D9A7A7]/25" />
      <header className="mb-4">
        <p className="font-editorial italic text-xs uppercase tracking-[0.24em] text-[#8E6D20]">
          Portrait Collection
        </p>
        <h2 className="font-moul text-lg sm:text-xl text-[#8A6A1F] mt-1">
          កម្រងរូបភាពអនុស្សាវរីយ៍
        </h2>
        <KbachDivider className="mt-3" />
      </header>

      <div data-gallery-stage className="flex flex-col items-center">
        <div
          style={{ perspective: '1200px' }}
          className="relative mx-auto w-[min(78vw,315px)] sm:w-[365px] lg:w-[420px] aspect-[3/4] my-4 select-none"
        >
          {/* Back stacked 3D depth cards */}
          {backOffsets.map((offset) => {
            const idx = (currentIndex + offset) % photos.length;
            const photo = photos[idx];
            const sources = getPortraitSources(photo.base);
            const tiltAngle = offset % 2 === 1 ? 2.8 : -2.6;

            return (
              <motion.div
                key={photo.id}
                animate={{
                  scale: 1 - offset * 0.048,
                  y: offset * 12,
                  rotateZ: tiltAngle,
                  opacity: 1 - offset * 0.18,
                }}
                transition={{ type: 'spring', stiffness: 280, damping: 26 }}
                style={{ zIndex: 30 - offset }}
                className="pointer-events-none absolute inset-0 rounded-[24px] overflow-hidden ring-1 ring-[#C6A24C]/35 bg-[#EDE3D0] shadow-[0_18px_42px_-12px_rgba(46,34,16,0.28)]"
              >
                <img
                  src={sources.src800}
                  srcSet={sources.srcSet}
                  sizes="(max-width: 640px) 315px, (max-width: 1024px) 365px, 420px"
                  alt={photo.captionKh}
                  loading={offset === 1 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            );
          })}

          {/* Physics-driven interactive front card */}
          <SwipeableFrontCard
            photo={frontPhoto}
            currentIndex={currentIndex}
            total={photos.length}
            onNext={goNext}
            onPrev={goPrev}
            onOpenLightbox={() => setLightboxIndex(currentIndex)}
          />
        </div>

        {/* Smooth Animated Front Photo Caption */}
        <div className="mt-5 min-h-[58px] max-w-md px-3 flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={frontPhoto.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="font-khmer text-sm sm:text-base font-medium text-[#3E2E12]">
                {frontPhoto.captionKh}
              </p>
              <p className="font-editorial italic text-xs sm:text-sm text-[#8E6D20]">
                {frontPhoto.captionEn}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Deck Controls & Indicator Dots */}
        <div className="mt-3 flex items-center justify-center gap-3">
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            whileHover={{ scale: 1.06 }}
            onClick={goPrev}
            aria-label="រូបភាពមុន (Previous Photo)"
            className="w-10 h-10 rounded-full bg-[#FFFDF9] hover:bg-[#F6EFE0] border border-[#C6A24C]/60 text-[#8A6A1F] shadow-sm flex items-center justify-center transition cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </motion.button>

          <div className="flex items-center gap-1.5 px-2" role="tablist" aria-label="ជ្រើសរើសរូបភាព">
            {photos.map((p, idx) => {
              const active = idx === currentIndex;
              return (
                <button
                  key={p.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`រូបទី ${idx + 1}`}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    active ? 'w-6 bg-[#8A6A1F]' : 'w-2 bg-[#C6A24C]/45 hover:bg-[#C6A24C]'
                  }`}
                />
              );
            })}
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            whileHover={{ scale: 1.06 }}
            onClick={goNext}
            aria-label="រូបភាពបន្ទាប់ (Next Photo)"
            className="w-10 h-10 rounded-full bg-[#FFFDF9] hover:bg-[#F6EFE0] border border-[#C6A24C]/60 text-[#8A6A1F] shadow-sm flex items-center justify-center transition cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </motion.button>
        </div>
      </div>

      <Lightbox
        photos={photos}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={(idx) => setLightboxIndex(idx)}
      />
    </section>
  );
}

export default Gallery;