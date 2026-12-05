import {useEffect, useMemo, useRef, useState} from 'react';
import {AnimatePresence, motion, useReducedMotion, useScroll, useTransform} from 'motion/react';
import {ChevronLeft, ChevronRight, X} from 'lucide-react';
import {WEDDING_DATA, type GalleryPhoto} from '../data/weddingData';

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

const LEFT_COL_VARIANTS = [
  // moment-2: diagonal slide from left with gentle tilt
  {
    initial: {opacity: 0, x: -34, y: 24, rotate: -2.4, scale: 0.94},
    visible: {opacity: 1, x: 0, y: 0, rotate: 0, scale: 1},
    transition: {duration: 0.85, ease: EASE_EDITORIAL},
  },
  // moment-5: vertical shutter unfold
  {
    initial: {
      opacity: 0,
      y: 20,
      scale: 0.96,
      clipPath: 'inset(0% 0% 100% 0% round 12px)',
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      clipPath: 'inset(0% 0% 0% 0% round 12px)',
    },
    transition: {duration: 0.9, delay: 0.08, ease: EASE_EDITORIAL},
  },
  // moment-7: sweep from bottom-left with counter tilt
  {
    initial: {opacity: 0, x: -28, y: 36, rotate: 2.2, scale: 0.92},
    visible: {opacity: 1, x: 0, y: 0, rotate: 0, scale: 1},
    transition: {duration: 0.85, delay: 0.06, ease: EASE_EDITORIAL},
  },
] as const;

const RIGHT_COL_VARIANTS = [
  // moment-3: horizontal curtain wipe from right
  {
    initial: {
      opacity: 0,
      x: 24,
      rotate: 1.6,
      clipPath: 'inset(0% 0% 0% 100% round 12px)',
    },
    visible: {
      opacity: 1,
      x: 0,
      rotate: 0,
      clipPath: 'inset(0% 0% 0% 0% round 12px)',
    },
    transition: {duration: 0.88, delay: 0.08, ease: EASE_EDITORIAL},
  },
  // moment-4: spring depth bloom
  {
    initial: {opacity: 0, scale: 0.84, y: 28, rotate: -1.8},
    visible: {opacity: 1, scale: 1, y: 0, rotate: 0},
    transition: {type: 'spring' as const, stiffness: 155, damping: 19, delay: 0.06},
  },
  // moment-6: upward curtain sweep from bottom-right
  {
    initial: {
      opacity: 0,
      x: 26,
      y: 28,
      rotate: -1.6,
      clipPath: 'inset(22% 0% 0% 0% round 12px)',
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      rotate: 0,
      clipPath: 'inset(0% 0% 0% 0% round 12px)',
    },
    transition: {duration: 0.9, delay: 0.1, ease: EASE_EDITORIAL},
  },
] as const;

export function MomentGallery() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const {scrollYProgress} = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const bgParallaxY = useTransform(scrollYProgress, [0, 1], [-95, 95]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.14, 1.22]);
  const heroParallaxY = useTransform(scrollYProgress, [0, 1], [10, -14]);
  const leftColY = useTransform(scrollYProgress, [0, 1], [14, -20]);
  const rightColY = useTransform(scrollYProgress, [0, 1], [-10, 22]);

  const allPhotos: GalleryPhoto[] = useMemo(
    () => [
      WEDDING_DATA.gallery.heroWide,
      WEDDING_DATA.gallery.leftCol[0],
      WEDDING_DATA.gallery.rightCol[0],
      WEDDING_DATA.gallery.rightCol[1],
      WEDDING_DATA.gallery.leftCol[1],
      WEDDING_DATA.gallery.rightCol[2],
      WEDDING_DATA.gallery.leftCol[2],
    ],
    [],
  );

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [slideDir, setSlideDir] = useState<1 | -1>(1);

  const openPhoto = (id: string) => {
    const idx = allPhotos.findIndex((p) => p.id === id);
    if (idx !== -1) {
      setSlideDir(1);
      setActiveIndex(idx);
    }
  };

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setSlideDir(1);
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % allPhotos.length));
      }
      if (e.key === 'ArrowLeft') {
        setSlideDir(-1);
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + allPhotos.length) % allPhotos.length,
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, allPhotos.length]);

  const currentPhoto = activeIndex !== null ? allPhotos[activeIndex] : null;

  return (
    <section
      id="moment"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F4ECE2] pt-16 pb-20"
    >
      {/* Parallax atmospheric beach background behind gallery photos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <motion.div
          style={prefersReducedMotion ? undefined : {y: bgParallaxY, scale: bgScale}}
          className="absolute -inset-y-24 inset-x-0 will-change-transform"
        >
          <img
            src={WEDDING_DATA.assets.momentBgPhoto}
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center opacity-50"
          />
        </motion.div>
        <div className="absolute inset-x-0 top-0 h-44 bg-ease-latte-fade-down" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-ease-latte-fade-up" />
      </div>

      <div className="relative z-10 px-6">
        <motion.h2
          initial={{opacity: 0, y: 16}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.4}}
          transition={{duration: 0.65, ease: EASE_EDITORIAL}}
          className="text-center font-serif-display text-[28px] tracking-[0.28em] text-[#231A15] font-normal mb-7"
        >
          MOMENT
        </motion.h2>

        {/* Top wide beach walk photo — curtain frame reveal + gentle zoom settle */}
        <motion.div style={prefersReducedMotion ? undefined : {y: heroParallaxY}}>
          <motion.button
            type="button"
            onClick={() => openPhoto(WEDDING_DATA.gallery.heroWide.id)}
            initial={
              prefersReducedMotion
                ? {opacity: 0}
                : {
                    opacity: 0,
                    scale: 0.97,
                    clipPath: 'inset(10% 6% 10% 6% round 12px)',
                  }
            }
            whileInView={
              prefersReducedMotion
                ? {opacity: 1}
                : {
                    opacity: 1,
                    scale: 1,
                    clipPath: 'inset(0% 0% 0% 0% round 12px)',
                  }
            }
            viewport={{once: true, amount: 0.2}}
            transition={{duration: 0.95, ease: EASE_EDITORIAL}}
            whileTap={{scale: 0.985}}
            className="group relative block w-full overflow-hidden rounded-xl shadow-[0_10px_28px_rgba(47,36,30,0.16)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#825122] will-change-transform"
            aria-label={`Perbesar foto: ${WEDDING_DATA.gallery.heroWide.alt}`}
          >
            <motion.img
              src={WEDDING_DATA.gallery.heroWide.src}
              alt={WEDDING_DATA.gallery.heroWide.alt}
              referrerPolicy="no-referrer"
              loading="lazy"
              initial={prefersReducedMotion ? undefined : {scale: 1.12}}
              whileInView={prefersReducedMotion ? undefined : {scale: 1}}
              viewport={{once: true, amount: 0.2}}
              transition={{duration: 1.15, ease: EASE_EDITORIAL}}
              className="w-full aspect-[3/2] object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          </motion.button>
        </motion.div>

        {/* Asymmetric 2-column collage with counter-drifting scroll parallax */}
        <div className="mt-3 grid grid-cols-2 gap-3 items-start">
          {/* Left column */}
          <motion.div
            style={prefersReducedMotion ? undefined : {y: leftColY}}
            className="flex flex-col gap-3 will-change-transform"
          >
            {WEDDING_DATA.gallery.leftCol.map((photo, idx) => {
              const preset = LEFT_COL_VARIANTS[idx % LEFT_COL_VARIANTS.length];
              return (
                <motion.button
                  key={photo.id}
                  type="button"
                  onClick={() => openPhoto(photo.id)}
                  initial={prefersReducedMotion ? {opacity: 0} : preset.initial}
                  whileInView={prefersReducedMotion ? {opacity: 1} : preset.visible}
                  viewport={{once: true, amount: 0.15}}
                  transition={prefersReducedMotion ? {duration: 0.35} : preset.transition}
                  whileTap={{scale: 0.975}}
                  className="group block w-full overflow-hidden rounded-xl shadow-[0_8px_22px_rgba(47,36,30,0.14)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#825122] will-change-transform"
                  aria-label={`Perbesar foto: ${photo.alt}`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className={`w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
                      idx === 0 ? 'aspect-[2/3]' : 'aspect-[3/2]'
                    }`}
                  />
                </motion.button>
              );
            })}
          </motion.div>

          {/* Right column */}
          <motion.div
            style={prefersReducedMotion ? undefined : {y: rightColY}}
            className="flex flex-col gap-3 will-change-transform"
          >
            {WEDDING_DATA.gallery.rightCol.map((photo, idx) => {
              const preset = RIGHT_COL_VARIANTS[idx % RIGHT_COL_VARIANTS.length];
              return (
                <motion.button
                  key={photo.id}
                  type="button"
                  onClick={() => openPhoto(photo.id)}
                  initial={prefersReducedMotion ? {opacity: 0} : preset.initial}
                  whileInView={prefersReducedMotion ? {opacity: 1} : preset.visible}
                  viewport={{once: true, amount: 0.15}}
                  transition={prefersReducedMotion ? {duration: 0.35} : preset.transition}
                  whileTap={{scale: 0.975}}
                  className="group block w-full overflow-hidden rounded-xl shadow-[0_8px_22px_rgba(47,36,30,0.14)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#825122] will-change-transform"
                  aria-label={`Perbesar foto: ${photo.alt}`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className={`w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
                      idx === 0
                        ? 'aspect-[16/10]'
                        : idx === 1
                          ? 'aspect-[4/3]'
                          : 'aspect-[2/3]'
                    }`}
                  />
                </motion.button>
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {currentPhoto && activeIndex !== null && (
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.22}}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Galeri foto pre-wedding Cahya dan Yusuf"
            onClick={() => setActiveIndex(null)}
          >
            <div
              className="relative w-full max-w-2xl flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="w-full flex items-center justify-between mb-3 text-white/90">
                <span className="text-xs tracking-[0.2em] uppercase tabular-nums">
                  {activeIndex + 1} / {allPhotos.length}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
                  aria-label="Tutup galeri"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative w-full overflow-hidden rounded-2xl bg-black/40">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.img
                    key={currentPhoto.id}
                    src={currentPhoto.src}
                    alt={currentPhoto.alt}
                    referrerPolicy="no-referrer"
                    initial={
                      prefersReducedMotion
                        ? {opacity: 0}
                        : {opacity: 0, x: slideDir * 28, scale: 0.97}
                    }
                    animate={{opacity: 1, x: 0, scale: 1}}
                    exit={
                      prefersReducedMotion
                        ? {opacity: 0}
                        : {opacity: 0, x: -slideDir * 28, scale: 0.97}
                    }
                    transition={{duration: 0.28, ease: EASE_EDITORIAL}}
                    className="max-h-[75vh] w-full object-contain mx-auto"
                  />
                </AnimatePresence>
              </div>

              <p className="mt-3 text-center font-serif-display italic text-lg text-white/90">
                {currentPhoto.caption}
              </p>

              <div className="mt-4 flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setSlideDir(-1);
                    setActiveIndex(
                      (activeIndex - 1 + allPhotos.length) % allPhotos.length,
                    );
                  }}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-white/12 hover:bg-white/22 text-white transition-colors"
                  aria-label="Foto sebelumnya"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSlideDir(1);
                    setActiveIndex((activeIndex + 1) % allPhotos.length);
                  }}
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-white/12 hover:bg-white/22 text-white transition-colors"
                  aria-label="Foto berikutnya"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
