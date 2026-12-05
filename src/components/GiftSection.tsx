import {useEffect, useRef, useState} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {Check, ChevronDown, Copy, CreditCard, Gift, Package} from 'lucide-react';
import {WEDDING_DATA} from '../data/weddingData';
import {copyToClipboard} from '../utils/copyToClipboard';

type GiftTab = 'transfer' | 'kado';

export function GiftSection() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<GiftTab>('transfer');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopy = async (id: string, value: string) => {
    const ok = await copyToClipboard(value);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    if (ok) {
      setCopiedId(id);
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2200);
    } else {
      setCopiedId(null);
    }
  };

  return (
    <section
      id="gift"
      className="relative bg-ease-gift-wash px-6 pt-8 pb-10 text-center"
    >
      <div className="h-px w-24 bg-[#B69378]/50 mx-auto mb-8" aria-hidden="true" />

      <motion.div
        initial={{opacity: 0, y: 16}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true, amount: 0.3}}
        transition={{duration: 0.65, ease: [0.16, 1, 0.3, 1]}}
        className="inline-flex items-center justify-center text-[#825122]"
      >
        <Gift className="w-6 h-6 stroke-[1.5]" />
      </motion.div>

      <motion.h2
        initial={{opacity: 0, y: 16}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true, amount: 0.3}}
        transition={{duration: 0.65, delay: 0.06, ease: [0.16, 1, 0.3, 1]}}
        className="mt-2 font-serif-display text-[23px] tracking-[0.2em] text-[#231A15] font-normal uppercase"
      >
        {WEDDING_DATA.gift.title}
      </motion.h2>

      <motion.p
        initial={{opacity: 0, y: 14}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true, amount: 0.3}}
        transition={{duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1]}}
        className="mt-1 font-script text-[24px] text-[#4A3B32]"
      >
        {WEDDING_DATA.gift.subtitle}
      </motion.p>

      <motion.p
        initial={{opacity: 0, y: 14}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true, amount: 0.3}}
        transition={{duration: 0.65, delay: 0.18, ease: [0.16, 1, 0.3, 1]}}
        className="mt-3 text-[11.5px] leading-[1.65] text-[#4A3B32] max-w-[350px] mx-auto"
      >
        {WEDDING_DATA.gift.description}
      </motion.p>

      <motion.div
        initial={{opacity: 0, y: 14}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true, amount: 0.3}}
        transition={{duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1]}}
        className="mt-5"
      >
        <button
          type="button"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
          className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-[#8B644B] hover:bg-[#75523C] active:scale-[0.98] px-7 py-2.5 text-[11px] font-medium tracking-[0.16em] uppercase text-white shadow-[0_4px_14px_rgba(62,38,24,0.18)] transition-all"
        >
          <span>{isOpen ? 'Tutup Tanda Kasih' : 'Kirim Tanda Kasih'}</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
          />
        </button>
      </motion.div>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="gift-panel"
            initial={{opacity: 0, y: 14}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -8}}
            transition={{duration: 0.3, ease: [0.16, 1, 0.3, 1]}}
            className="mt-6"
          >
            {/* Interactive Segmented Tab Switch */}
            <div
              role="tablist"
              aria-label="Pilih metode tanda kasih"
              className="inline-grid grid-cols-2 gap-1.5 rounded-full bg-white/85 p-1.5 border border-[#B69378]/45 shadow-xs"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'transfer'}
                onClick={() => setActiveTab('transfer')}
                className={`min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-1.5 text-[11px] font-medium tracking-[0.08em] uppercase transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === 'transfer'
                    ? 'bg-[#8B644B] text-white shadow-xs'
                    : 'text-[#3E2618] hover:bg-[#F4ECE2]'
                }`}
              >
                <CreditCard className="w-3.5 h-3.5 shrink-0" />
                <span>Transfer Bank</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'kado'}
                onClick={() => setActiveTab('kado')}
                className={`min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-1.5 text-[11px] font-medium tracking-[0.08em] uppercase transition-colors whitespace-nowrap shrink-0 ${
                  activeTab === 'kado'
                    ? 'bg-[#8B644B] text-white shadow-xs'
                    : 'text-[#3E2618] hover:bg-[#F4ECE2]'
                }`}
              >
                <Package className="w-3.5 h-3.5 shrink-0" />
                <span>Kirim Kado</span>
              </button>
            </div>

            {/* Tab Content */}
            <div className="mt-5">
              <AnimatePresence mode="wait">
                {activeTab === 'transfer' ? (
                  <motion.div
                    key="transfer"
                    initial={{opacity: 0, y: 10}}
                    animate={{opacity: 1, y: 0}}
                    exit={{opacity: 0, y: -8}}
                    transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
                    className="space-y-3"
                  >
                    {WEDDING_DATA.gift.accounts.map((account) => {
                      const isCopied = copiedId === account.id;
                      return (
                        <div
                          key={account.id}
                          className="rounded-2xl bg-[#FAF7F2]/95 border border-[#B69378]/45 p-5 text-left shadow-[0_6px_18px_rgba(47,36,30,0.07)]"
                        >
                          <div className="flex items-center justify-between gap-3">
                            <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#825122]">
                              {account.bankName}
                            </span>
                            <span className="text-[11px] text-[#736156]">Rekening Contoh</span>
                          </div>

                          <p className="mt-2.5 font-serif-display text-[26px] font-medium tracking-[0.06em] text-[#231A15] tabular-nums">
                            {account.displayNumber}
                          </p>
                          <p className="mt-0.5 text-[12px] text-[#4A3B32]">
                            a.n.{' '}
                            <span className="font-semibold text-[#231A15]">
                              {account.accountHolder}
                            </span>
                          </p>

                          <button
                            type="button"
                            onClick={() => handleCopy(account.id, account.accountNumber)}
                            className="mt-4 w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full border border-[#B69378]/75 bg-white hover:bg-[#F4ECE2] active:scale-[0.99] px-5 py-2 text-[11px] font-medium tracking-[0.14em] uppercase text-[#3E2618] transition-all"
                          >
                            {isCopied ? (
                              <>
                                <Check className="w-4 h-4 text-[#2A4D38]" />
                                <span>Nomor Rekening Tersalin</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-4 h-4" />
                                <span>Salin Rekening</span>
                              </>
                            )}
                          </button>
                        </div>
                      );
                    })}
                  </motion.div>
                ) : (
                  <motion.div
                    key="kado"
                    initial={{opacity: 0, y: 10}}
                    animate={{opacity: 1, y: 0}}
                    exit={{opacity: 0, y: -8}}
                    transition={{duration: 0.25, ease: [0.16, 1, 0.3, 1]}}
                    className="rounded-2xl bg-[#FAF7F2]/95 border border-[#B69378]/45 p-5 text-left shadow-[0_6px_18px_rgba(47,36,30,0.07)]"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#825122]">
                        Alamat Pengiriman Kado
                      </span>
                      <span className="text-[11px] text-[#736156]">Alamat Contoh</span>
                    </div>

                    <p className="mt-3 text-[13px] font-semibold text-[#231A15]">
                      {WEDDING_DATA.gift.physicalGift.recipient}
                    </p>
                    <p className="mt-0.5 text-[12px] text-[#736156] tabular-nums">
                      {WEDDING_DATA.gift.physicalGift.phone}
                    </p>
                    <p className="mt-2 text-[12px] leading-[1.6] text-[#4A3B32]">
                      {WEDDING_DATA.gift.physicalGift.address}
                    </p>

                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(
                          'physical-address',
                          `${WEDDING_DATA.gift.physicalGift.recipient} (${WEDDING_DATA.gift.physicalGift.phone}) — ${WEDDING_DATA.gift.physicalGift.address}`,
                        )
                      }
                      className="mt-4 w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full border border-[#B69378]/75 bg-white hover:bg-[#F4ECE2] active:scale-[0.99] px-5 py-2 text-[11px] font-medium tracking-[0.14em] uppercase text-[#3E2618] transition-all"
                    >
                      {copiedId === 'physical-address' ? (
                        <>
                          <Check className="w-4 h-4 text-[#2A4D38]" />
                          <span>Alamat Tersalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>Salin Alamat Pengiriman</span>
                        </>
                      )}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
