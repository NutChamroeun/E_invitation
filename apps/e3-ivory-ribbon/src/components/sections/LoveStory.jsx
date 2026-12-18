import React, { useRef } from 'react';
import { KbachDivider } from '../ornaments/KbachDivider';
import { MonogramCrest } from '../ornaments/MonogramCrest';
import { InteractiveCard } from '../ui/InteractiveCard';
import { getPortraitSources } from '../../lib/images';
import { useBidirectionalScroll } from '../../hooks/useBidirectionalScroll';

export function LoveStory({ config }) {
  const chapters = config.loveStory || [];
  const sectionRef = useRef(null);

  useBidirectionalScroll(sectionRef, (gsap, _ScrollTrigger, el) => {
    const cards = el.querySelectorAll('[data-story-chapter]');
    cards.forEach((card, idx) => {
      const fromX = idx % 2 === 0 ? -16 : 16;
      gsap.fromTo(
        card,
        { opacity: 0, x: fromX, y: 14 },
        {
          opacity: 1,
          x: 0,
          y: 0,
          duration: 0.78,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 86%',
            end: 'bottom 14%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );
    });
  });

  if (!chapters.length) return null;

  return (
    <section
      ref={sectionRef}
      id="love-story"
      className="relative w-full max-w-xl mx-auto px-4 py-6 sm:py-9"
    >
      <InteractiveCard variant="emerald" innerClassName="px-5 py-9 sm:px-8 sm:py-11">
        <header className="text-center flex flex-col items-center">
          <MonogramCrest initials={config.monogram?.initials || ['V', 'S']} className="mb-2" />
          <p className="font-editorial italic text-xs uppercase tracking-[0.26em] text-[#EAD18F]">
            Our Keepsake Story
          </p>
          <h2 className="font-moul text-lg sm:text-xl text-[#FFFDF8] mt-1">
            រឿងរ៉ាវស្នេហារបស់យើង
          </h2>
        </header>

        <KbachDivider className="my-5" />

        <div className="space-y-5">
          {chapters.map((ch, idx) => {
            const img = getPortraitSources(ch.photoBase);
            const reverse = idx % 2 === 1;
            const yearBadgeClass =
              idx === 2
                ? 'bg-[#7C2338] text-[#FAF0D2] border-[#EAD18F]/75'
                : 'bg-[#C6A24C]/22 text-[#F7E5B4] border-[#EAD18F]/60';

            return (
              <article
                key={ch.id}
                data-story-chapter
                className={`flex flex-col ${
                  reverse ? 'sm:flex-row-reverse' : 'sm:flex-row'
                } items-center gap-4 rounded-2xl bg-[#FFFDF8]/[0.07] backdrop-blur-xs border border-[#EAD18F]/30 p-3.5 sm:p-4 shadow-[0_12px_28px_-10px_rgba(0,0,0,0.35)] will-change-transform`}
              >
                {/* Bright ivory polaroid-matted miniature portrait */}
                <div className="shrink-0 w-36 sm:w-32 p-1.5 rounded-2xl bg-gradient-to-b from-[#FFFDF9] to-[#EFE4CC] border border-[#EAD18F]/80 shadow-[0_10px_24px_rgba(0,0,0,0.3)]">
                  <div className="overflow-hidden rounded-xl aspect-[3/4]">
                    <img
                      src={img.src480}
                      srcSet={img.srcSet}
                      sizes="144px"
                      alt={ch.titleKh}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition duration-700 hover:scale-105"
                    />
                  </div>
                </div>

                {/* Luminous ivory & champagne-gold story copy */}
                <div className={`flex-1 text-center ${reverse ? 'sm:text-right' : 'sm:text-left'} space-y-1.5`}>
                  <div
                    className={`inline-flex items-center gap-2 ${
                      reverse ? 'sm:flex-row-reverse' : ''
                    }`}
                  >
                    <span
                      className={`inline-block px-2.5 py-0.5 rounded-full border font-khmer text-[11px] font-semibold ${yearBadgeClass}`}
                    >
                      {ch.yearKh}
                    </span>
                    <span className="font-editorial italic text-xs tracking-wider text-[#EAD18F]">
                      {ch.chapterEn}
                    </span>
                  </div>

                  <h3 className="font-moul text-sm sm:text-base text-[#F8E7B9]">
                    {ch.titleKh}
                  </h3>

                  <p className="font-khmer text-xs sm:text-[13.5px] text-[#FAF6EC]/92 leading-[1.9]">
                    {ch.bodyKh}
                  </p>

                  <p className="font-editorial italic text-xs text-[#E4CFA0]/85">
                    “{ch.bodyEn}”
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </InteractiveCard>
    </section>
  );
}

export default LoveStory;