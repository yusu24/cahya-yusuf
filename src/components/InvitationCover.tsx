import {useEffect} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {MailOpen} from 'lucide-react';
import {WEDDING_DATA} from '../data/weddingData';

interface InvitationCoverProps {
  visible: boolean;
  guestName: string | null;
  onOpen: () => void;
}

export function InvitationCover({visible, guestName, onOpen}: InvitationCoverProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!visible) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="invitation-cover"
          initial={{opacity: 1}}
          exit={
            prefersReducedMotion
              ? {opacity: 0, transition: {duration: 0.2}}
              : {
                  opacity: 0,
                  y: -28,
                  scale: 1.02,
                  transition: {duration: 0.65, ease: [0.16, 1, 0.3, 1]},
                }
          }
          className="fixed inset-0 z-50 flex flex-col items-center justify-between overflow-hidden bg-[#231A15] text-white px-6 py-10 sm:py-14 text-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cover-couple-title"
        >
          {/* Full-bleed atmospheric background */}
          <div aria-hidden="true" className="absolute inset-0">
            <motion.img
              src={WEDDING_DATA.assets.heroPhoto}
              alt=""
              referrerPolicy="no-referrer"
              initial={prefersReducedMotion ? undefined : {scale: 1.04}}
              animate={prefersReducedMotion ? undefined : {scale: 1.1}}
              transition={{duration: 14, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut'}}
              className="h-full w-full object-cover object-center opacity-50 will-change-transform"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#19120E]/80 via-[#231A15]/60 to-[#19120E]/92" />
          </div>

          {/* Subtle editorial inner frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 sm:inset-8 rounded-[28px] border border-[#E8D7C3]/20"
          />

          {/* Top kicker */}
          <motion.div
            initial={{opacity: 0, y: 12}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.7, ease: [0.16, 1, 0.3, 1]}}
            className="relative z-10 pt-2"
          >
            <p className="text-[11px] sm:text-xs tracking-[0.28em] uppercase text-[#E8D7C3]/90">
              {WEDDING_DATA.heroKicker}
            </p>
          </motion.div>

          {/* Centerpiece Couple Title */}
          <motion.div
            initial={{opacity: 0, y: 18, scale: 0.97}}
            animate={{opacity: 1, y: 0, scale: 1}}
            transition={{duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1]}}
            className="relative z-10 max-w-md my-auto py-6"
          >
            <span className="inline-block font-serif-display italic text-sm tracking-[0.2em] text-[#E8D7C3]/80 uppercase">
              {WEDDING_DATA.monogram}
            </span>

            <h1
              id="cover-couple-title"
              className="mt-3 font-script text-[54px] sm:text-[68px] leading-none text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.45)]"
            >
              {WEDDING_DATA.coupleShortName}
            </h1>

            <div
              aria-hidden="true"
              className="mx-auto mt-5 h-px w-20 bg-gradient-to-r from-transparent via-[#E8D7C3]/60 to-transparent"
            />

            <p className="mt-4 font-serif-display italic text-lg sm:text-xl text-[#E8D7C3]">
              Minggu, 03 Januari 2027
            </p>
          </motion.div>

          {/* Bottom Guest Greeting + Primary Open CTA */}
          <motion.div
            initial={{opacity: 0, y: 16}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.8, delay: 0.22, ease: [0.16, 1, 0.3, 1]}}
            className="relative z-10 w-full max-w-sm pb-2"
          >
            {guestName ? (
              <div className="mb-6">
                <p className="text-[11px] tracking-[0.2em] uppercase text-[#E8D7C3]/80">
                  Kepada Yth. Bapak/Ibu/Saudara/i
                </p>
                <p className="mt-1.5 font-serif-display text-2xl sm:text-[26px] font-medium text-white leading-snug break-words">
                  {guestName}
                </p>
              </div>
            ) : (
              <p className="mb-6 font-serif-display italic text-[15px] leading-relaxed text-[#E8D7C3]/90 max-w-xs mx-auto">
                Tanpa mengurangi rasa hormat, kami mengundang Anda untuk hadir di hari bahagia kami.
              </p>
            )}

            <button
              type="button"
              onClick={onOpen}
              className="min-h-[48px] inline-flex items-center justify-center gap-2.5 rounded-full bg-[#E8D7C3] hover:bg-white active:scale-[0.98] px-8 py-3 text-[11px] font-semibold tracking-[0.2em] uppercase text-[#231A15] shadow-[0_10px_28px_rgba(0,0,0,0.35)] transition-all whitespace-nowrap shrink-0"
            >
              <MailOpen className="w-4 h-4 shrink-0" />
              <span>Buka Undangan</span>
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
