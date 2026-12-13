import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flame, Pause, Play } from 'lucide-react';
import { SITE_CONTENT } from '../data/content';
import { MEDIA_ASSETS } from '../data/assets';
import { PHOTOS } from '../data/photos';

gsap.registerPlugin(ScrollTrigger);

const STRENGTH_PHOTO_IDS = [
  'p018_wa0077', // Double biceps flex
  'p019_wa0052', // Strong build + gift watch
  'p020_wa0044', // Holding both boys in tree
  'p021_wa0071', // Supporting son in tree
  'p022_wa0056', // Confident arms-crossed stance
];

export default function StrengthSection() {
  const sectionRef = useRef(null);
  const clipRef = useRef(null);
  const [clipPlaying, setClipPlaying] = useState(false);

  const gymPhotos = STRENGTH_PHOTO_IDS.map((id) =>
    PHOTOS.find((p) => p.id === id)
  ).filter(Boolean);

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.pillar-word', {
        y: 34,
        opacity: 0,
        duration: 0.6,
        stagger: 0.09,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.pillars-grid',
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleToggleFlexClip = () => {
    const vid = clipRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.muted = false;
      vid.volume = 1;
      vid.play().then(() => setClipPlaying(true)).catch(() => {});
    } else {
      vid.pause();
      setClipPlaying(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="built-different"
      className="relative overflow-hidden border-t border-[#D4AF37]/20 bg-[#080808] px-4 py-24 sm:px-6 sm:py-32"
    >
      {/* Dramatic crimson/gold arena spotlight + subtle grain */}
      <div className="pointer-events-none absolute inset-0">
        <div className="arena-spotlight-gold absolute inset-0" />
        <div className="arena-smoke absolute -inset-16" />
        <div className="film-grain absolute inset-0" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D71920]/45 bg-[#D71920]/10 px-4 py-1.5 text-[11px] font-semibold tracking-[0.26em] text-[#F6E08A] uppercase">
            <Flame className="h-3.5 w-3.5 text-[#D71920]" />
            <span>{SITE_CONTENT.builtDifferent.eyebrow}</span>
          </div>

          <h2 className="font-display text-4xl leading-[0.96] text-white sm:text-6xl md:text-7xl">
            BUILT <span className="text-gold-metallic">DIFFERENT.</span>
          </h2>

          <p className="font-condensed mt-3 text-xl tracking-[0.24em] text-[#D71920] sm:text-2xl">
            {SITE_CONTENT.builtDifferent.subheading}
          </p>
        </div>

        {/* Animated 5-Pillar Kinetic Typography */}
        <div className="pillars-grid mx-auto mt-10 flex max-w-5xl flex-wrap items-center justify-center gap-3 sm:mt-14 sm:gap-4">
          {SITE_CONTENT.builtDifferent.pillars.map((word, idx) => (
            <div
              key={word}
              className="pillar-word rounded-xl border border-[#D4AF37]/25 bg-[#101010]/90 px-5 py-4 backdrop-blur-sm sm:px-7 sm:py-5"
            >
              <span
                className={`font-display block text-3xl tracking-wide sm:text-5xl ${
                  idx % 2 === 1 ? 'text-gold-metallic' : 'text-white'
                }`}
              >
                {word}
              </span>
            </div>
          ))}
        </div>

        {/* Dedicated 11-Second Family Flex Video Feature (original quality & original audio) */}
        <div className="mx-auto mt-14 max-w-4xl">
          <div className="overflow-hidden rounded-2xl border-2 border-[#D4AF37]/50 bg-black shadow-[0_24px_70px_rgba(215,25,32,0.2)]">
            <div className="flex items-center justify-between border-b border-white/10 bg-[#111] px-4 py-3 sm:px-6">
              <div>
                <span className="font-condensed text-xs tracking-[0.26em] text-[#D71920] uppercase">
                  FEATURED MOMENT · 11 SECONDS
                </span>
                <h3 className="font-display text-lg tracking-wide text-[#F6E08A] sm:text-2xl">
                  {MEDIA_ASSETS.familyFlexVideo.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={handleToggleFlexClip}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#D4AF37]/60 bg-[#D71920] px-4 py-1.5 text-xs font-semibold tracking-wider text-white uppercase transition hover:bg-[#ef2b33]"
              >
                {clipPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 fill-white" />}
                <span>{clipPlaying ? 'Pause' : 'Play Clip'}</span>
              </button>
            </div>

            <div
              onClick={handleToggleFlexClip}
              className="relative cursor-pointer bg-black"
            >
              <video
                ref={clipRef}
                src={MEDIA_ASSETS.familyFlexVideo.src}
                playsInline
                preload="metadata"
                onPlay={() => setClipPlaying(true)}
                onPause={() => setClipPlaying(false)}
                onEnded={() => setClipPlaying(false)}
                className="aspect-video w-full object-contain bg-black"
              />

              {!clipPlaying && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/45 transition hover:bg-black/30">
                  <div className="btn-arena-primary flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#D4AF37] bg-[#D71920] text-white shadow-lg sm:h-20 sm:w-20">
                    <Play className="ml-1 h-7 w-7 fill-white sm:h-9 sm:w-9" />
                  </div>
                  <span className="font-condensed rounded-full border border-[#D4AF37]/40 bg-black/75 px-4 py-1 text-xs tracking-[0.22em] text-[#F6E08A] uppercase">
                    Tap to Watch with Original Sound
                  </span>
                </div>
              )}
            </div>
          </div>

          <blockquote className="mx-auto mt-8 max-w-2xl rounded-2xl border border-[#D4AF37]/30 bg-gradient-to-b from-[#141414] to-[#0a0a0a] p-6 text-center">
            <p className="text-base leading-relaxed font-medium text-white/90 sm:text-xl">
              "{SITE_CONTENT.builtDifferent.message}"
            </p>
          </blockquote>
        </div>

        {/* Strength & Fitness Photography Showcase (natural aspect ratios, zero cropped faces) */}
        <div className="mt-14 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {gymPhotos.map((photo) => (
            <div
              key={photo.id}
              className="mb-4 break-inside-avoid overflow-hidden rounded-2xl border border-[#D4AF37]/35 bg-[#101010] p-1.5 shadow-[0_18px_45px_rgba(0,0,0,0.65)]"
            >
              <div
                className="overflow-hidden rounded-xl bg-black"
                style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
              >
                <img
                  src={photo.src}
                  alt="Murtaza — Built Different strength"
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-contain transition duration-700 hover:scale-[1.03]"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
