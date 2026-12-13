import React from 'react';
import { motion } from 'framer-motion';
import { Film, Images, RotateCcw } from 'lucide-react';
import { SITE_CONTENT } from '../data/content';
import { MEDIA_ASSETS } from '../data/assets';

export default function FinalScreen({
  onReliveEntrance,
  onRevisitDocumentary,
  onExploreHallOfFame,
}) {
  const {
    lines,
    greeting,
    subHeadline,
    footnote,
    reliveLabel,
    docLabel,
    galleryLabel,
  } = SITE_CONTENT.finalScreen;

  return (
    <section
      id="final-arena"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden border-t border-[#D4AF37]/25 bg-[#050505] px-5 py-16 text-center sm:px-6"
      style={{ paddingTop: 'calc(var(--sat) + 64px)', paddingBottom: 'calc(var(--sab) + 48px)' }}
    >
      {/* Dramatic arena spotlights */}
      <div className="pointer-events-none absolute inset-0">
        <div className="arena-spotlight absolute inset-0" />
        <div className="arena-beam-left absolute inset-0" />
        <div className="arena-beam-right absolute inset-0" />
        <div className="arena-smoke absolute -inset-16" />
        <div className="film-grain absolute inset-0" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center">
        {/* Strongest portrait framed in championship gold */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75 }}
          className="relative mb-6"
        >
          <div className="absolute -inset-3 rounded-2xl bg-gradient-to-b from-[#D4AF37]/40 via-[#D71920]/25 to-transparent blur-xl" />
          <div className="relative h-60 w-48 overflow-hidden rounded-2xl border-2 border-[#D4AF37] bg-[#101010] shadow-[0_0_55px_rgba(212,175,55,0.35)] sm:h-72 sm:w-56">
            <img
              src={MEDIA_ASSETS.finalPortrait}
              alt="Murtaza — 53rd Birthday Portrait"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover object-top"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent px-4 py-3">
              <span className="font-condensed text-xs tracking-[0.26em] text-[#F6E08A] uppercase">
                CHAMPION · 53 YEARS
              </span>
            </div>
          </div>
        </motion.div>

        {/* Legacy lines */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="space-y-1"
        >
          {lines.map((line, i) => (
            <p
              key={line}
              className={`font-display text-3xl sm:text-5xl ${
                i === lines.length - 1 ? 'text-gold-metallic' : 'text-white'
              }`}
            >
              {line}
            </p>
          ))}
        </motion.div>

        {/* Final Birthday Headline */}
        <motion.h2
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-gold-metallic mt-5 text-4xl leading-none sm:text-6xl"
        >
          {greeting}
        </motion.h2>

        <p className="font-display mt-2.5 text-xl tracking-[0.08em] text-[#D71920] sm:text-3xl">
          {subHeadline}
        </p>

        <p className="mt-3 text-xs font-semibold tracking-[0.3em] text-[#A0A0A0] uppercase">
          {footnote}
        </p>

        {/* Three Working Navigation Buttons */}
        <div className="mt-8 flex w-full max-w-3xl flex-col gap-3 sm:flex-row sm:flex-wrap sm:justify-center">
          <button
            type="button"
            onClick={onReliveEntrance}
            className="btn-arena-primary font-display inline-flex min-h-[54px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg border-2 border-[#D4AF37] bg-gradient-to-b from-[#ef2b33] to-[#b51218] px-6 py-3 text-lg tracking-wider text-white transition active:scale-95 sm:w-auto"
          >
            <RotateCcw className="h-4 w-4 shrink-0" />
            <span>{reliveLabel}</span>
          </button>

          <button
            type="button"
            onClick={onRevisitDocumentary}
            className="font-display inline-flex min-h-[54px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-[#D4AF37]/60 bg-[#101010] px-6 py-3 text-lg tracking-wider text-[#F6E08A] transition hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 active:scale-95 sm:w-auto"
          >
            <Film className="h-4 w-4 shrink-0" />
            <span>{docLabel}</span>
          </button>

          <button
            type="button"
            onClick={onExploreHallOfFame}
            className="font-display inline-flex min-h-[54px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-white/25 bg-[#101010] px-6 py-3 text-lg tracking-wider text-white transition hover:border-[#D4AF37] hover:text-[#F6E08A] active:scale-95 sm:w-auto"
          >
            <Images className="h-4 w-4 shrink-0" />
            <span>{galleryLabel}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
