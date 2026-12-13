import React from 'react';
import { motion } from 'framer-motion';
import { SITE_CONTENT } from '../data/content';

export default function BirthdayLetter() {
  const { eyebrow, paragraphs } = SITE_CONTENT.birthdayLetter;

  return (
    <section
      id="birthday-letter"
      className="relative overflow-hidden border-t border-white/10 bg-[#050505] px-5 py-24 sm:px-6 sm:py-36"
    >
      {/* Quiet warm glow behind the letter */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_50%_at_50%_40%,rgba(212,175,55,0.09),transparent_72%)]" />

      <div className="relative z-10 mx-auto max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <span className="text-[11px] font-semibold tracking-[0.28em] text-[#D4AF37] uppercase">
            {eyebrow}
          </span>
          <h2 className="font-display mt-3 text-3xl text-white sm:text-5xl">
            A MESSAGE FOR THE{' '}
            <span className="text-gold-metallic">CHAMPION.</span>
          </h2>
          <div className="mx-auto mt-6 h-px w-20 bg-gradient-to-r from-transparent via-[#D4AF37]/70 to-transparent" />
        </motion.div>

        <article className="relative mt-12 rounded-2xl border border-[#D4AF37]/25 bg-gradient-to-b from-[#12110f]/95 to-[#080808]/95 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.8)] sm:p-12">
          <div className="mb-8 flex items-center justify-center">
            <span className="font-display inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#D4AF37]/10 text-sm tracking-widest text-[#F6E08A]">
              53
            </span>
          </div>

          <div className="space-y-6">
            {paragraphs.map((paragraph, idx) => {
              const isSalutation = idx === 0;
              const isSignature = idx >= paragraphs.length - 2;
              return (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.55, delay: Math.min(idx * 0.05, 0.25) }}
                  className={
                    isSalutation
                      ? 'font-display text-2xl tracking-wide text-[#F6E08A] sm:text-4xl'
                      : isSignature
                      ? 'font-display text-xl tracking-wide text-[#D4AF37] sm:text-3xl'
                      : 'text-base leading-[1.85] font-normal text-white/88 sm:text-lg'
                  }
                >
                  {paragraph}
                </motion.p>
              );
            })}
          </div>
        </article>
      </div>
    </section>
  );
}
