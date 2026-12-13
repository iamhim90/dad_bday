import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { SITE_CONTENT } from '../data/content';

export default function ChampionshipReveal() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [inspected, setInspected] = useState(false);

  const handlePointerMove = (e) => {
    if (e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -ny * 10, y: nx * 12 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  const handleTapInspect = () => {
    setInspected((prev) => !prev);
  };

  const transformStyle = inspected
    ? 'rotateX(6deg) rotateY(-8deg) scale(1.04)'
    : `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`;

  return (
    <section
      id="championship-reveal"
      className="relative flex min-h-[88svh] scroll-mt-6 flex-col items-center justify-center overflow-hidden border-t border-[#D4AF37]/25 bg-[#050505] px-4 py-20 text-center sm:px-6 sm:py-24"
    >
      {/* Golden championship spotlights */}
      <div className="pointer-events-none absolute inset-0">
        <div className="arena-spotlight-gold absolute inset-0" />
        <div
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-500 ${
            inspected
              ? 'h-80 w-80 bg-[#D4AF37]/25 blur-[90px] sm:h-[420px] sm:w-[420px]'
              : 'h-64 w-64 bg-[#D4AF37]/14 blur-[80px] sm:h-96 sm:w-96'
          }`}
        />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center">
        {/* Interactive Gold Championship Belt Stage */}
        <motion.button
          type="button"
          onClick={handleTapInspect}
          aria-pressed={inspected}
          aria-label="Inspect championship belt"
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          onPointerMove={handlePointerMove}
          onPointerLeave={resetTilt}
          className="relative w-full max-w-[580px] cursor-pointer py-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-2xl"
          style={{ perspective: '900px' }}
        >
          <div
            className="relative transition-transform duration-300 ease-out"
            style={{ transform: transformStyle }}
          >
            {/* Custom Luxury Gold Championship Belt SVG */}
            <svg
              viewBox="0 0 640 280"
              role="img"
              aria-label="Custom Gold Championship Belt for Murtaza 53"
              className="h-auto w-full drop-shadow-[0_0_38px_rgba(212,175,55,0.45)]"
            >
              <defs>
                <linearGradient id="goldPlate" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FFF4BD" />
                  <stop offset="28%" stopColor="#F1CE66" />
                  <stop offset="55%" stopColor="#D4AF37" />
                  <stop offset="82%" stopColor="#9A7218" />
                  <stop offset="100%" stopColor="#F6E08A" />
                </linearGradient>
                <linearGradient id="goldBevel" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#FFF7D1" />
                  <stop offset="50%" stopColor="#C99B27" />
                  <stop offset="100%" stopColor="#6D4E09" />
                </linearGradient>
                <linearGradient id="strapDark" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#1f1f1f" />
                  <stop offset="50%" stopColor="#0f0f0f" />
                  <stop offset="100%" stopColor="#1b1b1b" />
                </linearGradient>
                <radialGradient id="crimsonGem" cx="50%" cy="40%" r="55%">
                  <stop offset="0%" stopColor="#ff5b62" />
                  <stop offset="65%" stopColor="#D71920" />
                  <stop offset="100%" stopColor="#5e0508" />
                </radialGradient>
              </defs>

              <path
                d="M16,94 L125,84 L515,84 L624,94 L624,186 L515,196 L125,196 L16,186 Z"
                fill="url(#strapDark)"
                stroke="url(#goldBevel)"
                strokeWidth="3.5"
              />
              <path
                d="M26,102 L125,93 L515,93 L614,102 L614,178 L515,187 L125,187 L26,178 Z"
                fill="none"
                stroke="#D4AF37"
                strokeOpacity="0.35"
                strokeDasharray="5 5"
                strokeWidth="1.5"
              />

              <rect x="34" y="108" width="52" height="64" rx="8" fill="url(#goldPlate)" stroke="#5c4209" strokeWidth="2" />
              <rect x="42" y="116" width="36" height="48" rx="5" fill="#111" stroke="#D4AF37" strokeWidth="1.5" />
              <text x="60" y="147" textAnchor="middle" fontFamily="Anton, Impact, sans-serif" fontSize="20" fill="#F6E08A">53</text>

              <rect x="102" y="98" width="70" height="84" rx="12" fill="url(#goldPlate)" stroke="#5c4209" strokeWidth="2" />
              <rect x="111" y="107" width="52" height="66" rx="8" fill="#0d0d0d" stroke="#D4AF37" strokeWidth="1.5" />
              <polygon points="137,118 143,132 158,132 146,141 150,156 137,147 124,156 128,141 116,132 131,132" fill="url(#goldPlate)" />

              <rect x="468" y="98" width="70" height="84" rx="12" fill="url(#goldPlate)" stroke="#5c4209" strokeWidth="2" />
              <rect x="477" y="107" width="52" height="66" rx="8" fill="#0d0d0d" stroke="#D4AF37" strokeWidth="1.5" />
              <polygon points="503,118 509,132 524,132 512,141 516,156 503,147 490,156 494,141 482,132 497,132" fill="url(#goldPlate)" />

              <rect x="554" y="108" width="52" height="64" rx="8" fill="url(#goldPlate)" stroke="#5c4209" strokeWidth="2" />
              <rect x="562" y="116" width="36" height="48" rx="5" fill="#111" stroke="#D4AF37" strokeWidth="1.5" />
              <text x="580" y="147" textAnchor="middle" fontFamily="Anton, Impact, sans-serif" fontSize="20" fill="#F6E08A">53</text>

              <path
                d="M192,48 Q320,16 448,48 L472,140 L448,232 Q320,264 192,232 L168,140 Z"
                fill="url(#goldPlate)"
                stroke="#FFF4BD"
                strokeWidth="3.5"
              />
              <path
                d="M206,62 Q320,34 434,62 L452,140 L434,218 Q320,246 206,218 L188,140 Z"
                fill="#0b0b0b"
                stroke="url(#goldBevel)"
                strokeWidth="3"
              />

              <circle cx="212" cy="74" r="6" fill="url(#crimsonGem)" stroke="#FFF4BD" strokeWidth="1.2" />
              <circle cx="428" cy="74" r="6" fill="url(#crimsonGem)" stroke="#FFF4BD" strokeWidth="1.2" />
              <circle cx="212" cy="206" r="6" fill="url(#crimsonGem)" stroke="#FFF4BD" strokeWidth="1.2" />
              <circle cx="428" cy="206" r="6" fill="url(#crimsonGem)" stroke="#FFF4BD" strokeWidth="1.2" />
              <circle cx="320" cy="48" r="7" fill="url(#crimsonGem)" stroke="#FFF4BD" strokeWidth="1.5" />
              <circle cx="320" cy="232" r="7" fill="url(#crimsonGem)" stroke="#FFF4BD" strokeWidth="1.5" />

              <rect x="200" y="88" width="240" height="25" rx="5" fill="#D71920" stroke="#F6E08A" strokeWidth="1.2" />
              <text x="320" y="105" textAnchor="middle" fontFamily="Anton, Impact, sans-serif" fontSize="12.5" letterSpacing="1.8" fill="#FFFFFF">
                UNDISPUTED FAMILY CHAMPION
              </text>

              <text x="320" y="150" textAnchor="middle" fontFamily="Anton, Impact, sans-serif" fontSize="42" letterSpacing="2" fill="url(#goldPlate)">
                MURTAZA
              </text>

              <line x1="234" y1="162" x2="406" y2="162" stroke="#D4AF37" strokeOpacity="0.55" strokeWidth="1.5" />

              <text x="320" y="186" textAnchor="middle" fontFamily="Anton, Impact, sans-serif" fontSize="18" letterSpacing="3" fill="#F6E08A">
                THE GREATEST OF ALL
              </text>
              <text x="320" y="207" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="11" letterSpacing="3" fill="#A0A0A0">
                53RD EDITION · LEGEND
              </text>
            </svg>
          </div>

          <span className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/30 bg-[#101010]/85 px-3 py-1 text-[10px] font-semibold tracking-[0.2em] text-[#F6E08A]/80 uppercase">
            <Sparkles className="h-3 w-3 text-[#D4AF37]" />
            <span>{inspected ? 'Championship Glow Active · Tap to Reset' : 'Tap Belt to Inspect'}</span>
          </span>
        </motion.button>

        {/* Championship Proclamation Copy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="mt-6 space-y-3"
        >
          <h2 className="font-display text-4xl text-white sm:text-6xl md:text-7xl">
            {SITE_CONTENT.championship.headline}
          </h2>

          <p className="font-display pt-2 text-xl tracking-wide text-[#A0A0A0] sm:text-3xl">
            {SITE_CONTENT.championship.line1}
          </p>

          <p className="font-display text-gold-metallic text-3xl tracking-wide sm:text-5xl">
            {SITE_CONTENT.championship.line2}
          </p>

          <p className="pt-3 text-xs font-semibold tracking-[0.26em] text-[#D4AF37] uppercase sm:text-sm">
            {SITE_CONTENT.championship.line3}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
