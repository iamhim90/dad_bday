import React, { useCallback, useEffect, useRef, useState } from 'react';
import IntroScreen from './components/IntroScreen';
import EntranceVideo from './components/EntranceVideo';
import FloatingNav from './components/FloatingNav';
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
      <FloatingNav
        onReliveEntrance={onReliveEntrance}
        onNavigateSection={scrollToSection}
      />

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
  const [bufferedPct, setBufferedPct] = useState(0);
  const [preloadMode, setPreloadMode] = useState('metadata');
  const [needsManualTap, setNeedsManualTap] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [videoProgress, setVideoProgress] = useState(0);

  // Defer heavy video auto-buffering until initial JS/fonts finish booting (helps slow 3G)
  useEffect(() => {
    const t = setTimeout(() => setPreloadMode('auto'), 1000);
    return () => clearTimeout(t);
  }, []);

  const updateBuffered = useCallback(() => {
    const vid = videoRef.current;
    if (!vid || !vid.duration || !vid.buffered || vid.buffered.length === 0) return;
    const end = vid.buffered.end(vid.buffered.length - 1);
    setBufferedPct(Math.min(100, (end / vid.duration) * 100));
  }, []);

  const startVideoPlayback = useCallback(() => {
    const vid = videoRef.current;
    if (!vid) return;
    completedRef.current = false;
    setVideoError(false);
    setNeedsManualTap(false);
    setIsBuffering(vid.readyState < 3);
    updateBuffered();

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
  }, [updateBuffered]);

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
        preloadMode={preloadMode}
        isBuffering={isBuffering}
        bufferedPct={bufferedPct}
        needsManualTap={needsManualTap}
        hasError={videoError}
        progress={videoProgress}
        onProgress={updateBuffered}
        onCanPlay={() => {
          updateBuffered();
          setIsBuffering(false);
        }}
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
