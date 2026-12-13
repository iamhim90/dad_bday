import React from 'react';
import { Play, RotateCcw } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/assets';

/**
 * Full-screen entrance video stage.
 * - Preserves highest-quality source (848x478 H.264 + AAC stereo) with zero transcoding/filters.
 * - Uses object-contain & 100dvh stability across portrait and landscape orientations.
 * - Strictly prohibits mute, skip, or close buttons.
 */
export default function EntranceVideo({
  videoRef,
  active,
  preloadMode = 'metadata',
  isBuffering,
  bufferedPct,
  needsManualTap,
  hasError,
  progress,
  onProgress,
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
      className={`fixed inset-0 z-50 flex h-[100dvh] flex-col items-center justify-center overflow-hidden bg-[#050505] select-none transition-opacity duration-500 ${
        active ? 'pointer-events-auto opacity-100 visible' : 'pointer-events-none opacity-0 invisible'
      }`}
    >
      {/* Subtle theater edge lighting around (never on top of) the video canvas */}
      <div className="pointer-events-none absolute inset-0 arena-spotlight opacity-40" />

      {/* Portrait mobile cinema framing header (sits cleanly above video, hidden in landscape) */}
      {active && (
        <div
          className="pointer-events-none relative z-10 hidden w-full px-5 pb-4 text-center portrait:flex portrait:flex-col portrait:items-center landscape:hidden"
          style={{ paddingTop: 'calc(var(--sat) + 8px)' }}
        >
          <span className="rounded-full border border-[#D4AF37]/40 bg-[#101010]/85 px-3.5 py-1 text-[10px] font-semibold tracking-[0.28em] text-[#F6E08A] uppercase">
            MURTAZA 53 · THE MAIN EVENT
          </span>
        </div>
      )}

      {/* Aspect-stable video frame — zero CSS blur/filters/cropping over the footage */}
      <div className="relative z-10 flex w-full max-w-6xl flex-1 items-center justify-center px-0 sm:px-4">
        <video
          ref={videoRef}
          src={MEDIA_ASSETS.entranceVideo.src}
          playsInline
          preload={preloadMode}
          onProgress={onProgress}
          onCanPlay={onCanPlay}
          onPlaying={onPlaying}
          onWaiting={onWaiting}
          onTimeUpdate={onTimeUpdate}
          onError={onError}
          onEnded={onEnded}
          className="max-h-[100dvh] w-full bg-black object-contain portrait:aspect-video portrait:max-h-[68dvh] portrait:border-y portrait:border-[#D4AF37]/25 sm:portrait:rounded-xl sm:portrait:border"
        />
      </div>

      {/* Sophisticated Gold Buffering State with real buffered progress */}
      {active && isBuffering && !needsManualTap && !hasError && (
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-4 bg-[#050505]/85 px-6 text-center">
          <div className="relative flex h-16 w-16 items-center justify-center">
            <div className="absolute inset-0 animate-spin rounded-full border-2 border-[#D4AF37]/20 border-t-[#D4AF37]" />
            <span className="font-display text-lg tracking-wider text-[#F6E08A]">53</span>
          </div>

          <div className="space-y-1.5">
            <p className="font-display text-xl tracking-[0.18em] text-white">
              MURTAZA 53
            </p>
            <p className="font-condensed text-xs tracking-[0.26em] text-[#D4AF37] uppercase">
              Loading Entrance{bufferedPct > 0 ? ` · ${Math.round(bufferedPct)}%` : '…'}
            </p>
          </div>

          <div className="h-1 w-48 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full bg-gradient-to-r from-[#D71920] to-[#F6E08A] transition-[width] duration-200"
              style={{ width: `${Math.max(8, bufferedPct)}%` }}
            />
          </div>
        </div>
      )}

      {/* Playback retry overlay if browser restricted unmuted autoplay or network stalled */}
      {active && (needsManualTap || hasError) && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-5 bg-[#050505]/95 px-6 text-center">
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

      {/* Non-interactive bottom progress hairline (sits cleanly below video in portrait, edge in landscape) */}
      {active && (
        <div
          className="pointer-events-none relative z-20 w-full px-5 pt-4 pb-3 landscape:absolute landscape:inset-x-0 landscape:bottom-0"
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
