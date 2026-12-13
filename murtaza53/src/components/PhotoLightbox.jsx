import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { SITE_CONTENT } from '../data/content';

export default function PhotoLightbox({ photos, currentIndex, onChangeIndex, onClose }) {
  const total = photos.length;
  const photo = photos[currentIndex];
  const [imgLoaded, setImgLoaded] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const touchStartRef = useRef({ x: 0, y: 0, active: false });

  const categoryMeta = SITE_CONTENT.hallOfFame.categories.find(
    (c) => c.id === photo?.category
  );

  const goPrev = useCallback(() => {
    setImgLoaded(false);
    onChangeIndex((currentIndex - 1 + total) % total);
  }, [currentIndex, total, onChangeIndex]);

  const goNext = useCallback(() => {
    setImgLoaded(false);
    onChangeIndex((currentIndex + 1) % total);
  }, [currentIndex, total, onChangeIndex]);

  // Lock page scroll and listen for keyboard arrows / escape
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') goPrev();
      else if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [goPrev, goNext, onClose]);

  // Preload adjacent full-resolution photographs for instant transitions
  useEffect(() => {
    if (!total) return;
    const prevImg = new Image();
    prevImg.src = photos[(currentIndex - 1 + total) % total].src;
    const nextImg = new Image();
    nextImg.src = photos[(currentIndex + 1) % total].src;
  }, [currentIndex, photos, total]);

  const handleTouchStart = (e) => {
    if (e.touches.length !== 1) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
      active: true,
    };
  };

  const handleTouchMove = (e) => {
    if (!touchStartRef.current.active || e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - touchStartRef.current.x;
    const dy = e.touches[0].clientY - touchStartRef.current.y;
    if (Math.abs(dx) > Math.abs(dy)) {
      setDragOffset(dx * 0.35);
    }
  };

  const handleTouchEnd = (e) => {
    if (!touchStartRef.current.active) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current.active = false;
    setDragOffset(0);

    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  if (!photo) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Hall of Fame photograph viewer"
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className="fixed inset-0 z-50 flex flex-col justify-between bg-black/96 backdrop-blur-md select-none"
      style={{
        paddingTop: 'calc(var(--sat) + 10px)',
        paddingBottom: 'calc(var(--sab) + 14px)',
      }}
    >
      {/* Top HUD */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative z-20 flex items-center justify-between px-4 py-2 sm:px-6"
      >
        <div className="flex flex-col">
          <span className="font-condensed text-xs tracking-[0.22em] text-[#D4AF37] uppercase">
            {categoryMeta?.title || 'HALL OF FAME'}
          </span>
          <span className="text-xs font-medium text-white/60">
            {currentIndex + 1} / {total}
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close photograph viewer"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:border-[#D4AF37] hover:bg-white/20"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Main full-resolution photograph area */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex flex-1 items-center justify-center overflow-hidden px-2 sm:px-14"
      >
        {!imgLoaded && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-white/15 border-t-[#D4AF37]" />
          </div>
        )}

        <img
          key={photo.id}
          src={photo.src}
          alt={photo.caption || `Murtaza — ${categoryMeta?.shortTitle || 'Hall of Fame'}`}
          onLoad={() => setImgLoaded(true)}
          style={{
            transform: `translate3d(${dragOffset}px, 0, 0)`,
          }}
          className={`max-h-[76svh] max-w-full rounded-md object-contain shadow-[0_20px_70px_rgba(0,0,0,0.9)] transition-opacity duration-300 ${
            imgLoaded ? 'opacity-100' : 'opacity-40'
          }`}
        />

        {/* Desktop & tablet side arrows */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous photograph"
          className="absolute left-2 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/65 text-white transition hover:border-[#D4AF37] hover:bg-black sm:flex"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next photograph"
          className="absolute right-2 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/65 text-white transition hover:border-[#D4AF37] hover:bg-black sm:flex"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>

      {/* Bottom caption + mobile thumb-friendly Previous / Next controls */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative z-20 flex flex-col items-center gap-3 px-4 pt-2"
      >
        {photo.caption && (
          <p className="max-w-lg text-center text-sm text-white/85">{photo.caption}</p>
        )}

        <div className="flex w-full max-w-xs items-center justify-between gap-4 sm:hidden">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous photograph"
            className="flex min-h-[44px] flex-1 items-center justify-center gap-1 rounded-full border border-white/20 bg-white/10 text-xs font-semibold tracking-wider text-white uppercase active:scale-95"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Prev</span>
          </button>

          <span className="text-[11px] tracking-widest text-white/45 uppercase">Swipe</span>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next photograph"
            className="flex min-h-[44px] flex-1 items-center justify-center gap-1 rounded-full border border-white/20 bg-white/10 text-xs font-semibold tracking-wider text-white uppercase active:scale-95"
          >
            <span>Next</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
