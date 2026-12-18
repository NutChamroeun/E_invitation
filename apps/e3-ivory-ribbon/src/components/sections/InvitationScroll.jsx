import React, { useRef } from 'react';
import { KbachDivider } from '../ornaments/KbachDivider';
import { LotusFlower } from '../ornaments/LotusFlower';
import { InteractiveCard } from '../ui/InteractiveCard';
import { useBidirectionalScroll } from '../../hooks/useBidirectionalScroll';

export function InvitationScroll({ config, guestName = '' }) {
  const sectionRef = useRef(null);

  useBidirectionalScroll(sectionRef, (gsap, _ScrollTrigger, el) => {
    const card = el.querySelector('[data-flip-card]');
    const items = el.querySelectorAll('[data-invite-item]');
    const leftParent = el.querySelector('[data-parent-left]');
    const rightParent = el.querySelector('[data-parent-right]');
    const divider = el.querySelector('[data-invite-divider]');

    if (card) {
      gsap.fromTo(
        card,
        {
          opacity: 0,
          rotateX: -14,
          scale: 0.97,
          y: 18,
          transformPerspective: 1300,
          transformOrigin: 'top center',
        },
        {
          opacity: 1,
          rotateX: 0,
          scale: 1,
          y: 0,
          duration: 0.92,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            end: 'bottom 16%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );
    }

    if (leftParent && rightParent) {
      gsap.fromTo(
        leftParent,
        { opacity: 0, x: -14 },
        {
          opacity: 1,
          x: 0,
          duration: 0.72,
          delay: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            end: 'bottom 16%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );
      gsap.fromTo(
        rightParent,
        { opacity: 0, x: 14 },
        {
          opacity: 1,
          x: 0,
          duration: 0.72,
          delay: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            end: 'bottom 16%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );
    }

    if (divider) {
      gsap.fromTo(
        divider,
        { opacity: 0, scaleX: 0.25 },
        {
          opacity: 1,
          scaleX: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: divider,
            start: 'top 86%',
            end: 'bottom 15%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );
    }

    if (items.length) {
      gsap.fromTo(
        items,
        { opacity: 0, y: 15 },
        {
          opacity: 1,
          y: 0,
          duration: 0.68,
          stagger: 0.09,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 78%',
            end: 'bottom 18%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );
    }
  });

  return (
    <section
      ref={sectionRef}
      id="formal-invitation"
      className="relative w-full max-w-xl mx-auto px-4 py-6 sm:py-9"
    >
      <div data-flip-card className="will-change-transform">
        <InteractiveCard innerClassName="px-5 py-8 sm:px-9 sm:py-10 text-center">
          <div
            data-invite-item
            className="mx-auto max-w-sm rounded-2xl bg-gradient-to-r from-[#5D182A] via-[#7C2338] to-[#5D182A] border border-[#EAD18F]/70 px-5 py-4 shadow-[0_12px_28px_-10px_rgba(93,24,42,0.45)] flex flex-col items-center"
          >
            <LotusFlower className="w-10 h-8 mb-1 animate-lotus-glow" color="#F3DE9C" />
            <p className="font-editorial italic text-[11px] uppercase tracking-[0.26em] text-[#F4DF9E]">
              {config.formalCard.badgeEn}
            </p>
            <h2 className="font-moul text-base sm:text-lg text-[#FFFDF8] mt-1">
              {config.formalCard.titleKh}
            </h2>
          </div>

          {/* Both Sets of Parents' Names */}
          <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-6 text-center rounded-2xl bg-[#FAF5EA]/85 border border-[#C6A24C]/40 p-3.5 sm:p-5">
            <div data-parent-left className="space-y-1 border-r border-[#C6A24C]/30 pr-2 will-change-transform">
              <p className="font-khmer text-[11px] sm:text-xs font-semibold text-[#8E6D20]">
                {config.groom.parents.headingKh}
              </p>
              <p className="font-khmer text-xs sm:text-sm font-bold text-[#3E2E12]">
                {config.groom.parents.fatherKh}
              </p>
              <p className="font-khmer text-xs sm:text-sm font-bold text-[#3E2E12]">
                {config.groom.parents.motherKh}
              </p>
            </div>

            <div data-parent-right className="space-y-1 pl-2 will-change-transform">
              <p className="font-khmer text-[11px] sm:text-xs font-semibold text-[#8E6D20]">
                {config.bride.parents.headingKh}
              </p>
              <p className="font-khmer text-xs sm:text-sm font-bold text-[#3E2E12]">
                {config.bride.parents.fatherKh}
              </p>
              <p className="font-khmer text-xs sm:text-sm font-bold text-[#3E2E12]">
                {config.bride.parents.motherKh}
              </p>
            </div>
          </div>

          <div data-invite-divider>
            <KbachDivider className="my-5" />
          </div>

          {/* Honored Guest Salutation */}
          <div data-invite-item className="space-y-1.5">
            <p className="font-moul text-sm sm:text-base text-[#8A6A1F]">
              {config.formalCard.salutationKh}
            </p>
            <p className="font-khmer text-base sm:text-lg font-semibold text-[#5A4313] px-3.5 py-1 inline-block rounded-full bg-[#8A6A1F]/8 border border-[#C6A24C]/40">
              {guestName || config.formalCard.defaultGuestTitleKh}
            </p>
          </div>

          {/* Formal Khmer Invitation Body */}
          <div data-invite-item className="mt-4 space-y-3.5 text-center px-1 sm:px-3">
            {config.formalCard.paragraphsKh.map((paragraph, index) => (
              <p
                key={index}
                className="font-khmer text-[13.5px] sm:text-[15px] text-[#322512]/92 leading-[2.0]"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Couple Signature Lockup */}
          <div
            data-invite-item
            className="mt-6 pt-5 border-t border-[#C6A24C]/30 flex flex-col items-center"
          >
            <div className="grid grid-cols-2 gap-6 sm:gap-12 w-full max-w-sm text-center mb-3">
              <div>
                <p className="font-khmer text-[11px] text-[#8E6D20]">{config.groom.roleKh}</p>
                <p className="font-moul text-sm sm:text-base text-[#5A4314] mt-0.5">
                  {config.groom.khmerName}
                </p>
                <p className="font-editorial italic text-xs text-[#8A6A1F]/80">
                  {config.groom.englishName}
                </p>
              </div>
              <div>
                <p className="font-khmer text-[11px] text-[#8E6D20]">{config.bride.roleKh}</p>
                <p className="font-moul text-sm sm:text-base text-[#5A4314] mt-0.5">
                  {config.bride.khmerName}
                </p>
                <p className="font-editorial italic text-xs text-[#8A6A1F]/80">
                  {config.bride.englishName}
                </p>
              </div>
            </div>

            <p className="font-editorial italic text-lg sm:text-xl text-[#8E6D20] tracking-wider">
              {config.groom.shortEnglishName} &amp; {config.bride.shortEnglishName}
            </p>
            <p className="font-khmer text-[11.5px] text-[#8A6A1F]/75 mt-2">
              {config.formalCard.apologyKh}
            </p>
          </div>
        </InteractiveCard>
      </div>
    </section>
  );
}

export default InvitationScroll;