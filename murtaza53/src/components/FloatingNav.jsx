import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, RotateCcw, X } from 'lucide-react';

const NAV_SECTIONS = [
  { id: 'main-event', label: 'THE MAIN EVENT', pillLabel: 'MAIN EVENT', sub: 'Replay the Opening & Entrance', action: 'relive' },
  { id: 'superstar-reveal', label: 'SUPERSTAR', pillLabel: 'SUPERSTAR', sub: 'Profile & Main Event Reveal' },
  { id: 'documentary-story', label: 'DOCUMENTARY', pillLabel: 'STORY', sub: '5 Chapters · The Story of a Legend' },
  { id: 'built-different', label: 'BUILT DIFFERENT', pillLabel: 'STRENGTH', sub: 'Strength & Family Flex Clip' },
  { id: 'family-champion', label: 'FAMILY', pillLabel: 'FAMILY', sub: 'The Greatest Champion of Our Lives' },
  { id: 'hall-of-fame', label: 'HALL OF FAME', pillLabel: 'GALLERY', sub: 'Interactive 75-Photo Archive' },
  { id: 'championship-reveal', label: 'CHAMPIONSHIP', pillLabel: 'TITLE BELT', sub: 'The Greatest Title of All' },
  { id: 'birthday-letter', label: 'BIRTHDAY LETTER', pillLabel: 'LETTER', sub: 'A Message for the Champion' },
  { id: 'final-arena', label: 'GRAND FINALE', pillLabel: 'FINALE', sub: '53 Years · One Legend', hiddenInMenu: true },
];

export default function FloatingNav({ onReliveEntrance, onNavigateSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('superstar-reveal');
  const [scrollProgress, setScrollProgress] = useState(0);

  // Track active section with IntersectionObserver (zero scroll-jank)
  useEffect(() => {
    const ids = NAV_SECTIONS.filter((s) => !s.action).map((s) => s.id);
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!elements.length || typeof IntersectionObserver === 'undefined') return;

    const io = new IntersectionObserver(
      (entries) => {
        // Pick the visible section with the largest intersection ratio
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.05, 0.25, 0.5] }
    );

    elements.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Single passive rAF-throttled scroll listener for the 2px top progress bar
  useEffect(() => {
    let rafId = null;
    const updateProgress = () => {
      rafId = null;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
    };
    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    updateProgress();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Lock body scroll & Escape key when overlay is open
  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const activeMeta = NAV_SECTIONS.find((s) => s.id === activeId) || NAV_SECTIONS[1];

  const handleSelect = (item) => {
    setMenuOpen(false);
    if (item.action === 'relive') {
      onReliveEntrance();
    } else {
      setActiveId(item.id);
      onNavigateSection(item.id);
    }
  };

  return (
    <>
      {/* 2px GPU-composited reading progress indicator */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-40 h-[2.5px] bg-white/5"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-[#D71920] via-[#D4AF37] to-[#F6E08A]"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Discreet Floating MURTAZA 53 Emblem */}
      <button
        type="button"
        onClick={() => setMenuOpen(true)}
        aria-label="Open MURTAZA 53 navigation menu"
        aria-expanded={menuOpen}
        className="fixed z-40 inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-[#D4AF37]/55 bg-[#080808]/90 px-3.5 py-2 text-left shadow-[0_8px_30px_rgba(0,0,0,0.75)] transition active:scale-95 hover:border-[#D4AF37]"
        style={{
          top: 'calc(var(--sat) + 12px)',
          right: 'calc(var(--sar) + 12px)',
        }}
      >
        <span className="font-display text-sm tracking-wider text-white">
          M<span className="text-[#D4AF37]">53</span>
        </span>
        <span className="h-3.5 w-px bg-white/20" />
        <span className="max-w-[125px] truncate text-[10px] font-semibold tracking-[0.18em] text-[#F6E08A] uppercase">
          {activeMeta.pillLabel}
        </span>
        <Menu className="h-4 w-4 text-white/85" />
      </button>

      {/* Fullscreen Navigation Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Section Navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#050505]/96 px-5 py-6 backdrop-blur-md"
            style={{
              paddingTop: 'calc(var(--sat) + 16px)',
              paddingBottom: 'calc(var(--sab) + 20px)',
            }}
          >
            {/* Header */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="mx-auto flex w-full max-w-xl items-center justify-between border-b border-[#D4AF37]/20 pb-4"
            >
              <div>
                <p className="font-display text-2xl tracking-wider text-white">
                  MURTAZA <span className="text-[#D4AF37]">53</span>
                </p>
                <p className="text-[10px] font-semibold tracking-[0.26em] text-[#A0A0A0] uppercase">
                  CHAPTER &amp; SECTION GUIDE
                </p>
              </div>

              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#121212] text-white transition hover:border-[#D4AF37] active:scale-95"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Section List with large mobile touch targets */}
            <nav
              onClick={(e) => e.stopPropagation()}
              aria-label="All sections"
              className="no-scrollbar mx-auto my-4 flex w-full max-w-xl flex-1 flex-col gap-2 overflow-y-auto py-1"
            >
              {NAV_SECTIONS.filter((item) => !item.hiddenInMenu).map((item, idx) => {
                const isActive = item.id === activeId;
                const isReplay = item.action === 'relive';
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item)}
                    className={`flex min-h-[54px] w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition active:scale-[0.98] ${
                      isActive
                        ? 'border-[#D4AF37] bg-gradient-to-r from-[#D71920]/25 via-[#18130d] to-[#101010] shadow-[0_0_24px_rgba(212,175,55,0.16)]'
                        : 'border-white/10 bg-[#0d0d0d] hover:border-[#D4AF37]/45 hover:bg-[#141414]'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`font-condensed w-6 text-sm tracking-widest ${
                          isActive ? 'text-[#D4AF37]' : isReplay ? 'text-[#D71920]' : 'text-white/40'
                        }`}
                      >
                        {isReplay ? (
                          <RotateCcw className="h-4 w-4" />
                        ) : (
                          String(idx).padStart(2, '0')
                        )}
                      </span>
                      <div>
                        <div
                          className={`font-display text-lg tracking-wide sm:text-xl ${
                            isActive ? 'text-[#F6E08A]' : 'text-white'
                          }`}
                        >
                          {item.label}
                        </div>
                        <div className="text-[11px] text-[#A0A0A0]">{item.sub}</div>
                      </div>
                    </div>

                    {isActive && (
                      <span className="rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/15 px-2.5 py-0.5 text-[10px] font-semibold tracking-widest text-[#F6E08A] uppercase">
                        Active
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="mx-auto w-full max-w-xl text-center text-[11px] tracking-[0.22em] text-white/40 uppercase">
              Tap any section to jump directly
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
