import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from './Icons';
import { getPortraitSources } from '../../lib/images';
import { toKhmerDigits } from '../../lib/khmer';

export function Lightbox({ photos = [], activeIndex, onClose, onSelectIndex }) {
  const isOpen = typeof activeIndex === 'number' && activeIndex >= 0 && activeIndex < photos.length;

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onSelectIndex((activeIndex + 1) % photos.length);
      if (e.key === 'ArrowLeft') onSelectIndex((activeIndex - 1 + photos.length) % photos.length);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, activeIndex, photos.length, onClose, onSelectIndex]);

  if (typeof document === 'undefined') return null;
  const activePhoto = isOpen ? photos[activeIndex] : null;
  const imgSources = activePhoto ? getPortraitSources(activePhoto.base) : null;

  return createPortal(
    <AnimatePresence>
      {isOpen && activePhoto ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex flex-col items-center justify-center p-4 sm:p-6 bg-[#1A1307]/94 backdrop-blur-lg select-none"
          role="dialog"
          aria-modal="true"
          aria-label="កម្រងរូបភាពអាពាហ៍ពិពាហ៍"
        >
          {/* Top bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl flex items-center justify-between mb-3 text-[#FBF8F1]"
          >
            <span className="font-khmer text-xs sm:text-sm px-3 py-1 rounded-full bg-white/10 border border-[#C6A24C]/40 text-[#EAD18F]">
              {toKhmerDigits(activeIndex + 1)} / {toKhmerDigits(photos.length)}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="បិទរូបភាព (Close)"
              className="w-10 h-10 rounded-full bg-white/12 hover:bg-white/22 border border-[#C6A24C]/40 flex items-center justify-center text-white transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Main portrait stage with touch swipe */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex items-center justify-center w-full max-w-xl"
          >
            <button
              type="button"
              onClick={() => onSelectIndex((activeIndex - 1 + photos.length) % photos.length)}
              aria-label="រូបមុន (Previous Photo)"
              className="hidden sm:flex absolute -left-14 z-10 w-11 h-11 rounded-full bg-white/12 hover:bg-white/24 border border-[#C6A24C]/45 items-center justify-center text-[#FBF8F1] transition cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <motion.figure
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.24 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.22}
              onDragEnd={(_, info) => {
                if (info.offset.x < -55) {
                  onSelectIndex((activeIndex + 1) % photos.length);
                } else if (info.offset.x > 55) {
                  onSelectIndex((activeIndex - 1 + photos.length) % photos.length);
                }
              }}
              className="w-full max-w-[min(86vw,440px)] overflow-hidden rounded-2xl border-2 border-[#C6A24C]/65 bg-[#2E2210] shadow-[0_24px_64px_rgba(0,0,0,0.6)]"
            >
              <img
                src={imgSources.src800}
                srcSet={imgSources.srcSet}
                sizes="(max-width: 640px) 86vw, 440px"
                alt={activePhoto.captionKh}
                className="w-full aspect-[3/4] object-cover pointer-events-none"
              />
            </motion.figure>

            <button
              type="button"
              onClick={() => onSelectIndex((activeIndex + 1) % photos.length)}
              aria-label="រូបបន្ទាប់ (Next Photo)"
              className="hidden sm:flex absolute -right-14 z-10 w-11 h-11 rounded-full bg-white/12 hover:bg-white/24 border border-[#C6A24C]/45 items-center justify-center text-[#FBF8F1] transition cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Caption + mobile prev/next bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="mt-4 max-w-md text-center px-3"
          >
            <p className="font-khmer text-sm sm:text-base text-[#FBF8F1]">
              {activePhoto.captionKh}
            </p>
            <p className="font-editorial italic text-xs sm:text-sm text-[#EAD18F]/90 mt-0.5">
              {activePhoto.captionEn}
            </p>
            <div className="flex sm:hidden items-center justify-center gap-4 mt-3">
              <button
                type="button"
                onClick={() => onSelectIndex((activeIndex - 1 + photos.length) % photos.length)}
                className="px-4 py-1.5 rounded-full bg-white/12 border border-[#C6A24C]/40 text-xs font-khmer text-[#FBF8F1]"
              >
                ← រូបមុន
              </button>
              <button
                type="button"
                onClick={() => onSelectIndex((activeIndex + 1) % photos.length)}
                className="px-4 py-1.5 rounded-full bg-white/12 border border-[#C6A24C]/40 text-xs font-khmer text-[#FBF8F1]"
              >
                រូបបន្ទាប់ →
              </button>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body
  );
}

export default Lightbox;