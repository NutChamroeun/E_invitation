import React, { useRef } from 'react';
import { KbachDivider } from '../ornaments/KbachDivider';
import { CeremonyIcon } from '../ornaments/CeremonyIcon';
import { InteractiveCard } from '../ui/InteractiveCard';
import { useBidirectionalScroll } from '../../hooks/useBidirectionalScroll';

export function CeremonyTimeline({ config }) {
  const sectionRef = useRef(null);

  useBidirectionalScroll(sectionRef, (gsap, _ScrollTrigger, el) => {
    const listEl = el.querySelector('[data-timeline-list]');
    const spine = el.querySelector('[data-timeline-spine]');
    const spark = el.querySelector('[data-timeline-spark]');
    const rows = el.querySelectorAll('[data-timeline-row]');
    const nodes = el.querySelectorAll('[data-timeline-node]');

    if (spine && listEl) {
      gsap.fromTo(
        spine,
        { scaleY: 0, transformOrigin: 'top center' },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: listEl,
            start: 'top 76%',
            end: 'bottom 45%',
            scrub: 0.5,
          },
        }
      );
    }

    if (spark && listEl) {
      gsap.fromTo(
        spark,
        { top: '12px', opacity: 0 },
        {
          top: 'calc(100% - 14px)',
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: listEl,
            start: 'top 76%',
            end: 'bottom 45%',
            scrub: 0.5,
          },
        }
      );
    }

    rows.forEach((row) => {
      gsap.fromTo(
        row,
        { opacity: 0, y: 14, x: 16 },
        {
          opacity: 1,
          y: 0,
          x: 0,
          duration: 0.65,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: row,
            start: 'top 88%',
            end: 'bottom 14%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );
    });

    nodes.forEach((node) => {
      gsap.fromTo(
        node,
        { scale: 0.7, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.55,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: node,
            start: 'top 88%',
            end: 'bottom 14%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );
    });
  });

  return (
    <section
      ref={sectionRef}
      id="ceremony-timeline"
      className="relative w-full max-w-xl mx-auto px-4 py-6 sm:py-9"
    >
      <InteractiveCard innerClassName="px-5 py-8 sm:px-8 sm:py-10">
        <header className="text-center">
          <p className="font-editorial italic text-xs uppercase tracking-[0.24em] text-[#8E6D20]">
            Wedding Program
          </p>
          <h2 className="font-moul text-lg sm:text-xl text-[#8A6A1F] mt-1">
            កម្មវិធីសិរីមង្គលអាពាហ៍ពិពាហ៍
          </h2>
          <p className="font-khmer text-xs sm:text-sm text-[#8A6A1F]/85 mt-1">
            {config.wedding.dateKh}
          </p>
        </header>

        <KbachDivider className="my-5" />

        {/* Compact Vertical Timeline with Scrubbed Golden Spine + Glowing Progress Orb */}
        <div data-timeline-list className="relative pl-12 sm:pl-14 space-y-4">
          <div
            aria-hidden="true"
            className="absolute left-[19px] sm:left-[23px] top-3 bottom-3 w-[2px] rounded-full bg-[#C6A24C]/22"
          />
          <div
            data-timeline-spine
            aria-hidden="true"
            className="absolute left-[19px] sm:left-[23px] top-3 bottom-3 w-[2px] rounded-full bg-gradient-to-b from-[#EAD18F] via-[#C6A24C] to-[#8A6A1F] shadow-[0_0_10px_rgba(198,162,76,0.7)] will-change-transform"
          />
          <span
            data-timeline-spark
            aria-hidden="true"
            className="pointer-events-none absolute left-[15px] sm:left-[19px] w-2.5 h-2.5 rounded-full bg-[#FFF7DB] border border-[#C6A24C] shadow-[0_0_12px_rgba(234,209,143,0.95)] z-10"
          />

          {config.ceremonies.map((item) => (
            <div
              key={item.id}
              data-timeline-row
              className="relative rounded-2xl bg-[#FAF6EC]/88 border border-[#C6A24C]/38 px-3.5 py-3 sm:px-4 sm:py-3.5 shadow-[0_4px_14px_-6px_rgba(138,106,31,0.16)] transition-colors duration-300 hover:border-[#C6A24C]/70 will-change-transform"
            >
              <span
                data-timeline-node
                aria-hidden="true"
                className="absolute -left-[45px] sm:-left-[49px] top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-gradient-to-br from-[#FFFDF9] to-[#EFE5D1] border border-[#C6A24C] shadow-[0_3px_10px_rgba(138,106,31,0.2)] flex items-center justify-center text-[#8A6A1F] will-change-transform"
              >
                <CeremonyIcon type={item.icon} className="w-4 h-4" />
              </span>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-khmer text-sm sm:text-[15px] font-bold text-[#3E2E12]">
                  {item.titleKh}
                </h3>
                <time className={`inline-flex items-center px-2.5 py-0.5 rounded-full border font-khmer text-[11px] sm:text-xs font-semibold shrink-0 ${item.id === "reception" ? "bg-[#7C2338] text-[#FAF0D2] border-[#EAD18F]/70" : item.id === "monks" || item.id === "sompeah" ? "bg-[#1F5648] text-[#F5ECD4] border-[#C6A24C]/70" : "bg-[#8A6A1F] text-[#F7E5B4] border-[#C6A24C]/65"}`}>
                  {item.timeKh}
                </time>
              </div>

              <p className="font-editorial italic text-xs sm:text-sm text-[#7A5C1E] mt-0.5">
                {item.titleEn} · {item.timeEn}
              </p>
            </div>
          ))}
        </div>
      </InteractiveCard>
    </section>
  );
}

export default CeremonyTimeline;