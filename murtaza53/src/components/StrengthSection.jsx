import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flame } from 'lucide-react';
import { SITE_CONTENT } from '../data/content';
import { MEDIA_ASSETS } from '../data/assets';

gsap.registerPlugin(ScrollTrigger);

export default function StrengthSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.pillar-word', {
        y: 36,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.pillars-grid',
          start: 'top 82%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="built-different"
      className="relative overflow-hidden border-t border-[#D4AF37]/20 bg-[#080808] px-4 py-24 sm:px-6 sm:py-32"
    >
      {/* Dramatic crimson/gold arena spotlight */}
      <div className="pointer-events-none absolute inset-0">
        <div className="arena-spotlight-gold absolute inset-0" />
        <div className="arena-smoke absolute -inset-16" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D71920]/45 bg-[#D71920]/10 px-4 py-1.5 text-[11px] font-semibold tracking-[0.26em] text-[#F6E08A] uppercase">
            <Flame className="h-3.5 w-3.5 text-[#D71920]" />
            <span>{SITE_CONTENT.builtDifferent.eyebrow}</span>
          </div>

          <h2 className="font-display text-4xl leading-[0.98] text-white sm:text-6xl md:text-7xl">
            BUILT <span className="text-gold-metallic">DIFFERENT.</span>
          </h2>
        </div>

        {/* Animated Kinetic Typography Grid */}
        <div className="pillars-grid mx-auto mt-12 grid max-w-4xl grid-cols-2 gap-3 text-center sm:mt-16 sm:grid-cols-3 sm:gap-5">
          {SITE_CONTENT.builtDifferent.pillars.map((word, idx) => (
            <div
              key={word}
              className="pillar-word rounded-xl border border-white/10 bg-[#101010]/90 px-3 py-5 backdrop-blur-sm sm:py-7"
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

        {/* Visual Showcase: Iconic flex pose + motion reel + award portrait */}
        <div className="mt-14 grid items-stretch gap-5 lg:grid-cols-12">
          {/* Iconic Double Biceps Portrait */}
          <div className="overflow-hidden rounded-2xl border border-[#D4AF37]/40 bg-[#101010] lg:col-span-4">
            <div className="aspect-[3/4] w-full overflow-hidden">
              <img
                src={MEDIA_ASSETS.strengthFlexPortrait}
                alt="Murtaza flexing both arms"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-top transition duration-700 hover:scale-[1.03]"
              />
            </div>
          </div>

          {/* Centerpiece Real Home Clip (no audio toggles anywhere) + Message */}
          <div className="flex flex-col justify-between gap-5 lg:col-span-4">
            <div className="relative overflow-hidden rounded-2xl border border-[#D71920]/45 bg-black shadow-[0_0_40px_rgba(215,25,32,0.18)]">
              <video
                src={MEDIA_ASSETS.familyFlexVideo.src}
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                className="aspect-video w-full object-contain bg-black"
              />
              <div className="border-t border-white/10 bg-[#101010] px-4 py-2.5 text-center">
                <span className="font-condensed text-xs tracking-[0.22em] text-[#F6E08A] uppercase">
                  {MEDIA_ASSETS.familyFlexVideo.title}
                </span>
              </div>
            </div>

            <blockquote className="flex flex-1 flex-col justify-center rounded-2xl border border-[#D4AF37]/30 bg-gradient-to-b from-[#141414] to-[#0a0a0a] p-6 text-center">
              <p className="text-base leading-relaxed font-medium text-white/90 sm:text-lg">
                "{SITE_CONTENT.builtDifferent.message}"
              </p>
            </blockquote>
          </div>

          {/* Award / Strength Portrait */}
          <div className="overflow-hidden rounded-2xl border border-[#D4AF37]/40 bg-[#101010] lg:col-span-4">
            <div className="aspect-[3/4] w-full overflow-hidden">
              <img
                src={MEDIA_ASSETS.trophyPortrait}
                alt="Murtaza celebrating milestone"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover object-top transition duration-700 hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
