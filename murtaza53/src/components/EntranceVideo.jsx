import React from 'react';
import { Play, RotateCcw } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/assets';

/**
 * Full-screen entrance video stage.
 * Video element stays mounted from initial load so clicking ENTER THE ARENA
 * triggers unmuted playback synchronously inside the user-gesture event.
 * Strictly prohibits mute, skip, or close controls per experience rules.
 */
export default function EntranceVideo({
  videoRef,
  active,
  isBuffering,
  needsManualTap,
  hasError,
  progress,
  onCanPlay,
  onPlaying,
  onWaiting,
  onTimeUpdate,
  onError,
  onEnded,
  onManualRetry,
}) {
  return (
    <div
      aria-hidden={!active}
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#050505] select-none transition-opacity duration-500 ${
        active ? 'pointer-events-auto opacity-100 visible' : 'pointer-events-none opacity-0 invisible'
      }`}
    >
      {/* Subtle theater edge vignette (never covers video center) */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_64%,rgba(0,0,0,0.88)_100%)]" />

      {/* Full-screen aspect-ratio-preserving entrance video — zero cropping, zero text over face */}
      <video
        ref={videoRef}
        src={MEDIA_ASSETS.entranceVideo.src}
        playsInline
        preload="auto"
        onCanPlay={onCanPlay}
        onPlaying={onPlaying}
        onWaiting={onWaiting}
        onTimeUpdate={onTimeUpdate}
        onError={onError}
        onEnded={onEnded}
        className="relative z-10 h-full w-full max-h-[100svh] object-contain bg-black"
      />

      {/* Buffering overlay */}
      {active && isBuffering && !needsManualTap && !hasError && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-4 bg-black/75 px-6 text-center">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-white/15 border-t-[#D4AF37]" />
          <p className="font-condensed text-sm tracking-[0.26em] text-[#F6E08A] uppercase">
            Cueing Entrance…
          </p>
        </div>
      )}

      {/* Playback retry overlay if browser restricted unmuted autoplay or failed */}
      {active && (needsManualTap || hasError) && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-5 bg-black/92 px-6 text-center">
          <span className="rounded-full border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-4 py-1 text-[11px] font-semibold tracking-[0.26em] text-[#F6E08A] uppercase">
            MURTAZA 53 · MAIN EVENT
          </span>
          <h2 className="font-display text-3xl text-white sm:text-5xl">
            {hasError ? 'ENTRANCE PLAYBACK INTERRUPTED' : 'TAP TO START THE ENTRANCE'}
          </h2>
          <p className="max-w-sm text-sm text-[#A0A0A0]">
            The 30-second entrance with full arena sound is required to begin the Main Event. Tap below to start playback.
          </p>
          <button
            type="button"
            onClick={onManualRetry}
            className="btn-arena-primary font-display inline-flex min-h-[60px] items-center gap-3 rounded-lg border-2 border-[#D4AF37] bg-gradient-to-b from-[#ef2b33] to-[#b51218] px-8 py-3.5 text-2xl tracking-wider text-white active:scale-95"
          >
            {hasError ? <RotateCcw className="h-6 w-6" /> : <Play className="h-6 w-6 fill-white" />}
            <span>START ENTRANCE</span>
          </button>
        </div>
      )}

      {/* Non-interactive bottom progress hairline */}
      {active && (
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 px-4"
          style={{ paddingBottom: 'calc(var(--sab) + 12px)' }}
        >
          <div className="mx-auto h-1 w-full max-w-2xl overflow-hidden rounded-full bg-white/15">
            <div
              className="h-full bg-gradient-to-r from-[#D71920] via-[#D4AF37] to-[#F6E08A] transition-[width] duration-200"
              style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
