import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import INVITATION_CONFIG from './config/invitation';
import { useGuestName } from './hooks/useGuestName';
import { useAudioPlayer } from './hooks/useAudioPlayer';
import { ensureScrollTriggerConfig, prefersReducedMotion } from './hooks/useBidirectionalScroll';
import { OpeningEnvelope } from './components/opening/OpeningEnvelope';
import { LinenBackdrop } from './components/effects/LinenBackdrop';
import { FloatingOrnaments } from './components/effects/FloatingOrnaments';
import { FloatingPetals } from './components/effects/FloatingPetals';
import { GoldenParticles } from './components/effects/GoldenParticles';
import { Hero } from './components/sections/Hero';
import { InvitationScroll } from './components/sections/InvitationScroll';
import { LoveStory } from './components/sections/LoveStory';
import { WeddingInfo } from './components/sections/WeddingInfo';
import { CeremonyTimeline } from './components/sections/CeremonyTimeline';
import { Gallery } from './components/sections/Gallery';
import { BlessingWall } from './components/sections/BlessingWall';
import { Footer } from './components/sections/Footer';
import { MusicButton } from './components/ui/MusicButton';

// Code-split Private Host Guest Link Manager (/dashboard & /admin) — never shown in guest UI
const DashboardPage = lazy(() => import('./pages/DashboardPage'));

function GuestInvitationExperience({ guestName }) {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [isHeroReady, setIsHeroReady] = useState(false);
  const lenisRef = useRef(null);
  const contentRef = useRef(null);

  const audio = useAudioPlayer(
    INVITATION_CONFIG.music.tracks,
    INVITATION_CONFIG.music.volume
  );

  useEffect(() => {
    ensureScrollTriggerConfig();

    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    if (prefersReducedMotion()) {
      return undefined;
    }

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
      syncTouch: false,
      touchMultiplier: 1.0,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);
    const tickerCallback = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    lenis.stop();

    return () => {
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;

    if (!isEnvelopeOpen) {
      html.style.overflow = 'hidden';
      body.style.overflow = 'hidden';
      window.scrollTo(0, 0);
    } else {
      html.style.overflow = '';
      body.style.overflow = '';
      window.scrollTo(0, 0);
      lenisRef.current?.start();
      lenisRef.current?.scrollTo(0, { immediate: true });
      window.requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    }

    return () => {
      html.style.overflow = '';
      body.style.overflow = '';
    };
  }, [isEnvelopeOpen]);

  useEffect(() => {
    if (guestName) {
      document.title = `សូមគោរពអញ្ជើញ ${guestName} — សិរីមង្គលអាពាហ៍ពិពាហ៍ ${INVITATION_CONFIG.groom.khmerName} & ${INVITATION_CONFIG.bride.khmerName}`;
    }
  }, [guestName]);

  const handleOpenStart = useCallback(() => {
    audio.startAudio();
  }, [audio]);

  const handleDoorsSwingStart = useCallback(() => {
    window.scrollTo(0, 0);
    lenisRef.current?.scrollTo(0, { immediate: true });
    setIsHeroReady(true);
  }, []);

  const handleEnvelopeOpened = useCallback(() => {
    window.scrollTo(0, 0);
    lenisRef.current?.scrollTo(0, { immediate: true });
    setIsEnvelopeOpen(true);
  }, []);


  return (
    <>
      <LinenBackdrop />
      <FloatingOrnaments />
      {isEnvelopeOpen ? (
        <>
          <GoldenParticles />
          <FloatingPetals />
        </>
      ) : null}

      {/* Main Invitation Content (sits at y=0 directly underneath the 3D gatefold doors) */}
      <main ref={contentRef} className="relative z-10 w-full">
        <Hero config={INVITATION_CONFIG} isReady={isHeroReady || isEnvelopeOpen} />
        <InvitationScroll config={INVITATION_CONFIG} guestName={guestName} />
        <LoveStory config={INVITATION_CONFIG} />
        <WeddingInfo config={INVITATION_CONFIG} />
        <CeremonyTimeline config={INVITATION_CONFIG} />
        <Gallery config={INVITATION_CONFIG} />
        <BlessingWall config={INVITATION_CONFIG} guestName={guestName} />
        <Footer config={INVITATION_CONFIG} />
      </main>

      {/* Isolated Fixed Controls outside <main ref={contentRef}> */}
      <MusicButton
        visible={isHeroReady || isEnvelopeOpen}
        isPlaying={audio.isPlaying}
        currentTrack={audio.currentTrack}
        hasMultipleTracks={audio.hasMultipleTracks}
        onToggle={audio.toggleAudio}
        onNext={audio.nextTrack}
      />

      {/* Gatefold Intro Cover -> Ribbon Untie Video -> 3D Double Doors */}
      <OpeningEnvelope
        guestName={guestName}
        isOpen={isEnvelopeOpen}
        onOpenStart={handleOpenStart}
        onDoorsSwingStart={handleDoorsSwingStart}
        onOpened={handleEnvelopeOpened}
      />
    </>
  );
}

export default function App() {
  const route = useGuestName();

  if (route.mode === 'dashboard') {
    return (
      <Suspense
        fallback={
          <div className="min-h-dvh flex items-center justify-center bg-[#FBF8F1] font-khmer text-sm text-[#8A6A1F]">
            កំពុងផ្ទុកផ្ទាំងគ្រប់គ្រងភ្ញៀវ...
          </div>
        }
      >
        <DashboardPage />
      </Suspense>
    );
  }

  return <GuestInvitationExperience guestName={route.guestName} />;
}