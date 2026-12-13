import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ShieldCheck, Trophy } from 'lucide-react';
import { SITE_CONTENT } from '../data/content';
import { MEDIA_ASSETS } from '../data/assets';

export default function SuperstarReveal({ onExploreDocumentary }) {
  return (
    <section
      id="superstar-reveal"
      className="relative flex min-h-[100svh] scroll-mt-4 flex-col items-center justify-center overflow-hidden bg-[#050505] px-4 py-14 text-center sm:px-6"
      style={{ paddingTop: 'calc(var(--sat) + 56px)' }}
    >
      {/* Subtle atmospheric portrait backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src={MEDIA_ASSETS.heroBackdrop}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover object-top opacity-15 grayscale-[30%] sm:opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505] via-[#050505]/72 to-[#050505]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-transparent to-[#050505]" />
        <div className="film-grain absolute inset-0" />
      </div>

      {/* Animated stadium spotlights and atmospheric smoke */}
      <div className="pointer-events-none absolute inset-0">
        <div className="arena-spotlight absolute inset-0" />
        <div className="arena-beam-left absolute inset-0" />
        <div className="arena-beam-right absolute inset-0" />
        <div className="arena-smoke absolute -inset-16" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center">
        {/* Wrestling Event Graphic Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-2 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-[#101010]/90 px-4 py-1.5 text-[11px] font-semibold tracking-[0.28em] text-[#F6E08A] uppercase shadow-[0_0_24px_rgba(212,175,55,0.2)]"
        >
          <Trophy className="h-3.5 w-3.5 text-[#D4AF37]" />
          <span>{SITE_CONTENT.superstar.preTitle}</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="font-condensed text-lg tracking-[0.3em] text-[#D71920] sm:text-2xl"
        >
          {SITE_CONTENT.superstar.hypeLine}
        </motion.p>

        {/* Massive Superstar Name */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.16, ease: 'easeOut' }}
          className="font-display text-gold-metallic mt-1 text-[66px] leading-[0.88] tracking-tight drop-shadow-[0_12px_40px_rgba(212,175,55,0.3)] sm:text-[112px] md:text-[136px]"
        >
          {SITE_CONTENT.superstar.name}
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.24 }}
          className="font-display mt-2 text-2xl tracking-[0.06em] text-white sm:text-4xl"
        >
          {SITE_CONTENT.superstar.tagline}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.45, delay: 0.3 }}
          className="mt-1.5 text-xs font-semibold tracking-[0.26em] text-[#D71920] uppercase sm:text-sm"
        >
          {SITE_CONTENT.superstar.subTagline}
        </motion.p>

        {/* Portrait Composition + Official Superstar Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.36 }}
          className="mt-7 grid w-full max-w-3xl items-center gap-6 md:grid-cols-12"
        >
          {/* Dramatic Gold-Lit Portrait Frame */}
          <div className="relative mx-auto w-48 sm:w-56 md:col-span-5 md:w-full">
            <div className="absolute -inset-2 rounded-2xl bg-gradient-to-tr from-[#D71920]/40 via-[#D4AF37]/40 to-transparent blur-lg" />
            <div className="relative overflow-hidden rounded-xl border-2 border-[#D4AF37]/80 bg-[#101010] shadow-[0_0_50px_rgba(212,175,55,0.28)]">
              <img
                src={MEDIA_ASSETS.heroBackdrop}
                alt="Murtaza — The Undisputed Legend"
                className="h-auto w-full object-cover object-top"
              />
              <div className="border-t border-[#D4AF37]/40 bg-gradient-to-r from-[#D71920] via-[#7c0c11] to-[#101010] px-3 py-1.5 text-center">
                <span className="font-condensed text-xs tracking-[0.25em] text-[#F6E08A] uppercase">
                  MAIN EVENT · EDITION 53
                </span>
              </div>
            </div>
          </div>

          {/* Broadcast Tale of the Tape Card */}
          <div className="overflow-hidden rounded-xl border border-[#D4AF37]/60 bg-gradient-to-b from-[#171717]/95 to-[#0a0a0a]/95 text-left shadow-[0_0_50px_rgba(212,175,55,0.18)] backdrop-blur-md md:col-span-7">
            <div className="flex items-center justify-between border-b border-[#D4AF37]/30 bg-gradient-to-r from-[#D71920] via-[#9e1116] to-[#171717] px-5 py-2.5">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#F6E08A]" />
                <span className="font-condensed text-sm tracking-[0.22em] text-white">
                  OFFICIAL SUPERSTAR PROFILE
                </span>
              </div>
              <span className="font-display text-sm tracking-widest text-[#F6E08A]">#53</span>
            </div>

            <div className="divide-y divide-white/10 px-5 py-1.5">
              {SITE_CONTENT.superstar.stats.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-3 py-2.5 text-xs sm:text-sm"
                >
                  <span className="font-semibold tracking-[0.16em] text-[#A0A0A0]">
                    {row.label}
                  </span>
                  <span className="text-right font-bold tracking-[0.08em] text-[#F6E08A]">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Scroll cue into the Documentary */}
        <motion.button
          type="button"
          onClick={onExploreDocumentary}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55 }}
          className="mt-7 inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#D4AF37]/60 bg-[#101010]/90 px-6 py-3 text-xs font-semibold tracking-[0.22em] text-[#F6E08A] uppercase transition hover:border-[#D4AF37] hover:bg-[#D4AF37]/15"
        >
          <span>Begin the Documentary</span>
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </motion.button>
      </div>
    </section>
  );
}
