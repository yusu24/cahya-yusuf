import {useEffect, useState} from 'react';
import {motion} from 'motion/react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
}

function computeTimeLeft(targetIso: string): TimeLeft {
  const targetMs = new Date(targetIso).getTime();
  const diff = targetMs - Date.now();
  if (diff <= 0 || Number.isNaN(diff)) {
    return {days: 0, hours: 0, minutes: 0, seconds: 0, expired: true};
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return {days, hours, minutes, seconds, expired: false};
}

interface CountdownTimerProps {
  targetIso: string;
  compact?: boolean;
}

export function CountdownTimer({targetIso, compact = false}: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => computeTimeLeft(targetIso));

  useEffect(() => {
    setTimeLeft(computeTimeLeft(targetIso));
    const id = window.setInterval(() => {
      setTimeLeft(computeTimeLeft(targetIso));
    }, 1000);
    return () => window.clearInterval(id);
  }, [targetIso]);

  const units = [
    {label: 'HARI', value: String(timeLeft.days).padStart(2, '0')},
    {label: 'JAM', value: String(timeLeft.hours).padStart(2, '0')},
    {label: 'MENIT', value: String(timeLeft.minutes).padStart(2, '0')},
    {label: 'DETIK', value: String(timeLeft.seconds).padStart(2, '0')},
  ];

  if (compact) {
    return (
      <div
        role="timer"
        aria-live="polite"
        aria-label="Hitung mundur menuju akad nikah Cahya dan Yusuf"
        className="grid grid-cols-4 gap-2.5"
      >
        {units.map((unit) => (
          <div
            key={unit.label}
            className="flex flex-col items-center justify-center rounded-2xl bg-[#FAF7F2]/92 border border-[#B69378]/40 py-2.5 px-2"
          >
            <span className="font-serif-display text-2xl font-medium text-[#2F241E] tabular-nums leading-none">
              {unit.value}
            </span>
            <span className="mt-1 text-[10px] tracking-[0.18em] text-[#736156] font-medium">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      role="timer"
      aria-live="polite"
      aria-label="Hitung mundur menuju hari pernikahan"
      className="w-full"
    >
      <div className="grid grid-cols-4 gap-3 sm:gap-4 max-w-[368px] mx-auto">
        {units.map((unit, index) => (
          <motion.div
            key={unit.label}
            initial={{opacity: 0, y: 14}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.4}}
            transition={{duration: 0.55, delay: index * 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-col items-center"
          >
            <div className="w-[74px] h-[74px] sm:w-[78px] sm:h-[78px] rounded-full bg-gradient-to-b from-white to-[#F4ECE2] border border-[#B69378]/65 ring-1 ring-inset ring-white/90 flex items-center justify-center shadow-[0_8px_22px_rgba(130,81,34,0.09)]">
              <span className="font-serif-display text-[32px] font-medium text-[#2F241E] tabular-nums leading-none">
                {unit.value}
              </span>
            </div>
            <span className="mt-3 text-[10.5px] tracking-[0.24em] text-[#736156] font-medium">
              {unit.label}
            </span>
          </motion.div>
        ))}
      </div>
      {timeLeft.expired && (
        <p className="mt-4 text-xs text-[#736156] font-serif-display italic">
          Hari bahagia telah tiba — Minggu, 03 Januari 2027
        </p>
      )}
    </div>
  );
}
