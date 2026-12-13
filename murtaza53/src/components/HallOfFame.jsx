import React, { useMemo, useState } from 'react';
import { Images } from 'lucide-react';
import { SITE_CONTENT } from '../data/content';
import { PHOTOS } from '../data/photos';
import PhotoGallery from './PhotoGallery';
import PhotoLightbox from './PhotoLightbox';

export default function HallOfFame() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const countsByCategory = useMemo(() => {
    const map = {};
    for (const p of PHOTOS) {
      map[p.category] = (map[p.category] || 0) + 1;
    }
    return map;
  }, []);

  const visibleCategories = useMemo(() => {
    if (activeCategory === 'all') return SITE_CONTENT.hallOfFame.categories;
    return SITE_CONTENT.hallOfFame.categories.filter((c) => c.id === activeCategory);
  }, [activeCategory]);

  const handleOpenPhoto = (photoId) => {
    const globalIdx = PHOTOS.findIndex((p) => p.id === photoId);
    if (globalIdx !== -1) {
      setLightboxIndex(globalIdx);
    }
  };

  return (
    <section
      id="hall-of-fame"
      className="relative scroll-mt-14 border-t border-[#D4AF37]/20 bg-[#060606] px-4 py-20 sm:px-6 sm:py-28"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(212,175,55,0.12),transparent_75%)]" />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Section header */}
        <div className="text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#101010] px-4 py-1.5 text-[11px] font-semibold tracking-[0.26em] text-[#D4AF37] uppercase">
            <Images className="h-3.5 w-3.5" />
            <span>{SITE_CONTENT.hallOfFame.eyebrow}</span>
          </div>

          <h2 className="font-display text-4xl text-white sm:text-6xl md:text-7xl">
            THE <span className="text-gold-metallic">HALL OF FAME</span>
          </h2>

          <p className="mt-3 text-xs font-semibold tracking-[0.26em] text-[#A0A0A0] uppercase sm:text-sm">
            {SITE_CONTENT.hallOfFame.subtitle}
          </p>
        </div>

        {/* Sticky mobile-friendly horizontal category selector (clears top-right M53 pill cleanly) */}
        <div className="sticky top-16 z-30 -mx-4 mt-8 border-y border-white/10 bg-[#050505]/95 px-4 py-2.5 sm:mx-0 sm:mt-10 sm:rounded-full sm:border sm:px-3">
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto">
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold tracking-wider uppercase transition min-h-[40px] ${
                activeCategory === 'all'
                  ? 'border border-[#D4AF37] bg-[#D71920] text-white shadow-[0_0_20px_rgba(215,25,32,0.45)]'
                  : 'border border-white/10 bg-[#101010] text-white/75 hover:border-[#D4AF37]/50 hover:text-white'
              }`}
            >
              All ({PHOTOS.length})
            </button>

            {SITE_CONTENT.hallOfFame.categories.map((cat) => {
              const count = countsByCategory[cat.id] || 0;
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold tracking-wider uppercase transition min-h-[40px] ${
                    active
                      ? 'border border-[#D4AF37] bg-[#D71920] text-white shadow-[0_0_20px_rgba(215,25,32,0.45)]'
                      : 'border border-white/10 bg-[#101010] text-white/75 hover:border-[#D4AF37]/50 hover:text-white'
                  }`}
                >
                  {cat.code} · {cat.shortTitle} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial chapters */}
        <div className="mt-12 space-y-20 sm:mt-16 sm:space-y-28">
          {visibleCategories.map((category) => {
            const categoryPhotos = PHOTOS.filter((p) => p.category === category.id);
            return (
              <PhotoGallery
                key={category.id}
                category={category}
                photos={categoryPhotos}
                onSelectPhoto={handleOpenPhoto}
              />
            );
          })}
        </div>
      </div>

      {/* Fullscreen interactive lightbox across the entire 75-photo collection */}
      {lightboxIndex !== null && (
        <PhotoLightbox
          photos={PHOTOS}
          currentIndex={lightboxIndex}
          onChangeIndex={setLightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </section>
  );
}
