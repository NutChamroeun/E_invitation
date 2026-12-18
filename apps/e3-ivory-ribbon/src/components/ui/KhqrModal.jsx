import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, X } from './Icons';

/**
 * Generates a crisp stylized decorative QR matrix from an account payload string
 * so the KHQR card renders sharply at any DPI with zero external network dependencies.
 */
function StylizedQrMatrix({ seedString }) {
  const cells = useMemo(() => {
    const size = 25;
    const grid = Array.from({ length: size }, () => Array(size).fill(false));

    const drawFinder = (r0, c0) => {
      for (let r = 0; r < 7; r += 1) {
        for (let c = 0; c < 7; c += 1) {
          const isBorder = r === 0 || r === 6 || c === 0 || c === 6;
          const isInner = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          grid[r0 + r][c0 + c] = isBorder || isInner;
        }
      }
    };

    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    let hash = 2166136261;
    const str = String(seedString || 'LURNLURN-KHQR');
    for (let i = 0; i < str.length; i += 1) {
      hash ^= str.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }

    for (let r = 0; r < size; r += 1) {
      for (let c = 0; c < size; c += 1) {
        const inTopLeft = r < 8 && c < 8;
        const inTopRight = r < 8 && c >= size - 8;
        const inBotLeft = r >= size - 8 && c < 8;
        const inCenterLogo = r >= 10 && r <= 14 && c >= 10 && c <= 14;
        if (inTopLeft || inTopRight || inBotLeft || inCenterLogo) continue;
        hash ^= (r * 31 + c * 17) & 0xff;
        hash = Math.imul(hash, 16777619);
        grid[r][c] = (hash >>> 3) % 10 < 5;
      }
    }

    const rects = [];
    for (let r = 0; r < size; r += 1) {
      for (let c = 0; c < size; c += 1) {
        if (grid[r][c]) rects.push({ key: `${r}-${c}`, x: c, y: r });
      }
    }
    return { size, rects };
  }, [seedString]);

  return (
    <svg
      viewBox={`-1.5 -1.5 ${cells.size + 3} ${cells.size + 3}`}
      className="w-48 h-48 sm:w-52 sm:h-52 mx-auto"
      role="img"
      aria-label="KHQR Code"
    >
      <rect x="-1.5" y="-1.5" width={cells.size + 3} height={cells.size + 3} rx="1.6" fill="#FFFFFF" />
      {cells.rects.map((cell) => (
        <rect
          key={cell.key}
          x={cell.x}
          y={cell.y}
          width="0.9"
          height="0.9"
          rx="0.2"
          fill="#2E2210"
        />
      ))}
      <rect x="10.2" y="10.2" width="4.6" height="4.6" rx="0.9" fill="#8A6A1F" />
      <text
        x="12.5"
        y="13.2"
        textAnchor="middle"
        fill="#F4DFAA"
        fontSize="2.1"
        fontWeight="700"
        fontFamily="sans-serif"
      >
        KH
      </text>
    </svg>
  );
}

export function KhqrModal({ isOpen, onClose, giftQr }) {
  const accounts = giftQr?.accounts || [];
  const [selectedId, setSelectedId] = useState(() => accounts[0]?.id || 'usd');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (typeof document === 'undefined' || !giftQr?.enabled) return null;

  const activeAccount = accounts.find((acc) => acc.id === selectedId) || accounts[0];

  const handleCopyAccount = async () => {
    if (!activeAccount?.accountNumber) return;
    try {
      await navigator.clipboard.writeText(activeAccount.accountNumber.replace(/\s+/g, ''));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return createPortal(
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-[#20170A]/78 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="khqr-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.93, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-sm rounded-[28px] bg-gradient-to-b from-[#FFFDF9] to-[#F4ECDD] border border-[#C6A24C]/65 shadow-[0_28px_70px_rgba(0,0,0,0.45)] overflow-hidden"
          >
            {/* Header bar */}
            <div className="bg-gradient-to-r from-[#5D192B] via-[#7C2338] to-[#5D192B] border-b border-[#C6A24C]/65 px-5 pt-5 pb-4 text-center text-[#FBF8F1] relative">
              <button
                type="button"
                onClick={onClose}
                aria-label="បិទផ្ទាំង KHQR"
                className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-white/12 hover:bg-white/22 flex items-center justify-center text-[#FBF8F1] transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <p className="font-editorial text-xs uppercase tracking-[0.22em] text-[#EAD18F]">
                KHQR Wedding Blessing
              </p>
              <h3 id="khqr-modal-title" className="font-moul text-base text-[#FFFDF9] mt-1">
                {giftQr.modalTitleKh}
              </h3>
            </div>

            <div className="p-5 text-center">
              {/* Currency Switcher */}
              {accounts.length > 1 ? (
                <div className="inline-flex rounded-full p-1 bg-[#EAE0CC]/75 border border-[#C6A24C]/35 mb-4">
                  {accounts.map((acc) => {
                    const active = acc.id === activeAccount?.id;
                    return (
                      <button
                        key={acc.id}
                        type="button"
                        onClick={() => {
                          setSelectedId(acc.id);
                          setCopied(false);
                        }}
                        className={`px-4 py-1 rounded-full text-xs font-semibold transition cursor-pointer ${
                          active
                            ? 'bg-[#8A6A1F] text-[#FBF8F1] shadow-sm'
                            : 'text-[#8A6A1F] hover:text-[#2E2210]'
                        }`}
                      >
                        {acc.currency}
                      </button>
                    );
                  })}
                </div>
              ) : null}

              {activeAccount ? (
                <div className="rounded-2xl bg-white p-4 border border-[#C6A24C]/40 shadow-inner">
                  <div className="flex items-center justify-between px-2 pb-2.5 mb-3 border-b border-dashed border-[#C6A24C]/40">
                    <span className="text-xs font-bold tracking-wider text-[#B62025]">KHQR</span>
                    <span className="text-xs font-medium text-[#8A6A1F]">{activeAccount.bankName}</span>
                  </div>

                  <StylizedQrMatrix seedString={activeAccount.qrCodeValue} />

                  <div className="mt-3 pt-3 border-t border-[#E7DEC9]">
                    <p className="font-editorial text-sm font-bold tracking-wide text-[#2E2210]">
                      {activeAccount.accountName}
                    </p>
                    <p className="font-mono text-sm text-[#8A6A1F] mt-0.5 font-semibold">
                      {activeAccount.accountNumber}
                    </p>
                  </div>
                </div>
              ) : null}

              <div className="mt-4 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={handleCopyAccount}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full py-2.5 px-4 bg-[#8A6A1F] hover:bg-[#6E5216] text-[#FBF8F1] border border-[#C6A24C]/65 font-khmer text-xs sm:text-sm transition cursor-pointer"
                >
                  {copied ? <Check className="w-4 h-4 text-[#EAD18F]" /> : <Copy className="w-4 h-4 text-[#EAD18F]" />}
                  <span>{copied ? 'បានចម្លងលេខគណនីរួចរាល់ ✓' : 'ចម្លងលេខគណនី (Copy Account No.)'}</span>
                </button>
                <p className="font-khmer text-xs text-[#8A6A1F]/80 mt-1">
                  {giftQr.modalSubtitleKh}
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body
  );
}

export default KhqrModal;