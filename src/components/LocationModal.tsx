import {useEffect, useRef, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {Check, Copy, ExternalLink, MapPin, X} from 'lucide-react';
import {WEDDING_DATA} from '../data/weddingData';
import {copyToClipboard} from '../utils/copyToClipboard';

interface LocationModalProps {
  open: boolean;
  onClose: () => void;
}

export function LocationModal({open, onClose}: LocationModalProps) {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseRef.current();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyAddress = async () => {
    const ok = await copyToClipboard(WEDDING_DATA.celebration.fullAddress);
    setCopied(ok);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    if (ok) {
      copyTimerRef.current = window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          transition={{duration: 0.2}}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="location-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{y: 28, opacity: 0}}
            animate={{y: 0, opacity: 1}}
            exit={{y: 24, opacity: 0}}
            transition={{duration: 0.26, ease: [0.16, 1, 0.3, 1]}}
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl bg-[#FAF7F2] p-6 shadow-2xl border border-[#B69378]/40"
          >
            <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-[#B69378]/60 sm:hidden" />

            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] tracking-[0.2em] uppercase text-[#736156]">
                  Lokasi Acara
                </p>
                <h3
                  id="location-modal-title"
                  className="mt-1 font-serif-display text-2xl font-medium text-[#2F241E]"
                >
                  {WEDDING_DATA.celebration.venueName}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full text-[#3E2618] hover:bg-[#F4ECE2] transition-colors"
                aria-label="Tutup detail lokasi"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 rounded-2xl bg-[#F4ECE2]/90 p-4 border border-[#E2D2C1]">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#825122] shrink-0 mt-0.5" />
                <div className="text-sm leading-relaxed text-[#4A3B32]">
                  <p className="font-semibold text-[#231A15]">{WEDDING_DATA.celebration.venueName}</p>
                  <p className="mt-1">{WEDDING_DATA.celebration.venueAddressLine1}</p>
                  <p>{WEDDING_DATA.celebration.venueAddressLine2}</p>
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 text-xs text-[#4A3B32]">
              <div className="rounded-xl bg-white/85 p-3 border border-[#B69378]/30">
                <p className="tracking-[0.14em] uppercase text-[#736156]">
                  {WEDDING_DATA.celebration.akad.label}
                </p>
                <p className="mt-1 font-medium text-[#231A15]">{WEDDING_DATA.celebration.akad.time}</p>
              </div>
              <div className="rounded-xl bg-white/85 p-3 border border-[#B69378]/30">
                <p className="tracking-[0.14em] uppercase text-[#736156]">
                  {WEDDING_DATA.celebration.resepsi.label}
                </p>
                <p className="mt-1 font-medium text-[#231A15]">{WEDDING_DATA.celebration.resepsi.time}</p>
              </div>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={handleCopyAddress}
                className="min-h-[44px] flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-[#B69378] bg-white px-4 py-2.5 text-xs font-medium tracking-[0.12em] uppercase text-[#3E2618] hover:bg-[#F4ECE2] transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#2A4D38]" />
                    <span>Alamat Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Salin Alamat</span>
                  </>
                )}
              </button>

              <a
                href={WEDDING_DATA.celebration.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#8B644B] px-4 py-2.5 text-xs font-medium tracking-[0.12em] uppercase text-white hover:bg-[#75523C] transition-colors"
              >
                <span>Buka Google Maps</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
