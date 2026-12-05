import {useEffect, useRef, useState, type FormEvent} from 'react';
import {motion, useReducedMotion} from 'motion/react';
import {ArrowUp, CheckCircle2, Heart, MessageCircleHeart} from 'lucide-react';
import {WEDDING_DATA} from '../data/weddingData';
import type {RsvpEntry} from './RsvpModal';

interface WishesSectionProps {
  entries: RsvpEntry[];
  onAddEntry: (entry: RsvpEntry) => void;
  onToggleAmen: (id: string) => void;
}

export function WishesSection({entries, onAddEntry, onToggleAmen}: WishesSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [name, setName] = useState('');
  const [status, setStatus] = useState<RsvpEntry['status']>('Hadir');
  const [wish, setWish] = useState('');
  const [error, setError] = useState('');
  const [justSent, setJustSent] = useState(false);
  const sentTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (sentTimerRef.current !== null) {
        window.clearTimeout(sentTimerRef.current);
      }
    };
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedWish = wish.trim();

    if (!trimmedName) {
      setError('Mohon tuliskan nama Anda terlebih dahulu.');
      return;
    }
    if (!trimmedWish) {
      setError('Mohon tuliskan ucapan atau doa terbaik Anda.');
      return;
    }

    const newEntry: RsvpEntry = {
      id: `${Date.now()}`,
      name: trimmedName,
      status,
      guests: status === 'Berhalangan' ? 0 : 1,
      wish: trimmedWish,
      createdAt: new Date().toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      amenCount: 0,
      amenedByMe: false,
    };

    onAddEntry(newEntry);
    setName('');
    setWish('');
    setError('');
    setJustSent(true);
    if (sentTimerRef.current !== null) {
      window.clearTimeout(sentTimerRef.current);
    }
    sentTimerRef.current = window.setTimeout(() => setJustSent(false), 3200);
  };

  const commentEntries = entries.filter((item) => item.wish.trim().length > 0);

  return (
    <section
      id="wishes"
      className="relative bg-[#FAF7F2] px-6 pt-16 pb-12 overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-ease-latte-to-ivory"
      />
      <div className="relative z-10 text-center">
        <motion.div
          initial={{opacity: 0, y: 16}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.3}}
          transition={{duration: 0.65, ease: [0.16, 1, 0.3, 1]}}
          className="inline-flex items-center justify-center text-[#825122]"
        >
          <MessageCircleHeart className="w-6 h-6 stroke-[1.5]" />
        </motion.div>

        <motion.h2
          initial={{opacity: 0, y: 16}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.3}}
          transition={{duration: 0.65, delay: 0.06, ease: [0.16, 1, 0.3, 1]}}
          className="mt-2 font-serif-display text-[23px] tracking-[0.2em] text-[#231A15] font-normal uppercase"
        >
          Ucapan &amp; Doa
        </motion.h2>

        <motion.p
          initial={{opacity: 0, y: 14}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.3}}
          transition={{duration: 0.65, delay: 0.14, ease: [0.16, 1, 0.3, 1]}}
          className="mt-1 font-script text-[24px] text-[#4A3B32]"
        >
          Doa Restu untuk Mempelai
        </motion.p>
      </div>

      {/* Inline Guest Comment & Prayer Form */}
      <motion.form
        onSubmit={handleSubmit}
        initial={{opacity: 0, y: 18}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true, amount: 0.2}}
        transition={{duration: 0.7, delay: 0.16, ease: [0.16, 1, 0.3, 1]}}
        className="relative z-10 mt-6 rounded-2xl bg-white/85 border border-[#B69378]/40 p-4 shadow-[0_6px_22px_rgba(47,36,30,0.06)] space-y-3.5"
      >
        <div>
          <label
            htmlFor="wish-name"
            className="block text-[11px] font-medium tracking-[0.1em] uppercase text-[#4A3B32] mb-1"
          >
            Nama Pengirim
          </label>
          <input
            id="wish-name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (error) setError('');
            }}
            placeholder="Tulis nama Anda"
            className="w-full min-h-[44px] rounded-xl border border-[#B69378]/50 bg-[#FAF7F2]/60 px-3.5 py-2 text-sm text-[#2F241E] placeholder:text-[#736156]/70 focus:outline-none focus:ring-2 focus:ring-[#8B644B]"
          />
        </div>

        <div>
          <span className="block text-[11px] font-medium tracking-[0.1em] uppercase text-[#4A3B32] mb-1">
            Kehadiran
          </span>
          <div className="grid grid-cols-3 gap-1.5">
            {(['Hadir', 'InsyaAllah Hadir', 'Berhalangan'] as const).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setStatus(option)}
                className={`min-h-[44px] rounded-xl px-2 py-1.5 text-[11px] font-medium transition-colors border whitespace-nowrap truncate ${
                  status === option
                    ? 'bg-[#8B644B] text-white border-[#8B644B]'
                    : 'bg-[#FAF7F2]/70 text-[#4A3B32] border-[#B69378]/40 hover:bg-[#F4ECE2]'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label
            htmlFor="wish-message"
            className="block text-[11px] font-medium tracking-[0.1em] uppercase text-[#4A3B32] mb-1"
          >
            Ucapan &amp; Doa
          </label>
          <textarea
            id="wish-message"
            rows={3}
            value={wish}
            onChange={(e) => {
              setWish(e.target.value);
              if (error) setError('');
            }}
            placeholder="Tuliskan doa dan harapan hangat untuk Cahya & Yusuf..."
            className="w-full rounded-xl border border-[#B69378]/50 bg-[#FAF7F2]/60 px-3.5 py-2.5 text-sm text-[#2F241E] placeholder:text-[#736156]/70 focus:outline-none focus:ring-2 focus:ring-[#8B644B]"
          />
        </div>

        {error && <p className="text-xs text-[#9E2A2B]">{error}</p>}

        {justSent && (
          <div className="flex items-center gap-2 text-xs text-[#2A4D38] bg-[#F4ECE2] rounded-xl px-3 py-2 border border-[#B69378]/40">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Terima kasih, ucapan &amp; doa Anda telah ditambahkan.</span>
          </div>
        )}

        <button
          type="submit"
          className="w-full min-h-[44px] rounded-full bg-[#8B644B] hover:bg-[#75523C] active:scale-[0.98] px-6 py-2.5 text-[11px] font-medium tracking-[0.18em] uppercase text-white shadow-[0_4px_12px_rgba(62,38,24,0.16)] transition-all"
        >
          Kirim Ucapan
        </button>
      </motion.form>

      {/* Public Wishes & Comments Wall */}
      <div className="relative z-10 mt-7">
        <div className="flex items-center justify-between text-xs text-[#736156] pb-2.5 border-b border-[#B69378]/35">
          <span className="font-medium tracking-[0.12em] uppercase text-[#4A3B32]">
            Komentar &amp; Doa Tamu
          </span>
          <span className="tabular-nums">{commentEntries.length} ucapan</span>
        </div>

        {commentEntries.length === 0 ? (
          <div className="mt-4 rounded-2xl border border-dashed border-[#B69378]/50 bg-white/55 px-5 py-7 text-center">
            <p className="font-serif-display italic text-[15px] text-[#4A3B32] leading-relaxed">
              Belum ada ucapan yang tertulis. Jadilah yang pertama mengirimkan doa restu untuk{' '}
              {WEDDING_DATA.coupleShortName}.
            </p>
          </div>
        ) : (
          <div className="mt-3.5 space-y-3 max-h-[360px] overflow-y-auto pr-1">
            {commentEntries.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{opacity: 0, y: 12}}
                animate={{opacity: 1, y: 0}}
                transition={{duration: 0.4, delay: Math.min(idx * 0.05, 0.25), ease: [0.16, 1, 0.3, 1]}}
                className="rounded-2xl bg-white/90 border border-[#B69378]/30 p-4 shadow-[0_2px_10px_rgba(47,36,30,0.04)]"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-[13.5px] font-semibold text-[#231A15] truncate">
                    {item.name}
                  </h3>
                  <span className="text-[11px] text-[#736156] shrink-0 whitespace-nowrap">
                    {item.status} · {item.createdAt}
                  </span>
                </div>

                <p className="mt-2 font-serif-display italic text-[14.5px] leading-[1.6] text-[#2F241E]">
                  “{item.wish}”
                </p>

                <div className="mt-2.5 flex justify-end">
                  <button
                    type="button"
                    onClick={() => onToggleAmen(item.id)}
                    className={`min-h-[44px] inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] transition-colors border ${
                      item.amenedByMe
                        ? 'bg-[#F4ECE2] text-[#825122] border-[#8B644B]'
                        : 'bg-transparent text-[#736156] border-[#B69378]/35 hover:bg-[#F4ECE2]/70'
                    }`}
                    aria-pressed={Boolean(item.amenedByMe)}
                  >
                    <Heart
                      className={`w-3.5 h-3.5 ${item.amenedByMe ? 'fill-[#8B644B] text-[#8B644B]' : ''}`}
                    />
                    <span className="tabular-nums">
                      Aamiin{(item.amenCount ?? 0) > 0 ? ` · ${item.amenCount}` : ''}
                    </span>
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      <footer className="relative z-10 mt-12 pt-8 border-t border-[#B69378]/35 text-center">
        <p className="font-serif-display italic text-[14.5px] leading-[1.65] text-[#4A3B32] max-w-[330px] mx-auto">
          {WEDDING_DATA.closingMessage}
        </p>

        <p className="mt-4 font-script text-[30px] leading-none text-[#231A15]">
          {WEDDING_DATA.coupleShortName}
        </p>

        <p className="mt-2 text-[11px] text-[#736156] tracking-[0.16em] uppercase">
          03 Januari 2027
        </p>

        <button
          type="button"
          onClick={() =>
            window.scrollTo({top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth'})
          }
          className="mt-6 min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full border border-[#B69378]/60 bg-white/80 hover:bg-[#F4ECE2] active:scale-[0.98] px-5 py-2 text-[11px] font-medium tracking-[0.16em] uppercase text-[#3E2618] transition-all"
        >
          <ArrowUp className="w-3.5 h-3.5 text-[#825122]" />
          <span>Kembali ke Atas</span>
        </button>
      </footer>
    </section>
  );
}
