import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Film,
  Images,
  Pause,
  Play,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SITE_CONTENT } from '../data/content';
import { PHOTOS } from '../data/photos';

gsap.registerPlugin(ScrollTrigger);

const SLIDE_DURATION_MS = 6500;

const CHAPTER_THEMES = {
  early: {
    badge: 'ARCHIVE · 01',
    accentText: 'text-[#E7A854]',
    frameBorder: 'border-[#D99B43]/45',
    glowBg: 'radial-gradient(ellipse 75% 55% at 50% 45%, rgba(217, 155, 67, 0.14), transparent 72%)',
    imgTone: 'sepia-[12%] contrast-[1.03]',
  },
  man: {
    badge: 'PORTRAIT · 02',
    accentText: 'text-zinc-200',
    frameBorder: 'border-white/30',
    glowBg: 'radial-gradient(ellipse 70% 50% at 50% 35%, rgba(255, 255, 255, 0.11), transparent 72%)',
    imgTone: 'contrast-[1.04]',
  },
  strength: {
    badge: 'DISCIPLINE · 03',
    accentText: 'text-[#F0444A]',
    frameBorder: 'border-[#D71920]/55',
    glowBg: 'radial-gradient(ellipse 75% 55% at 50% 50%, rgba(215, 25, 32, 0.18), transparent 72%)',
    imgTone: 'saturate-[1.04] contrast-[1.04]',
  },
  family: {
    badge: 'HEART · 04',
    accentText: 'text-[#F6C87B]',
    frameBorder: 'border-[#E8B86D]/45',
    glowBg: 'radial-gradient(ellipse 75% 55% at 50% 45%, rgba(245, 180, 97, 0.16), transparent 72%)',
    imgTone: 'saturate-[1.03]',
  },
  memories: {
    badge: 'LEGACY · 05',
    accentText: 'text-[#F6E08A]',
    frameBorder: 'border-[#D4AF37]/60',
    glowBg: 'radial-gradient(ellipse 75% 55% at 50% 45%, rgba(212, 175, 55, 0.18), transparent 72%)',
    imgTone: '',
  },
};

export default function DocumentaryStory({ onExploreGallery }) {
  const storyItems = useMemo(() => {
    const items = [];
    for (const ch of SITE_CONTENT.documentary.chapters) {
      const chPhotos = PHOTOS.filter((p) => ch.categories.includes(p.category));
      chPhotos.forEach((photo, idxInChapter) => {
        items.push({
          ...photo,
          chapterId: ch.id,
          chapterCode: ch.code,
          chapterTitle: ch.title,
          chapterHeadline: ch.headline,
          chapterIndex: idxInChapter,
          chapterTotal: chPhotos.length,
        });
      });
    }
    return items;
  }, []);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progressPct, setProgressPct] = useState(0);
  const [inView, setInView] = useState(false);
  const [swipeOffset, setSwipeOffset] = useState(0);

  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const touchStateRef = useRef({ x: 0, y: 0, axis: null });
  const elapsedRef = useRef(0);

  const currentItem = storyItems[currentIndex] || storyItems[0];
  const totalCount = storyItems.length;
  const theme = CHAPTER_THEMES[currentItem?.chapterId] || CHAPTER_THEMES.memories;

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  // Pause documentary progression & Ken Burns off-screen to preserve battery
  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Preload next 2 full-resolution photographs cleanly without upfront 75-photo spike
  useEffect(() => {
    if (!totalCount || !inView) return;
    const next1 = storyItems[(currentIndex + 1) % totalCount];
    const next2 = storyItems[(currentIndex + 2) % totalCount];
    [next1, next2].forEach((item) => {
      if (item) {
        const im = new Image();
        im.src = item.src;
      }
    });
  }, [currentIndex, inView, storyItems, totalCount]);

  // Smooth playback timer when actively watching
  useEffect(() => {
    if (!isPlaying || !inView || prefersReduced || totalCount === 0) return;

    const tickMs = 100;
    const timer = setInterval(() => {
      elapsedRef.current += tickMs;
      const pct = Math.min(100, (elapsedRef.current / SLIDE_DURATION_MS) * 100);
      setProgressPct(pct);
      if (elapsedRef.current >= SLIDE_DURATION_MS) {
        elapsedRef.current = 0;
        setProgressPct(0);
        setCurrentIndex((prev) => (prev + 1) % totalCount);
      }
    }, tickMs);

    return () => clearInterval(timer);
  }, [isPlaying, inView, prefersReduced, totalCount]);

  // GSAP scroll-driven reveals on the 5 documentary chapter bands
  useEffect(() => {
    if (prefersReduced) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.doc-chapter-band').forEach((band) => {
        gsap.from(band, {
          y: 24,
          opacity: 0,
          duration: 0.65,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: band,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  const goToIndex = useCallback(
    (idx) => {
      elapsedRef.current = 0;
      setProgressPct(0);
      setCurrentIndex((idx + totalCount) % totalCount);
    },
    [totalCount]
  );

  const goPrev = useCallback(() => goToIndex(currentIndex - 1), [currentIndex, goToIndex]);
  const goNext = useCallback(() => goToIndex(currentIndex + 1), [currentIndex, goToIndex]);

  const jumpToChapter = useCallback(
    (chapterId) => {
      const idx = storyItems.findIndex((it) => it.chapterId === chapterId);
      if (idx !== -1) goToIndex(idx);
    },
    [storyItems, goToIndex]
  );

  const togglePause = useCallback(() => {
    setIsPlaying((prev) => !prev);
  }, []);

  // Desktop keyboard navigation while stage is visible
  useEffect(() => {
    const onKeyDown = (e) => {
      if (!inView) return;
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') goNext();
      else if (e.key === 'ArrowLeft') goPrev();
      else if (e.key === ' ' && document.activeElement === stageRef.current) {
        e.preventDefault();
        togglePause();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [inView, goNext, goPrev, togglePause]);

  // Axis-locked mobile swipe with real-time drag feedback (never steals vertical scroll)
  const handleTouchStart = (e) => {
    if (e.touches.length !== 1) return;
    touchStateRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
      axis: null,
    };
  };

  const handleTouchMove = (e) => {
    if (e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - touchStateRef.current.x;
    const dy = e.touches[0].clientY - touchStateRef.current.y;

    if (!touchStateRef.current.axis && (Math.abs(dx) > 10 || Math.abs(dy) > 10)) {
      touchStateRef.current.axis = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
    }

    if (touchStateRef.current.axis === 'x') {
      setSwipeOffset(Math.max(-90, Math.min(90, dx * 0.45)));
    }
  };

  const handleTouchEnd = (e) => {
    const dx = e.changedTouches[0].clientX - touchStateRef.current.x;
    const wasHorizontal = touchStateRef.current.axis === 'x';
    touchStateRef.current.axis = null;
    setSwipeOffset(0);

    if (wasHorizontal && Math.abs(dx) > 40) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const chapterEditorialGroups = useMemo(() => {
    return SITE_CONTENT.documentary.chapters.map((ch) => {
      const all = storyItems.filter((it) => it.chapterId === ch.id);
      const featured = all.filter((p) => p.featured);
      const rest = all.filter((p) => !p.featured);
      const picks = [...featured, ...rest].slice(0, 6);
      return { ...ch, total: all.length, picks, theme: CHAPTER_THEMES[ch.id] };
    });
  }, [storyItems]);

  return (
    <section
      ref={sectionRef}
      id="documentary-story"
      className="relative scroll-mt-6 overflow-hidden border-t border-[#D4AF37]/25 bg-[#050505] px-4 py-16 sm:px-6 sm:py-24"
    >
      {/* Dynamic Chapter Mood Backdrop */}
      <div
        className="pointer-events-none absolute inset-0 transition-all duration-700"
        style={{ background: theme.glowBg }}
      />
      <div className="film-grain pointer-events-none absolute inset-0" />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Documentary Title Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#101010] px-3.5 py-1 text-[10px] font-semibold tracking-[0.26em] text-[#F6E08A] uppercase sm:text-[11px]">
            <Film className="h-3.5 w-3.5 text-[#D4AF37]" />
            <span>{SITE_CONTENT.documentary.eyebrow}</span>
          </div>

          <h2 className="font-display text-4xl leading-[0.95] text-white sm:text-6xl md:text-7xl">
            THE STORY OF A{' '}
            <span className="text-gold-metallic">LEGEND.</span>
          </h2>

          <p className="mt-2.5 text-[11px] font-semibold tracking-[0.26em] text-[#A0A0A0] uppercase sm:text-sm">
            {SITE_CONTENT.documentary.subtitle}
          </p>
        </div>

        {/* Chapter Navigation Selector */}
        <div className="no-scrollbar mt-7 flex items-center gap-2 overflow-x-auto pb-1.5 sm:mt-9 sm:justify-center">
          {SITE_CONTENT.documentary.chapters.map((ch) => {
            const active = currentItem?.chapterId === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => jumpToChapter(ch.id)}
                className={`min-h-[42px] shrink-0 rounded-full px-4 py-2 text-xs font-semibold tracking-wider uppercase transition active:scale-95 ${
                  active
                    ? 'border border-[#D4AF37] bg-[#D71920] text-white shadow-[0_0_20px_rgba(215,25,32,0.45)]'
                    : 'border border-white/15 bg-[#101010] text-white/75 hover:border-[#D4AF37]/50 hover:text-white'
                }`}
              >
                {ch.shortTitle}
              </button>
            );
          })}
        </div>

        {/* ============================================================
            CINEMATIC INTERACTIVE DOCUMENTARY THEATER (MOBILE-FIRST FIT)
           ============================================================ */}
        <div
          ref={stageRef}
          tabIndex={0}
          aria-label="Interactive documentary photo player"
          className={`mt-4 overflow-hidden rounded-2xl border bg-[#090909] shadow-[0_28px_80px_rgba(0,0,0,0.85)] transition-colors duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${theme.frameBorder}`}
        >
          {/* Dedicated Chapter Typography Header ABOVE the image (never covers faces) */}
          <div className="flex flex-col gap-2 border-b border-white/10 bg-[#101010]/95 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentItem?.chapterId}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="min-w-0"
              >
                <span className={`font-condensed text-xs tracking-[0.26em] uppercase ${theme.accentText}`}>
                  {theme.badge} · {currentItem?.chapterTitle}
                </span>
                <h3 className="font-display mt-0.5 text-lg leading-tight tracking-wide text-[#F6E08A] sm:text-2xl">
                  {currentItem?.chapterHeadline}
                </h3>
              </motion.div>
            </AnimatePresence>

            <div className="flex shrink-0 items-center justify-between gap-2.5 sm:justify-end">
              <span className="rounded-full border border-white/15 bg-black/50 px-3 py-1 text-xs font-semibold tracking-wider text-white/85">
                {currentIndex + 1} / {totalCount}
              </span>
              <button
                type="button"
                onClick={togglePause}
                aria-label={isPlaying ? 'Pause documentary' : 'Resume documentary'}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#D4AF37]/50 bg-[#181818] px-4 py-1.5 text-xs font-semibold tracking-wider text-[#F6E08A] uppercase transition active:scale-95 hover:bg-[#D4AF37]/15"
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                <span>{isPlaying ? 'Pause' : 'Play'}</span>
              </button>
            </div>
          </div>

          {/* Large Theater Photograph Canvas (mobile-calibrated 50svh, desktop 64svh) */}
          <div
            onClick={() => {
              if (!touchStateRef.current.axis) togglePause();
            }}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            className="relative flex h-[50svh] min-h-[290px] w-full cursor-pointer items-center justify-center overflow-hidden bg-[#050505] p-2.5 sm:h-[64svh] sm:p-5 select-none touch-pan-y"
          >
            {/* Subtle blurred ambient cinema halo */}
            {currentItem && (
              <img
                src={currentItem.thumb}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-20 blur-2xl transition-opacity duration-500"
              />
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/75" />

            <AnimatePresence mode="wait">
              {currentItem && (
                <motion.div
                  key={currentItem.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.48, ease: 'easeInOut' }}
                  style={{
                    transform: swipeOffset !== 0 ? `translate3d(${swipeOffset}px, 0, 0)` : undefined,
                  }}
                  className="relative z-10 flex h-full w-full items-center justify-center overflow-hidden transition-transform duration-100"
                >
                  <img
                    src={currentItem.src}
                    srcSet={`${currentItem.thumb} 480w, ${currentItem.src} ${currentItem.width}w`}
                    sizes="(max-width: 640px) 94vw, 920px"
                    alt={`Murtaza — ${currentItem.chapterTitle}`}
                    width={currentItem.width}
                    height={currentItem.height}
                    className={`max-h-full max-w-full rounded-lg border border-white/10 object-contain shadow-[0_22px_70px_rgba(0,0,0,0.95)] ${theme.imgTone} ${
                      inView && !prefersReduced ? 'ken-burns-active' : ''
                    } ${!isPlaying || !inView ? 'ken-burns-paused' : ''}`}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Discreet corner paused pill (never covers faces) */}
            {!isPlaying && (
              <div className="pointer-events-none absolute top-3 right-3 z-20 rounded-full border border-[#D4AF37]/50 bg-black/85 px-3 py-1 text-[10px] font-semibold tracking-[0.22em] text-[#F6E08A] uppercase">
                Paused · Tap to Resume
              </div>
            )}

            {/* Desktop Prev / Next edge arrows */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              aria-label="Previous documentary photograph"
              className="absolute left-3 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white transition hover:border-[#D4AF37] hover:bg-black sm:flex"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              aria-label="Next documentary photograph"
              className="absolute right-3 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white transition hover:border-[#D4AF37] hover:bg-black sm:flex"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Discreet Progress Hairline & Touch Navigation Footer */}
          <div className="border-t border-white/10 bg-[#0d0d0d] px-4 py-3 sm:px-6">
            <div className="mb-3 h-1 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full bg-gradient-to-r from-[#D71920] via-[#D4AF37] to-[#F6E08A] transition-[width] duration-100"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={goPrev}
                className="inline-flex min-h-[44px] items-center gap-1 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold tracking-wider text-white/90 uppercase transition active:scale-95 hover:border-[#D4AF37]"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Prev</span>
              </button>

              <span className="text-center text-[10px] font-medium tracking-[0.16em] text-white/60 uppercase sm:text-[11px]">
                Swipe or tap · {currentItem?.chapterIndex + 1} / {currentItem?.chapterTotal}
              </span>

              <button
                type="button"
                onClick={goNext}
                className="inline-flex min-h-[44px] items-center gap-1 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold tracking-wider text-white/90 uppercase transition active:scale-95 hover:border-[#D4AF37]"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* ============================================================
            SCROLL-DRIVEN EDITORIAL CHAPTER SEQUENCES (5 CHAPTERS)
           ============================================================ */}
        <div className="mt-16 space-y-16 sm:mt-24 sm:space-y-24">
          {chapterEditorialGroups.map((chapter) => (
            <div
              key={chapter.id}
              id={`doc-chapter-${chapter.id}`}
              className="doc-chapter-band scroll-mt-12 border-t border-white/10 pt-10"
            >
              <div className="mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <span className={`font-condensed text-xs tracking-[0.28em] uppercase sm:text-sm ${chapter.theme.accentText}`}>
                    {chapter.title}
                  </span>
                  <h3 className="font-display mt-1 text-2xl text-white sm:text-4xl">
                    {chapter.headline}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    jumpToChapter(chapter.id);
                    stageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }}
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start rounded-full border border-[#D4AF37]/45 bg-[#101010] px-4 py-2 text-xs font-semibold tracking-wider text-[#F6E08A] uppercase transition active:scale-95 hover:border-[#D4AF37] hover:bg-[#D4AF37]/15 sm:self-auto"
                >
                  <Play className="h-3.5 w-3.5" />
                  <span>Play Chapter ({chapter.total})</span>
                </button>
              </div>

              <div className="columns-2 gap-3 space-y-3 sm:gap-4 sm:space-y-4 lg:columns-3">
                {chapter.picks.map((photo) => (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => {
                      const idx = storyItems.findIndex((s) => s.id === photo.id);
                      if (idx !== -1) {
                        goToIndex(idx);
                        stageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                      }
                    }}
                    className={`group relative block w-full break-inside-avoid overflow-hidden rounded-xl border bg-[#101010] p-1 text-left transition duration-300 active:scale-[0.98] hover:border-[#D4AF37]/65 ${chapter.theme.frameBorder}`}
                  >
                    <div
                      className="overflow-hidden rounded-lg bg-black"
                      style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
                    >
                      <img
                        src={photo.thumb}
                        srcSet={`${photo.thumb} 480w, ${photo.src} ${photo.width}w`}
                        sizes="(max-width: 640px) 45vw, 340px"
                        alt={`Murtaza — ${chapter.title}`}
                        width={photo.width}
                        height={photo.height}
                        loading="lazy"
                        decoding="async"
                        className={`h-full w-full object-contain transition duration-700 group-hover:scale-[1.03] ${chapter.theme.imgTone}`}
                      />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bridge CTA to the Independent Exploratory Hall of Fame */}
        <div className="mt-14 flex justify-center sm:mt-16">
          <button
            type="button"
            onClick={onExploreGallery}
            className="font-display inline-flex min-h-[54px] items-center gap-2.5 rounded-lg border border-[#D4AF37]/65 bg-[#101010] px-6 py-3 text-lg tracking-wider text-[#F6E08A] transition active:scale-95 hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 sm:text-xl"
          >
            <Images className="h-5 w-5 shrink-0" />
            <span>EXPLORE ALL 75 PHOTOGRAPHS IN HALL OF FAME</span>
          </button>
        </div>
      </div>
    </section>
  );
}
