import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Send } from '../ui/Icons';
import { KbachDivider } from '../ornaments/KbachDivider';
import { InteractiveCard } from '../ui/InteractiveCard';
import { MagneticButton } from '../ui/MagneticButton';
import { useBidirectionalScroll } from '../../hooks/useBidirectionalScroll';

const WISHES_KEY = 'lurnlurn:e3-ivory-ribbon:wishes:v1';

const QUICK_BLESSINGS = [
  'សូមជូនពរគូស្វាមីភរិយាថ្មី ស្រឡាញ់គ្នាដល់ចាស់កោងខ្នង ✨',
  'សុភមង្គល វិបុលសុខ និងសំណាងល្អជារៀងរហូត 💍',
  'អបអរសាទរថ្ងៃសិរីមង្គលអាពាហ៍ពិពាហ៍ 💐',
];

function loadWishes(seed = []) {
  if (typeof window === 'undefined') return seed;
  try {
    const raw = window.localStorage.getItem(WISHES_KEY);
    if (!raw) return seed;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length ? parsed : seed;
  } catch {
    return seed;
  }
}

export function BlessingWall({ config, guestName = '' }) {
  const sectionRef = useRef(null);
  const [wishes, setWishes] = useState(() => loadWishes(config.initialWishes || []));
  const [author, setAuthor] = useState(guestName || '');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (guestName && !author) {
      setAuthor(guestName);
    }
  }, [guestName, author]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHES_KEY, JSON.stringify(wishes.slice(0, 30)));
    } catch {
      // Ignore storage quota issues
    }
  }, [wishes]);

  useBidirectionalScroll(sectionRef, (gsap, _ScrollTrigger, el) => {
    const card = el.querySelector('[data-wishes-card]');
    if (card) {
      gsap.fromTo(
        card,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.78,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 84%',
            end: 'bottom 15%',
            toggleActions: 'play reverse play reverse',
          },
        }
      );
    }
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanAuthor = author.trim().slice(0, 80);
    const cleanMsg = message.trim().slice(0, 320);
    if (!cleanAuthor || !cleanMsg) return;

    const entry = {
      id: `wish-${Date.now()}`,
      author: cleanAuthor,
      message: cleanMsg,
      createdAt: 'ថ្មីៗនេះ',
    };
    setWishes((prev) => [entry, ...prev]);
    setMessage('');
    setSubmitted(true);
    window.setTimeout(() => setSubmitted(false), 2600);
  };

  return (
    <section
      ref={sectionRef}
      id="guest-wishes"
      className="relative w-full max-w-xl mx-auto px-4 py-6 sm:py-9"
    >
      <div data-wishes-card className="will-change-transform">
        <InteractiveCard innerClassName="px-5 py-8 sm:px-8 sm:py-10">
          <header className="text-center">
            <p className="font-editorial italic text-xs uppercase tracking-[0.24em] text-[#8E6D20]">
              Royal Guestbook &amp; Blessings
            </p>
            <h2 className="font-moul text-lg sm:text-xl text-[#8A6A1F] mt-1">
              ផ្ញើពរជ័យជូនគូស្វាមីភរិយាថ្មី
            </h2>
            <p className="font-khmer text-xs sm:text-sm text-[#8A6A1F]/85 mt-1">
              សូមអញ្ជើញចូលរួមសរសេរពាក្យជូនពរដ៏មានតម្លៃទុកជាអនុស្សាវរីយ៍
            </p>
          </header>

          <KbachDivider className="my-5" />

          {/* Quick-tap Khmer Blessing Chips */}
          <div className="flex flex-wrap justify-center gap-1.5 mb-4">
            {QUICK_BLESSINGS.map((chip, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setMessage(chip)}
                className="px-3 py-1 rounded-full bg-[#FAF5EA] hover:bg-[#EFE3C8] border border-[#C6A24C]/45 font-khmer text-[11px] sm:text-xs text-[#5A4314] transition cursor-pointer"
              >
                {chip}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="ឈ្មោះរបស់លោកអ្នក (ឧ. លោក សុខា)"
              maxLength={80}
              required
              className="w-full rounded-2xl border border-[#C6A24C]/55 bg-[#FFFDF9]/95 px-4 py-2.5 font-khmer text-xs sm:text-sm text-[#2E2210] placeholder:text-[#8A6A1F]/50 focus:outline-none focus:ring-2 focus:ring-[#C6A24C]"
            />

            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="សរសេរពាក្យជូនពរជ័យសិរីមង្គល..."
              maxLength={320}
              required
              className="w-full rounded-2xl border border-[#C6A24C]/55 bg-[#FFFDF9]/95 px-4 py-2.5 font-khmer text-xs sm:text-sm text-[#2E2210] placeholder:text-[#8A6A1F]/50 focus:outline-none focus:ring-2 focus:ring-[#C6A24C]"
            />

            <div className="flex justify-center pt-1">
              <MagneticButton type="submit" variant="primary" className="w-full sm:w-auto text-xs sm:text-sm">
                {submitted ? (
                  <>
                    <Check className="w-4 h-4 text-[#EAD18F]" />
                    <span>បានផ្ញើពរជ័យដោយជោគជ័យ ✓</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 text-[#EAD18F]" />
                    <span>ផ្ញើពរជ័យជូនគូស្វាមីភរិយា</span>
                  </>
                )}
              </MagneticButton>
            </div>
          </form>

          {/* Wishes Feed */}
          {wishes.length > 0 ? (
            <div className="mt-6 space-y-2.5 max-h-64 overflow-y-auto pr-1">
              <AnimatePresence initial={false}>
                {wishes.map((w) => (
                  <motion.div
                    key={w.id}
                    initial={{ opacity: 0, y: -10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="rounded-2xl bg-[#FFFDF9]/90 border border-[#C6A24C]/35 px-4 py-3 text-left shadow-[0_3px_10px_rgba(62,46,18,0.06)]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-khmer text-xs sm:text-sm font-bold text-[#7C2338]">
                        {w.author}
                      </p>
                      <span className="font-khmer text-[10px] text-[#8E6D20] bg-[#FAF5EA] px-2 py-0.5 rounded-full border border-[#C6A24C]/30">
                        {w.createdAt}
                      </span>
                    </div>
                    <p className="font-khmer text-xs sm:text-[13px] text-[#322512]/90 mt-1 leading-[1.85]">
                      {w.message}
                    </p>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          ) : null}
        </InteractiveCard>
      </div>
    </section>
  );
}

export default BlessingWall;