import React, { useCallback, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import IntroScreen from './components/IntroScreen';
import EntranceVideo from './components/EntranceVideo';
import SuperstarReveal from './components/SuperstarReveal';
import DocumentaryStory from './components/DocumentaryStory';
import HallOfFame from './components/HallOfFame';
import StrengthSection from './components/StrengthSection';
import FamilySection from './components/FamilySection';
import ChampionshipReveal from './components/ChampionshipReveal';
import BirthdayLetter from './components/BirthdayLetter';
import FinalScreen from './components/FinalScreen';

function MainExperience({ onReliveEntrance }) {
  const scrollToSection = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div className="min-h-[100svh] bg-[#050505] text-white">
      {/* Sleek single-row sticky Arena Top Bar (mobile-first, zero overflow at 360px, no mute toggle) */}
      <header
        className="fixed inset-x-0 top-0 z-40 border-b border-[#D4AF37]/15 bg-[#050505]/92 backdrop-blur-md"
        style={{ paddingTop: 'var(--sat)' }}
      >
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-1 px-2.5 sm:gap-3 sm:px-6">
          <button
            type="button"
            onClick={() => scrollToSection('superstar-reveal')}
            className="font-display shrink-0 text-sm tracking-wider text-white sm:text-xl"
          >
            MURTAZA <span className="text-[#D4AF37]">53</span>
          </button>

          <nav
            aria-label="Section navigation"
            className="no-scrollbar flex items-center gap-0.5 overflow-x-auto text-[9.5px] font-semibold tracking-wider uppercase sm:gap-2 sm:text-xs"
          >
            <button
              type="button"
              onClick={() => scrollToSection('documentary-story')}
              className="shrink-0 rounded-full px-1.5 py-1.5 text-white/85 transition hover:bg-white/10 hover:text-[#F6E08A] sm:px-2.5"
            >
              Story
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('hall-of-fame')}
              className="shrink-0 rounded-full px-1.5 py-1.5 text-white/85 transition hover:bg-white/10 hover:text-[#F6E08A] sm:px-2.5"
            >
              Gallery
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('built-different')}
              className="hidden shrink-0 rounded-full px-2.5 py-1.5 text-white/85 transition hover:bg-white/10 hover:text-[#F6E08A] sm:inline-block"
            >
              Strength
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('family-champion')}
              className="shrink-0 rounded-full px-1.5 py-1.5 text-white/85 transition hover:bg-white/10 hover:text-[#F6E08A] sm:px-2.5"
            >
              Family
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('championship-reveal')}
              className="shrink-0 rounded-full px-1.5 py-1.5 text-white/85 transition hover:bg-white/10 hover:text-[#F6E08A] sm:px-2.5"
            >
              Belt
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('birthday-letter')}
              className="shrink-0 rounded-full px-1.5 py-1.5 text-white/85 transition hover:bg-white/10 hover:text-[#F6E08A] sm:px-2.5"
            >
              Letter
            </button>
          </nav>

          <button
            type="button"
            onClick={onReliveEntrance}
            title="Relive the Entrance"
            aria-label="Relive the entrance"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#101010] text-[#F6E08A] transition hover:border-[#D4AF37] hover:bg-[#D4AF37]/15 sm:h-9 sm:w-9"
          >
            <RotateCcw className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </button>
        </div>
      </header>

      <main>
        <SuperstarReveal onExploreDocumentary={() => scrollToSection('documentary-story')} />
        <DocumentaryStory onExploreGallery={() => scrollToSection('hall-of-fame')} />
        <StrengthSection />
        <FamilySection />
        <HallOfFame />
        <ChampionshipReveal />
        <BirthdayLetter />
        <FinalScreen
          onReliveEntrance={onReliveEntrance}
          onRevisitDocumentary={() => scrollToSection('documentary-story')}
          onExploreHallOfFame={() => scrollToSection('hall-of-fame')}
        />
      </main>
    </div>
  );
}

export default function App() {
  const [stage, setStage] = useState('intro'); // 'intro' | 'video' | 'main'
  const [introRunId, setIntroRunId] = useState(0);

  const videoRef = useRef(null);
  const completedRef = useRef(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [needsManualTap, setNeedsManualTap] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [videoProgress, setVideoProgress] = useState(0);

  const startVideoPlayback = useCallback(() => {
    const vid = videoRef.current;
    if (!vid) return;
    completedRef.current = false;
    setVideoError(false);
    setNeedsManualTap(false);
    setIsBuffering(vid.readyState < 3);

    try {
      vid.muted = false;
      vid.volume = 1;
      vid.currentTime = 0;
      const playPromise = vid.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise.catch(() => {
          setIsBuffering(false);
          setNeedsManualTap(true);
        });
      }
    } catch {
      setIsBuffering(false);
      setNeedsManualTap(true);
    }
  }, []);

  const handleEnterArena = useCallback(() => {
    setStage('video');
    startVideoPlayback();
  }, [startVideoPlayback]);

  const handleVideoEnded = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    const vid = videoRef.current;
    if (vid) vid.pause();
    setStage('main');
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleReliveEntrance = useCallback(() => {
    const vid = videoRef.current;
    if (vid) {
      vid.pause();
      vid.currentTime = 0;
    }
    completedRef.current = false;
    setVideoProgress(0);
    setNeedsManualTap(false);
    setVideoError(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
    setIntroRunId((n) => n + 1);
    setStage('intro');
  }, []);

  return (
    <>
      {stage === 'intro' && (
        <IntroScreen key={introRunId} onEnterArena={handleEnterArena} />
      )}

      <EntranceVideo
        videoRef={videoRef}
        active={stage === 'video'}
        isBuffering={isBuffering}
        needsManualTap={needsManualTap}
        hasError={videoError}
        progress={videoProgress}
        onCanPlay={() => setIsBuffering(false)}
        onPlaying={() => {
          setIsBuffering(false);
          setNeedsManualTap(false);
          setVideoError(false);
        }}
        onWaiting={() => {
          if (stage === 'video') setIsBuffering(true);
        }}
        onTimeUpdate={() => {
          const vid = videoRef.current;
          if (vid && vid.duration) {
            setVideoProgress((vid.currentTime / vid.duration) * 100);
          }
        }}
        onError={() => {
          if (stage === 'video') {
            setIsBuffering(false);
            setVideoError(true);
          }
        }}
        onEnded={handleVideoEnded}
        onManualRetry={startVideoPlayback}
      />

      {stage === 'main' && (
        <MainExperience onReliveEntrance={handleReliveEntrance} />
      )}
    </>
  );
}
