import {useEffect, useRef, useState, type FormEvent} from 'react';
import {AnimatePresence, motion} from 'motion/react';
import {CheckCircle2, Heart, X} from 'lucide-react';

export interface RsvpEntry {
  id: string;
  name: string;
  status: 'Hadir' | 'InsyaAllah Hadir' | 'Berhalangan';
  guests: number;
  wish: string;
  createdAt: string;
  amenCount?: number;
  amenedByMe?: boolean;
}

interface RsvpModalProps {
  open: boolean;
  onClose: () => void;
  entries: RsvpEntry[];
  onAddEntry: (entry: RsvpEntry) => void;
}

export function RsvpModal({open, onClose, entries, onAddEntry}: RsvpModalProps) {
  const [name, setName] = useState('');
  const [status, setStatus] = useState<RsvpEntry['status']>('Hadir');
  const [guests, setGuests] = useState(1);
  const [wish, setWish] = useState('');
  const [submittedEntry, setSubmittedEntry] = useState<RsvpEntry | null>(null);
  const [error, setError] = useState('');
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) {
      setSubmittedEntry(null);
      setError('');
      return;
    }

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

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) {
      setError('Mohon isi nama lengkap Anda terlebih dahulu.');
      return;
    }

    const entry: RsvpEntry = {
      id: `${Date.now()}`,
      name: trimmedName,
      status,
      guests: status === 'Berhalangan' ? 0 : guests,
      wish: wish.trim(),
      createdAt: new Date().toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      amenCount: 0,
      amenedByMe: false,
    };

    onAddEntry(entry);
    setSubmittedEntry(entry);
    setError('');
    setName('');
    setWish('');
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
          aria-labelledby="rsvp-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{y: 28, opacity: 0}}
            animate={{y: 0, opacity: 1}}
            exit={{y: 24, opacity: 0}}
            transition={{duration: 0.26, ease: [0.16, 1, 0.3, 1]}}
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:max-w-md max-h-[88vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-[#FAF7F2] p-6 shadow-2xl border border-[#B69378]/40"
          >
            <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-[#B69378]/60 sm:hidden" />

            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] tracking-[0.2em] uppercase text-[#736156]">
                  RSVP &amp; Doa Restu
                </p>
                <h3
                  id="rsvp-modal-title"
                  className="mt-1 font-serif-display text-2xl font-medium text-[#2F241E]"
                >
                  Konfirmasi Kehadiran
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full text-[#3E2618] hover:bg-[#F4ECE2] transition-colors"
                aria-label="Tutup form konfirmasi"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submittedEntry ? (
              <div className="mt-5 rounded-2xl bg-[#F4ECE2] border border-[#B69378]/45 p-5 text-center">
                <CheckCircle2 className="w-10 h-10 text-[#2A4D38] mx-auto" />
                <h4 className="mt-3 font-serif-display text-xl font-medium text-[#2F241E]">
                  Terima Kasih, {submittedEntry.name}
                </h4>
                <p className="mt-1.5 text-sm text-[#4A3B32]">
                  Konfirmasi Anda ({submittedEntry.status}
                  {submittedEntry.guests > 0 ? ` · ${submittedEntry.guests} tamu` : ''}) telah
                  tersimpan.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedEntry(null)}
                  className="mt-4 min-h-[44px] rounded-full bg-[#8B644B] px-6 py-2 text-xs font-medium tracking-[0.14em] uppercase text-white hover:bg-[#75523C] transition-colors"
                >
                  Kirim Konfirmasi Lain
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="rsvp-name"
                    className="block text-xs font-medium tracking-[0.08em] uppercase text-[#4A3B32] mb-1.5"
                  >
                    Nama Lengkap
                  </label>
                  <input
                    id="rsvp-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Contoh: Ahmad Firdaus"
                    className="w-full min-h-[44px] rounded-xl border border-[#B69378]/60 bg-white px-3.5 py-2.5 text-sm text-[#2F241E] placeholder:text-[#736156]/70 focus:outline-none focus:ring-2 focus:ring-[#8B644B]"
                  />
                  {error && <p className="mt-1.5 text-xs text-[#9E2A2B]">{error}</p>}
                </div>

                <div>
                  <span className="block text-xs font-medium tracking-[0.08em] uppercase text-[#4A3B32] mb-1.5">
                    Status Kehadiran
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {(['Hadir', 'InsyaAllah Hadir', 'Berhalangan'] as const).map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setStatus(option)}
                        className={`min-h-[44px] rounded-xl px-2 py-2 text-xs font-medium transition-colors border ${
                          status === option
                            ? 'bg-[#8B644B] text-white border-[#8B644B]'
                            : 'bg-white text-[#4A3B32] border-[#B69378]/45 hover:bg-[#F4ECE2]'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                {status !== 'Berhalangan' && (
                  <div>
                    <label
                      htmlFor="rsvp-guests"
                      className="block text-xs font-medium tracking-[0.08em] uppercase text-[#4A3B32] mb-1.5"
                    >
                      Jumlah Tamu
                    </label>
                    <select
                      id="rsvp-guests"
                      value={guests}
                      onChange={(e) => setGuests(Number(e.target.value))}
                      className="w-full min-h-[44px] rounded-xl border border-[#B69378]/60 bg-white px-3.5 py-2.5 text-sm text-[#2F241E] focus:outline-none focus:ring-2 focus:ring-[#8B644B]"
                    >
                      {[1, 2, 3, 4].map((count) => (
                        <option key={count} value={count}>
                          {count} Orang
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div>
                  <label
                    htmlFor="rsvp-wish"
                    className="block text-xs font-medium tracking-[0.08em] uppercase text-[#4A3B32] mb-1.5"
                  >
                    Ucapan &amp; Doa (Opsional)
                  </label>
                  <textarea
                    id="rsvp-wish"
                    rows={3}
                    value={wish}
                    onChange={(e) => setWish(e.target.value)}
                    placeholder="Tuliskan doa terbaik untuk Cahya & Yusuf..."
                    className="w-full rounded-xl border border-[#B69378]/60 bg-white px-3.5 py-2.5 text-sm text-[#2F241E] placeholder:text-[#736156]/70 focus:outline-none focus:ring-2 focus:ring-[#8B644B]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full min-h-[48px] rounded-full bg-[#8B644B] px-6 py-3 text-xs font-medium tracking-[0.18em] uppercase text-white hover:bg-[#75523C] active:scale-[0.99] transition-all"
                >
                  Kirim Konfirmasi
                </button>
              </form>
            )}

            {entries.length > 0 && (
              <div className="mt-6 pt-5 border-t border-[#B69378]/35">
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#736156] mb-3">
                  Catatan Kehadiran &amp; Doa ({entries.length})
                </p>
                <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
                  {entries.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-xl bg-white/90 border border-[#B69378]/30 p-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[#2F241E] truncate">
                          {item.name}
                        </span>
                        <span className="text-[11px] text-[#736156] shrink-0">
                          {item.status}
                          {item.guests > 0 ? ` · ${item.guests}` : ''}
                        </span>
                      </div>
                      {item.wish && (
                        <p className="mt-1.5 text-xs leading-relaxed text-[#4A3B32] italic">
                          “{item.wish}”
                        </p>
                      )}
                      <div className="mt-1.5 flex items-center gap-1 text-[10px] text-[#736156]">
                        <Heart className="w-3 h-3 text-[#8B644B]" />
                        <span>{item.createdAt}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
