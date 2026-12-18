import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { buildGuestInviteUrl, parseInviteRoute } from '@lurnlurn/guest-kit'
import { MotionConfig } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { invitation } from './config/invitation'
import { useAudioPlayer } from './hooks/useAudioPlayer'
import { useBidirectionalScroll } from './hooks/useBidirectionalScroll'
import { useGuestName } from './hooks/useGuestName'
import FloatingOrnaments from './components/effects/FloatingOrnaments'
import FloatingPetals from './components/effects/FloatingPetals'
import LinenBackdrop from './components/effects/LinenBackdrop'
import OpeningEnvelope from './components/opening/OpeningEnvelope'
import CeremonyTimelineSection from './components/sections/CeremonyTimelineSection'
import FooterSection from './components/sections/FooterSection'
import GallerySection from './components/sections/GallerySection'
import HeroSection from './components/sections/HeroSection'
import InvitationScrollSection from './components/sections/InvitationScrollSection'
import WeddingInfoSection from './components/sections/WeddingInfoSection'
import GuestLinkModal from './components/ui/GuestLinkModal'
import MusicButton from './components/ui/MusicButton'
import ScrollProgressBar from './components/ui/ScrollProgressBar'

gsap.registerPlugin(ScrollTrigger)
const DashboardPage = lazy(() => import('./pages/DashboardPage'))

export default function App() {
  const [routeView, setRouteView] = useState(() =>
    typeof window !== 'undefined' ? parseInviteRoute(window.location.pathname, window.location.search).view : 'invitation',
  )
  const startOpen = typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('open') === '1'
  const [envelopeDone, setEnvelopeDone] = useState(startOpen)
  const [mainVisible, setMainVisible] = useState(startOpen)
  const [doorsOpening, setDoorsOpening] = useState(startOpen)
  const contentRef = useRef(null)
  const [guestName, setGuestName] = useGuestName()
  const [shareOpen, setShareOpen] = useState(() => typeof window !== 'undefined' && (new URLSearchParams(window.location.search).get('host') === '1' || new URLSearchParams(window.location.search).get('share') === '1'))
  const audio = useAudioPlayer(invitation.music)

  useBidirectionalScroll(contentRef, mainVisible)

  useEffect(() => {
    if (!envelopeDone) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      syncTouch: false,
    })

    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    lenis.scrollTo(0, { immediate: true })
    ScrollTrigger.refresh()

    return () => {
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }, [envelopeDone, routeView])

  // Sync browser back/forward navigation between /dashboard and /invite/:slug
  useEffect(() => {
    const onPop = () => {
      const parsed = parseInviteRoute(window.location.pathname, window.location.search)
      setRouteView(parsed.view)
      setGuestName(parsed.guestName)
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [setGuestName])

  // Always start at the top Hero homepage (never restore a stale mid-page scroll position)
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    const lock = envelopeDone || routeView === 'dashboard' ? '' : 'hidden'
    document.documentElement.style.overflow = lock
    document.body.style.overflow = lock
    if (envelopeDone) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    }
    return () => {
      document.documentElement.style.overflow = ''
      document.body.style.overflow = ''
    }
  }, [envelopeDone, routeView])

  const handleOpenStart = () => {
    if (invitation.music.playOnOpen && !audio.isPlaying) {
      audio.play()
    }
  }

  if (routeView === 'dashboard') {
    return (
      <MotionConfig reducedMotion="user">
        <LinenBackdrop />
        <Suspense fallback={<div className="flex min-h-dvh items-center justify-center font-khmer text-plum">កំពុងដំណើរការ...</div>}>
          <DashboardPage
            onOpenInvitation={(name) => {
              const target = name ? buildGuestInviteUrl(window.location.origin, name) : `${window.location.origin}/`
              window.history.pushState({}, '', target)
              setGuestName(name || '')
              setRouteView('invitation')
              setDoorsOpening(false)
              setEnvelopeDone(false)
              window.scrollTo(0, 0)
            }}
          />
        </Suspense>
      </MotionConfig>
    )
  }

  return (
    <MotionConfig reducedMotion="user">
      <LinenBackdrop />

      {/* Subtle lilac/gold color grade + cinematic film grain */}
      <div
        className="pointer-events-none fixed inset-0 z-60"
        style={{
          background:
            'radial-gradient(circle at 50% 25%, rgba(232,213,156,0.06) 0%, rgba(184,159,196,0.05) 60%, rgba(62,39,77,0.08) 100%)',
        }}
        aria-hidden="true"
      />
      <div className="ambient-sunbeam pointer-events-none fixed -inset-12 z-20" style={{ background: 'radial-gradient(ellipse 55% 40% at 30% 25%, rgba(255,246,214,0.34) 0%, rgba(212,175,55,0.08) 45%, transparent 72%)' }} aria-hidden="true" />
      <div className="film-grain pointer-events-none fixed inset-0 z-60 opacity-[0.045]" aria-hidden="true" />

      {!envelopeDone ? (
        <OpeningEnvelope
          guestName={guestName}
          onOpenStart={handleOpenStart}
          onRevealMain={() => setMainVisible(true)}
          onDoorsOpen={() => { window.scrollTo(0, 0); setDoorsOpening(true) }}
          onComplete={() => {
            window.scrollTo(0, 0)
            setMainVisible(true)
            setEnvelopeDone(true)
          }}
        />
      ) : null}

      <div
        ref={contentRef}
        className={`relative z-10 ${
          mainVisible ? (doorsOpening ? 'opacity-100 scale-100 blur-0 transition-all duration-1000 ease-out' : 'opacity-100 scale-[0.94] blur-[4px] transition-all duration-500') : 'pointer-events-none opacity-0 scale-[0.94]'
        }`}
      >
        <ScrollProgressBar />
        <FloatingOrnaments />
        <FloatingPetals />
        <main className="overflow-x-clip">
          <HeroSection guestName={guestName} />
          <div data-section-depth><InvitationScrollSection /></div>
          <div data-section-depth><WeddingInfoSection /></div>
          <div data-section-depth><CeremonyTimelineSection /></div>
          <div data-section-depth><GallerySection /></div>
        </main>
        <FooterSection onOpenShare={() => setShareOpen(true)} />
      </div>
      {envelopeDone ? <MusicButton isPlaying={audio.isPlaying} onToggle={audio.toggle} onNext={audio.nextTrack} hasPlaylist={audio.hasPlaylist} trackTitle={audio.currentTrack?.title} /> : null}
      <GuestLinkModal
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        initialName={guestName}
        onPreview={(nextName) => {
          setGuestName(nextName)
          const url = new URL(window.location.href)
          url.searchParams.delete('host')
          url.searchParams.delete('share')
          if (nextName) url.searchParams.set('to', nextName)
          else url.searchParams.delete('to')
          window.history.replaceState({}, '', url.toString())
          setDoorsOpening(false)
          setEnvelopeDone(false)
          window.scrollTo(0, 0)
        }}
      />
    </MotionConfig>
  )
}