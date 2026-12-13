import React, { useState } from 'react';
import { Expand, Sparkles } from 'lucide-react';

function ProgressivePhotoCard({ photo, isFeatured = false, onSelect }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onSelect(photo.id)}
      aria-label={`Open ${photo.category} photograph`}
      className={`group relative block w-full overflow-hidden rounded-xl bg-[#101010] text-left transition duration-300 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
        isFeatured
          ? 'border border-[#D4AF37]/50 shadow-[0_14px_45px_rgba(0,0,0,0.7)]'
          : 'mb-3 break-inside-avoid border border-white/10 hover:border-[#D4AF37]/60 sm:mb-4'
      }`}
    >
      {/* Preserves EXACT original aspect ratio — zero forced square/face cropping */}
      <div
        className="relative w-full overflow-hidden bg-[#141414]"
        style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
      >
        {!loaded && (
          <div className="absolute inset-0 bg-gradient-to-br from-[#191919] via-[#121212] to-[#0b0b0b]" />
        )}

        <img
          src={isFeatured ? photo.src : photo.thumb}
          srcSet={`${photo.thumb} 480w, ${photo.src} ${photo.width}w`}
          sizes={
            isFeatured
              ? '(max-width: 640px) 94vw, (max-width: 1024px) 46vw, 360px'
              : '(max-width: 640px) 46vw, (max-width: 1024px) 31vw, 260px'
          }
          alt={`Murtaza — ${photo.category} memory`}
          width={photo.width}
          height={photo.height}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          className={`h-full w-full object-contain transition duration-500 ${
            loaded ? 'scale-100 opacity-100' : 'scale-[1.02] opacity-0'
          } group-hover:scale-[1.025]`}
        />

        {/* Subtle bottom shadow + discreet interactive tap/expand indicator */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-45 transition-opacity duration-300 group-hover:opacity-75" />

        {isFeatured && (
          <div className="pointer-events-none absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full border border-[#D4AF37]/55 bg-black/80 px-2.5 py-1 text-[10px] font-semibold tracking-[0.18em] text-[#F6E08A] uppercase">
            <Sparkles className="h-3 w-3 text-[#D4AF37]" />
            <span>Featured</span>
          </div>
        )}

        <div className="pointer-events-none absolute right-2 bottom-2 flex h-7 w-7 items-center justify-center rounded-full border border-white/25 bg-black/75 text-white/80 opacity-80 transition group-hover:border-[#D4AF37] group-hover:text-[#F6E08A] sm:opacity-0 sm:group-hover:opacity-100">
          <Expand className="h-3.5 w-3.5" />
        </div>
      </div>
    </button>
  );
}

export default function PhotoGallery({ category, photos, onSelectPhoto }) {
  const featuredPhotos = photos.filter((p) => p.featured);
  const galleryPhotos = photos.filter((p) => !p.featured);

  return (
    <article aria-labelledby={`chapter-${category.id}`} className="scroll-mt-32">
      <header className="mb-6 flex flex-col gap-2 border-b border-[#D4AF37]/20 pb-5 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="font-condensed text-xs tracking-[0.28em] text-[#D71920] uppercase sm:text-sm">
            CHAPTER {category.code}
          </span>
          <h3
            id={`chapter-${category.id}`}
            className="font-display mt-1 text-2xl tracking-wide text-[#D4AF37] sm:text-4xl"
          >
            {category.title}
          </h3>
          <p className="mt-1.5 max-w-xl text-sm text-[#A0A0A0]">{category.description}</p>
        </div>

        <span className="font-condensed self-start rounded-full border border-white/15 bg-[#101010] px-3 py-1 text-xs tracking-[0.18em] text-white/75 sm:self-auto">
          {photos.length} PHOTOS
        </span>
      </header>

      {featuredPhotos.length > 0 && (
        <div
          className={`mb-5 grid items-start gap-3 sm:mb-7 sm:gap-4 ${
            featuredPhotos.length === 1
              ? 'grid-cols-1 max-w-2xl'
              : featuredPhotos.length === 2
              ? 'grid-cols-1 sm:grid-cols-2'
              : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {featuredPhotos.map((photo) => (
            <ProgressivePhotoCard
              key={photo.id}
              photo={photo}
              isFeatured
              onSelect={onSelectPhoto}
            />
          ))}
        </div>
      )}

      {galleryPhotos.length > 0 && (
        <div className="columns-2 gap-3 sm:columns-3 sm:gap-4 lg:columns-4">
          {galleryPhotos.map((photo) => (
            <ProgressivePhotoCard
              key={photo.id}
              photo={photo}
              isFeatured={false}
              onSelect={onSelectPhoto}
            />
          ))}
        </div>
      )}
    </article>
  );
}
