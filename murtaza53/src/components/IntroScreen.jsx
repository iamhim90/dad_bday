import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { SITE_CONTENT } from '../data/content';

export default function IntroScreen({ onEnterArena }) {
  const [step, setStep] = useState(0);
  const timersRef = useRef([]);

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];

    const q = prefersReduced ? 0.35 : 1;
    // Steps:
    // 0: THE ROAD TO GREATNESS...
    // 1: 53 / MURTAZA / THE MAIN EVENT.
    // 2: Countdown 3
    // 3: Countdown 2
    // 4: Countdown 1
    // 5: LADIES AND GENTLEMEN...
    // 6: WELCOME TO THE MAIN EVENT! + ENTER THE ARENA CTA
    const schedule = [
      [1, 2200 * q],
      [2, 4700 * q],
      [3, 5600 * q],
      [4, 6500 * q],
      [5, 7500 * q],
      [6, 9200 * q],
    ];

    schedule.forEach(([nextStep, delay]) => {
      const id = setTimeout(() => {
        setStep(nextStep);
      }, delay);
      timersRef.current.push(id);
    });

    return () => {
      timersRef.current.forEach(clearTimeout);
    };
  }, [prefersReduced]);

  return (
    <div
      className="fixed inset-0 z-40 flex flex-col items-center justify-center overflow-hidden bg-[#050505] px-5 text-center select-none"
      style={{
        paddingTop: 'calc(var(--sat) + 24px)',
        paddingBottom: 'calc(var(--sab) + 24px)',
      }}
    >
      {/* Progressive stadium spotlights, beams, and smoke */}
      <div
        className={`pointer-events-none absolute inset-0 transition-opacity duration-1000 ${
          step >= 1 ? 'opacity-100' : 'opacity-40'
        }`}
      >
        <div className="arena-spotlight absolute inset-0" />
        <div className="arena-beam-left absolute inset-0" />
        <div className="arena-beam-right absolute inset-0" />
        <div className="arena-smoke absolute -inset-12" />
      </div>

      {/* Subtle architectural arena border frame */}
      <div className="pointer-events-none absolute inset-4 rounded-2xl border border-[#D4AF37]/10 sm:inset-8" />

      {/* Center stage */}
      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {step === 0 && (
            <motion.div
              key="step0"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.55 }}
              className="space-y-4"
            >
              <span className="inline-block rounded-full border border-[#D4AF37]/30 bg-[#101010]/80 px-4 py-1 text-[11px] font-semibold tracking-[0.28em] text-[#D4AF37]/80 uppercase">
                MURTAZA 53
              </span>
              <p className="font-condensed text-2xl tracking-[0.26em] text-[#F6E08A] sm:text-3xl">
                {SITE_CONTENT.intro.openingLine}
              </p>
            </motion.div>
          )}

          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.06 }}
              transition={{ duration: 0.5 }}
              className="relative flex flex-col items-center"
            >
              <span className="font-display text-[92px] leading-none text-[#D4AF37]/25 sm:text-[144px]">
                {SITE_CONTENT.intro.age}
              </span>
              <h1 className="font-display -mt-8 text-6xl tracking-wide text-white sm:text-8xl">
                {SITE_CONTENT.intro.name}
              </h1>
              <p className="font-condensed mt-3 text-xl tracking-[0.26em] text-[#D71920] sm:text-3xl">
                {SITE_CONTENT.intro.subtitle}
              </p>
            </motion.div>
          )}

          {(step === 2 || step === 3 || step === 4) && (
            <motion.div
              key={`count-${step}`}
              initial={{ opacity: 0, scale: 1.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.72 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="relative flex items-center justify-center"
            >
              <div className="absolute h-44 w-44 rounded-full bg-[#D71920]/30 blur-3xl sm:h-64 sm:w-64" />
              <span
                className="font-display relative text-[132px] leading-none text-[#D71920] sm:text-[190px]"
                style={{
                  textShadow:
                    '0 0 55px rgba(215, 25, 32, 0.85), 0 0 22px rgba(212, 175, 55, 0.45)',
                }}
              >
                {step === 2 ? '3' : step === 3 ? '2' : '1'}
              </span>
            </motion.div>
          )}

          {step === 5 && (
            <motion.div
              key="step5"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45 }}
            >
              <p className="font-display text-3xl tracking-wider text-white/95 sm:text-6xl">
                {SITE_CONTENT.intro.revealPre}
              </p>
            </motion.div>
          )}

          {step === 6 && (
            <motion.div
              key="step6"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="flex flex-col items-center"
            >
              <span className="mb-3 inline-block rounded-full border border-[#D4AF37]/45 bg-[#D4AF37]/10 px-4 py-1 text-[11px] font-semibold tracking-[0.28em] text-[#F6E08A] uppercase">
                MURTAZA 53 · CHAMPIONSHIP EDITION
              </span>

              <h1 className="font-display text-4xl leading-[1.02] text-white sm:text-7xl">
                WELCOME TO THE{' '}
                <span className="text-gold-metallic block sm:inline">MAIN EVENT!</span>
              </h1>

              <p className="mt-4 max-w-md text-xs font-medium tracking-[0.2em] text-[#A0A0A0] uppercase sm:text-sm">
                {SITE_CONTENT.secondaryHeadline}
              </p>

              <button
                type="button"
                onClick={onEnterArena}
                className="btn-arena-primary group font-display mt-8 inline-flex min-h-[64px] items-center justify-center gap-3 rounded-lg border-2 border-[#D4AF37] bg-gradient-to-b from-[#ef2b33] to-[#b51218] px-9 py-4 text-2xl tracking-[0.1em] text-white transition active:scale-[0.97] sm:px-12 sm:text-3xl"
              >
                <Play className="h-6 w-6 fill-white transition-transform group-hover:scale-110" />
                <span>{SITE_CONTENT.intro.ctaLabel}</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
