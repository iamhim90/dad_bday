import React from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { SITE_CONTENT } from '../data/content';
import { PHOTOS } from '../data/photos';

const CURATED_FAMILY_IDS = [
  'p027_wa0042', // Wide full family portrait outdoors
  'p026_wa0028', // Father & son collage
  'p028_wa0018', // Father with two sons outdoors
  'p004_wa0185', // Early family portrait holding infant
  'p035_wa0039', // Father & daughter smiling indoors
  'p030_wa0026', // Family trio portrait
];

export default function FamilySection() {
  const curatedPhotos = CURATED_FAMILY_IDS.map((id) =>
    PHOTOS.find((p) => p.id === id)
  ).filter(Boolean);

  const leadPanorama = curatedPhotos[0];
  const secondaryPhotos = curatedPhotos.slice(1);

  return (
    <section
      id="family-champion"
      className="relative overflow-hidden border-t border-[#D4AF37]/20 bg-gradient-to-b from-[#0b0907] via-[#120e09] to-[#050505] px-4 py-24 sm:px-6 sm:py-32"
    >
      {/* Warm golden amber documentary ambient lighting */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_15%,rgba(212,175,55,0.16),transparent_70%)]" />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Warm intimate documentary header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-4 py-1.5 text-[11px] font-semibold tracking-[0.26em] text-[#F6E08A] uppercase">
            <Heart className="h-3.5 w-3.5 fill-[#D4AF37] text-[#D4AF37]" />
            <span>{SITE_CONTENT.familyChampion.eyebrow}</span>
          </div>

          <h2 className="font-display text-4xl leading-[0.98] text-white sm:text-6xl md:text-7xl">
            THE GREATEST CHAMPION OF OUR{' '}
            <span className="text-gold-metallic">LIVES.</span>
          </h2>

          <p className="mt-6 text-base leading-relaxed text-white/85 sm:text-xl">
            {SITE_CONTENT.familyChampion.leadQuote}
          </p>
        </motion.div>

        {/* Documentary sequence: wide lead showcase + true-aspect masonry frames */}
        <div className="mt-12 space-y-5 sm:mt-16">
          {leadPanorama && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
              className="overflow-hidden rounded-2xl border border-[#D4AF37]/40 bg-[#14100b] p-2.5 shadow-[0_24px_60px_rgba(0,0,0,0.75)]"
            >
              <img
                src={leadPanorama.src}
                srcSet={`${leadPanorama.thumb} 480w, ${leadPanorama.src} ${leadPanorama.width}w`}
                sizes="(max-width: 640px) 92vw, 960px"
                alt="Murtaza with his family"
                width={leadPanorama.width}
                height={leadPanorama.height}
                loading="lazy"
                decoding="async"
                className="h-auto w-full rounded-xl object-contain"
              />
            </motion.div>
          )}

          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
            {secondaryPhotos.map((photo, index) => (
              <motion.div
                key={photo.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.06 }}
                className="mb-4 break-inside-avoid overflow-hidden rounded-2xl border border-[#D4AF37]/30 bg-[#14100b] p-2 shadow-[0_18px_45px_rgba(0,0,0,0.65)]"
              >
                <img
                  src={photo.thumb}
                  srcSet={`${photo.thumb} 480w, ${photo.src} ${photo.width}w`}
                  sizes="(max-width: 640px) 90vw, 340px"
                  alt="Murtaza family moment"
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full rounded-xl object-contain"
                />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Emotional closing statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mt-14 max-w-2xl text-center sm:mt-16"
        >
          <div className="mx-auto mb-6 h-px w-24 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />
          <p className="font-display text-2xl leading-tight tracking-wide text-[#F6E08A] sm:text-4xl">
            "{SITE_CONTENT.familyChampion.closingLine}"
          </p>
        </motion.div>
      </div>
    </section>
  );
}
