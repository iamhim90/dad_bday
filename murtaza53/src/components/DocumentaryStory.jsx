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

export default function DocumentaryStory({ onExploreGallery }) {
  // Flatten all 75 photographs in strict 5-chapter documentary order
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

  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const touchStartRef = useRef({ x: 0, y: 0, moved: false });
  const elapsedRef = useRef(0);

  const currentItem = storyItems[currentIndex] || storyItems[0];
  const totalCount = storyItems.length;

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  // Track when the documentary theater enters/leaves viewport so auto-pacing runs only while watching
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

  // Preload next 2 full-resolution photographs so transitions never flicker or show blank frames
  useEffect(() => {
    if (!totalCount) return;
    const next1 = storyItems[(currentIndex + 1) % totalCount];
    const next2 = storyItems[(currentIndex + 2) % totalCount];
    [next1, next2].forEach((item) => {
      if (item) {
        const im = new Image();
        im.src = item.src;
      }
    });
  }, [currentIndex, storyItems, totalCount]);

  // Smooth timer progression when playing and in view
  useEffect(() => {
    if (!isPlaying || !inView || prefersReduced || totalCount === 0) return;

    const tickMs = 80;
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

  // GSAP scroll-driven reveals on the 5 documentary chapter editorial sequences below the player
  useEffect(() => {
    if (prefersReduced) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.doc-chapter-band').forEach((band) => {
        gsap.from(band, {
          y: 28,
          opacity: 0,
          duration: 0.75,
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
      if (idx !== -1) {
        goToIndex(idx);
      }
    },
    [storyItems, goToIndex]
  );

  const togglePause = useCallback(() => {
    setIsPlaying((prev) => !prev);
  }, []);

  // Desktop keyboard navigation when documentary theater is in view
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

  // Mobile swipe handlers
  const handleTouchStart = (e) => {
    if (e.touches.length !== 1) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
      moved: false,
    };
  };

  const handleTouchMove = (e) => {
    if (e.touches.length !== 1) return;
    const dx = Math.abs(e.touches[0].clientX - touchStartRef.current.x);
    if (dx > 12) touchStartRef.current.moved = true;
  };

  const handleTouchEnd = (e) => {
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  // Curate 4 diverse photographs per chapter for the Scroll Documentary Editorial Sequences below
  // (using every photo cleanly without duplicating inside a chapter, and allowing click to inspect in Theater!)
  const chapterEditorialGroups = useMemo(() => {
    return SITE_CONTENT.documentary.chapters.map((ch) => {
      const all = storyItems.filter((it) => it.chapterId === ch.id);
      const featured = all.filter((p) => p.featured);
      const rest = all.filter((p) => !p.featured);
      const picks = [...featured, ...rest].slice(0, 6);
      return { ...ch, total: all.length, picks };
    });
  }, [storyItems]);

  return (
    <section
      ref={sectionRef}
      id="documentary-story"
      className="relative scroll-mt-14 overflow-hidden border-t border-[#D4AF37]/25 bg-[#050505] px-4 py-20 sm:px-6 sm:py-28"
    >
      {/* Subtle film grain + documentary warm radial depth */}
      <div className="pointer-events-none absolute inset-0">
        <div className="bg-[radial-gradient(ellipse_75%_40%_at_50%_0%,rgba(212,175,55,0.12),transparent_72%)] absolute inset-0" />
        <div className="film-grain absolute inset-0" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Documentary Title Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#101010] px-4 py-1.5 text-[11px] font-semibold tracking-[0.26em] text-[#F6E08A] uppercase">
            <Film className="h-3.5 w-3.5 text-[#D4AF37]" />
            <span>{SITE_CONTENT.documentary.eyebrow}</span>
          </div>

          <h2 className="font-display text-4xl leading-[0.96] text-white sm:text-6xl md:text-7xl">
            THE STORY OF A{' '}
            <span className="text-gold-metallic">LEGEND.</span>
          </h2>

          <p className="mt-3 text-xs font-semibold tracking-[0.28em] text-[#A0A0A0] uppercase sm:text-sm">
            {SITE_CONTENT.documentary.subtitle}
          </p>
        </div>

        {/* Chapter Navigation Bar */}
        <div className="no-scrollbar mt-10 flex items-center gap-2 overflow-x-auto pb-2 sm:justify-center">
          {SITE_CONTENT.documentary.chapters.map((ch) => {
            const active = currentItem?.chapterId === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => jumpToChapter(ch.id)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold tracking-wider uppercase transition min-h-[40px] ${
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
            CINEMATIC INTERACTIVE DOCUMENTARY THEATER (ALL 75 PHOTOS)
           ============================================================ */}
        <div
          ref={stageRef}
          tabIndex={0}
          aria-label="Interactive documentary photo player"
          className="mt-5 overflow-hidden rounded-2xl border border-[#D4AF37]/40 bg-[#0b0b0b] shadow-[0_28px_80px_rgba(0,0,0,0.85)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
        >
          {/* Dedicated Chapter Typography Banner ABOVE the photograph (never overlaps faces) */}
          <div className="flex flex-col gap-2 border-b border-white/10 bg-[#101010]/95 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div>
              <span className="font-condensed text-xs tracking-[0.26em] text-[#D71920] uppercase">
                {currentItem?.chapterTitle}
              </span>
              <h3 className="font-display mt-0.5 text-lg tracking-wide text-[#F6E08A] sm:text-2xl">
                {currentItem?.chapterHeadline}
              </h3>
            </div>

            <div className="flex items-center gap-3 self-start sm:self-auto">
              <span className="rounded-full border border-white/15 bg-black/50 px-3 py-1 text-xs font-semibold tracking-wider text-white/80">
                {currentIndex + 1} / {totalCount}
              </span>
              <button
                type="button"
                onClick={togglePause}
                aria-label={isPlaying ? 'Pause documentary' : 'Resume documentary'}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#D4AF37]/50 bg-[#181818] px-3.5 py-1.5 text-xs font-semibold tracking-wider text-[#F6E08A] uppercase transition hover:bg-[#D4AF37]/15"
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                <span>{isPlaying ? 'Pause' : 'Play'}</span>
              </button>
            </div>
          </div>

          {/* Large Theater Photograph Canvas (tap to pause/resume, swipe left/right on mobile) */}
          <div
            onClick={() => {
              if (!touchStartRef.current.moved) togglePause();
            }}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            className="relative flex h-[60svh] min-h-[340px] w-full cursor-pointer items-center justify-center overflow-hidden bg-[#050505] p-2 sm:h-[68svh] sm:p-5 select-none"
          >
            {/* Subtle ambient blurred cinema reflection behind portrait/landscape frames */}
            {currentItem && (
              <img
                src={currentItem.thumb}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-20 blur-3xl transition-opacity duration-700"
              />
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/70" />

            <AnimatePresence mode="wait">
              {currentItem && (
                <motion.div
                  key={currentItem.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.55, ease: 'easeInOut' }}
                  className="relative z-10 flex h-full w-full items-center justify-center overflow-hidden"
                >
                  <img
                    src={currentItem.src}
                    alt={`Murtaza — ${currentItem.chapterTitle}`}
                    width={currentItem.width}
                    height={currentItem.height}
                    className={`max-h-full max-w-full rounded-lg border border-white/10 object-contain shadow-[0_22px_70px_rgba(0,0,0,0.95)] ${
                      prefersReduced ? '' : 'ken-burns-active'
                    } ${!isPlaying ? 'ken-burns-paused' : ''}`}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Discreet pause indicator pill (placed safely at top-right corner, never over faces) */}
            {!isPlaying && (
              <div className="pointer-events-none absolute top-3 right-3 rounded-full border border-[#D4AF37]/50 bg-black/80 px-3 py-1 text-[10px] font-semibold tracking-[0.22em] text-[#F6E08A] uppercase backdrop-blur-sm">
                Paused · Tap to Resume
              </div>
            )}

            {/* Desktop Prev / Next overlay arrows positioned at outer edges */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              aria-label="Previous documentary photograph"
              className="absolute left-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/65 text-white backdrop-blur-sm transition hover:border-[#D4AF37] hover:bg-black sm:flex"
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
              className="absolute right-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/65 text-white backdrop-blur-sm transition hover:border-[#D4AF37] hover:bg-black sm:flex"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

          {/* Discreet Progress Hairline & Mobile Swipe/Navigation Footer */}
          <div className="border-t border-white/10 bg-[#0d0d0d] px-4 py-3 sm:px-6">
            {/* Progress Track */}
            <div className="mb-3 h-1 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full bg-gradient-to-r from-[#D71920] via-[#D4AF37] to-[#F6E08A] transition-[width] duration-100"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={goPrev}
                className="inline-flex min-h-[40px] items-center gap-1 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-wider text-white/85 uppercase transition hover:border-[#D4AF37]"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Prev</span>
              </button>

              <span className="text-center text-[11px] tracking-[0.16em] text-white/55 uppercase">
                Swipe or tap frame · {currentItem?.chapterIndex + 1} of {currentItem?.chapterTotal} in chapter
              </span>

              <button
                type="button"
                onClick={goNext}
                className="inline-flex min-h-[40px] items-center gap-1 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-wider text-white/85 uppercase transition hover:border-[#D4AF37]"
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
        <div className="mt-20 space-y-20 sm:mt-24 sm:space-y-24">
          {chapterEditorialGroups.map((chapter) => (
            <div
              key={chapter.id}
              id={`doc-chapter-${chapter.id}`}
              className="doc-chapter-band scroll-mt-24 border-t border-white/10 pt-10"
            >
              <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <span className="font-condensed text-xs tracking-[0.28em] text-[#D71920] uppercase sm:text-sm">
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
                  className="inline-flex min-h-[40px] shrink-0 items-center gap-2 self-start rounded-full border border-[#D4AF37]/45 bg-[#101010] px-4 py-2 text-xs font-semibold tracking-wider text-[#F6E08A] uppercase transition hover:border-[#D4AF37] hover:bg-[#D4AF37]/15 sm:self-auto"
                >
                  <Play className="h-3.5 w-3.5" />
                  <span>Play Chapter ({chapter.total})</span>
                </button>
              </div>

              {/* Asymmetric Editorial Spread (preserves natural portrait/landscape ratios, zero cropped faces) */}
              <div className="columns-1 gap-4 space-y-4 sm:columns-2 lg:columns-3">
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
                    className="group relative block w-full break-inside-avoid overflow-hidden rounded-xl border border-white/10 bg-[#101010] p-1.5 text-left transition duration-300 hover:border-[#D4AF37]/60"
                  >
                    <div
                      className="overflow-hidden rounded-lg bg-black"
                      style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
                    >
                      <img
                        src={photo.thumb}
                        alt={`Murtaza — ${chapter.title}`}
                        width={photo.width}
                        height={photo.height}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-contain transition duration-700 group-hover:scale-[1.03]"
                      />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bridge CTA to the Independent Exploratory Hall of Fame */}
        <div className="mt-16 flex justify-center">
          <button
            type="button"
            onClick={onExploreGallery}
            className="font-display inline-flex min-h-[54px] items-center gap-2.5 rounded-lg border border-[#D4AF37]/65 bg-[#101010] px-7 py-3 text-xl tracking-wider text-[#F6E08A] transition hover:border-[#D4AF37] hover:bg-[#D4AF37]/10"
          >
            <Images className="h-5 w-5" />
            <span>EXPLORE ALL 75 PHOTOGRAPHS IN THE HALL OF FAME</span>
          </button>
        </div>
      </div>
    </section>
  );
}
