import React, { useRef, useState } from 'react';
import { Gift } from '../ui/Icons';
import { KbachDivider } from '../ornaments/KbachDivider';
import { LotusFlower } from '../ornaments/LotusFlower';
import { InteractiveCard } from '../ui/InteractiveCard';
import { MagneticButton } from '../ui/MagneticButton';
import { KhqrModal } from '../ui/KhqrModal';
import { useBidirectionalScroll } from '../../hooks/useBidirectionalScroll';

export function Footer({ config }) {
  const footerRef = useRef(null);
  const [isKhqrOpen, setIsKhqrOpen] = useState(false);

  useBidirectionalScroll(footerRef, (gsap, _ScrollTrigger, el) => {
    const card = el.querySelector('[data-footer-card]');
    const items = el.querySelectorAll('[data-footer-item]');

    if (card) {
      gsap.fromTo(
        card,
        { opacity: 0, y: 18, scale: 0.97 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            end: 'bottom 10%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );
    }

    if (items.length) {
      gsap.fromTo(
        items,
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 82%',
            end: 'bottom 10%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );
    }
  });

  return (
    <footer
      ref={footerRef}
      id="thank-you-footer"
      className="relative w-full max-w-xl mx-auto px-4 pt-6 pb-24 sm:pt-9 sm:pb-20 text-center"
    >
      <div data-footer-card className="will-change-transform">
        <InteractiveCard variant="burgundy" innerClassName="px-5 py-10 sm:px-9 sm:py-12 text-center">
          <div data-footer-item>
            <LotusFlower className="w-11 h-9 mx-auto mb-1 animate-lotus-glow" color="#F4DF9E" />
            <p className="font-editorial italic text-xs uppercase tracking-[0.26em] text-[#EAD18F]">
              {config.closing.kickerEn}
            </p>
            <h2 className="font-moul text-lg sm:text-xl text-[#FFFDF8] mt-1">
              {config.closing.headingKh}
            </h2>
          </div>

          <KbachDivider className="my-4" />

          <p
            data-footer-item
            className="font-khmer text-[15px] sm:text-base font-semibold text-[#FFFDF8] max-w-md mx-auto leading-[1.95]"
          >
            {config.closing.gratitudeKh}
          </p>

          {config.closing.blessingKh ? (
            <p
              data-footer-item
              className="font-khmer text-xs sm:text-sm text-[#F4E6C8]/90 max-w-md mx-auto mt-2.5 leading-[1.95]"
            >
              {config.closing.blessingKh}
            </p>
          ) : null}

          {config.giftQr?.enabled ? (
            <div data-footer-item className="mt-6">
              <MagneticButton
                type="button"
                onClick={() => setIsKhqrOpen(true)}
                variant="secondary"
                className="text-xs sm:text-sm !bg-[#FFFDF8] !text-[#5D182A] !border-[#EAD18F]"
              >
                <Gift className="w-4 h-4 text-[#7C2338]" />
                <span>{config.giftQr.buttonKh}</span>
              </MagneticButton>
            </div>
          ) : null}

          <div
            data-footer-item
            className="mt-6 pt-5 border-t border-[#EAD18F]/30 space-y-1"
          >
            <p className="font-moul text-sm sm:text-base text-[#F7E5B4]">
              {config.groom.khmerName} <span className="text-[#EAD18F] mx-1.5">✦</span>{' '}
              {config.bride.khmerName}
            </p>
            <time
              dateTime={config.wedding.isoDate}
              className="block font-khmer text-xs text-[#EAD18F]/90 tracking-wider"
            >
              {config.wedding.dateShortKh}
            </time>
          </div>
        </InteractiveCard>
      </div>

      {/* Compact Clickable Studio Credit Pill — Powered by LurnLurn Cambodia */}
      <div className="mt-6 flex justify-center">
        <a
          href={config.studio.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full pl-1.5 pr-4 py-1 bg-[#FFFDF9]/92 hover:bg-white border border-[#C6A24C]/50 shadow-[0_4px_14px_rgba(138,106,31,0.14)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_22px_rgba(138,106,31,0.22)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A24C]"
        >
          <img
            src={config.studio.logo}
            alt="LurnLurn Cambodia"
            width="24"
            height="24"
            decoding="async"
            className="w-6 h-6 rounded-full object-contain"
          />
          <span className="font-editorial text-xs sm:text-[13px] font-semibold tracking-wide text-[#5A4314]">
            {config.studio.label}
          </span>
        </a>
      </div>

      <KhqrModal
        isOpen={isKhqrOpen}
        onClose={() => setIsKhqrOpen(false)}
        giftQr={config.giftQr}
      />
    </footer>
  );
}

export default Footer;