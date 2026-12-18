import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Gentle Cambodian pentatonic melody (inspired by Pinpeat / Khim chimes)
 * played via Web Audio API when no custom MP3 is configured in invitation.js.
 */
const MELODY = [
  { f: 523.25, d: 1.4 }, // C5
  { f: 587.33, d: 0.9 }, // D5
  { f: 659.25, d: 1.5 }, // E5
  { f: 783.99, d: 1.2 }, // G5
  { f: 659.25, d: 1.0 }, // E5
  { f: 587.33, d: 1.6 }, // D5
  { f: 440.0, d: 1.3 },  // A4
  { f: 523.25, d: 1.8 }, // C5
  { f: 659.25, d: 1.1 }, // E5
  { f: 783.99, d: 1.4 }, // G5
  { f: 880.0, d: 1.7 },  // A5
  { f: 783.99, d: 1.1 }, // G5
  { f: 659.25, d: 1.4 }, // E5
  { f: 587.33, d: 1.2 }, // D5
  { f: 523.25, d: 2.2 }, // C5
]

function createAmbientSynth(volume) {
  let ctx = null
  let master = null
  let timer = null
  let step = 0
  let running = false

  const pluck = (freq, dur, gainMul = 1) => {
    if (!ctx || !master) return
    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const overtone = ctx.createOscillator()
    const env = ctx.createGain()

    osc.type = 'sine'
    osc.frequency.setValueAtTime(freq, now)
    overtone.type = 'triangle'
    overtone.frequency.setValueAtTime(freq * 2, now)

    const overGain = ctx.createGain()
    overGain.gain.setValueAtTime(0.12, now)

    env.gain.setValueAtTime(0.0001, now)
    env.gain.exponentialRampToValueAtTime(0.24 * gainMul, now + 0.04)
    env.gain.exponentialRampToValueAtTime(0.0001, now + dur * 1.45)

    osc.connect(env)
    overtone.connect(overGain)
    overGain.connect(env)
    env.connect(master)

    osc.start(now)
    overtone.start(now)
    osc.stop(now + dur * 1.55)
    overtone.stop(now + dur * 1.55)
  }

  const tick = () => {
    if (!running) return
    const note = MELODY[step % MELODY.length]
    pluck(note.f, note.d, 1)
    if (step % 4 === 0) {
      pluck(note.f / 2, note.d * 1.8, 0.45)
    }
    step += 1
    timer = window.setTimeout(tick, note.d * 820)
  }

  return {
    start() {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      if (!AudioCtx) return false
      if (!ctx) {
        ctx = new AudioCtx()
        master = ctx.createGain()
        master.gain.value = Math.min(0.6, Math.max(0.05, volume * 0.55))
        master.connect(ctx.destination)
      }
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {})
      }
      if (!running) {
        running = true
        tick()
      }
      return true
    },
    stop() {
      running = false
      if (timer) {
        window.clearTimeout(timer)
        timer = null
      }
    },
    destroy() {
      this.stop()
      if (ctx) {
        ctx.close().catch(() => {})
        ctx = null
      }
    },
  }
}

export function useAudioPlayer({ src = '', tracks = [], volume = 0.3 }) {
  const playlist = tracks.length ? tracks : src ? [{ title: 'Wedding Music', src }] : []
  const [isPlaying, setIsPlaying] = useState(false)
  const [trackIndex, setTrackIndex] = useState(0)
  const audiosRef = useRef([])
  const synthRef = useRef(null)
  const useSynthRef = useRef(playlist.length === 0)
  const trackIndexRef = useRef(0)

  // Pre-create & pre-buffer every track in the playlist so switching songs is instantaneous (0ms lag)
  useEffect(() => {
    if (playlist.length > 0) {
      const instances = playlist.map((item, idx) => {
        const a = new Audio(item.src)
        a.loop = playlist.length === 1
        a.preload = 'auto'
        a.volume = volume
        a.load()

        const onEnded = () => {
          if (instances.length <= 1) return
          const next = (idx + 1) % instances.length
          trackIndexRef.current = next
          setTrackIndex(next)
          const nextAudio = instances[next]
          nextAudio.currentTime = 0
          nextAudio.play().catch(() => {})
        }
        a.addEventListener('ended', onEnded)
        a._onEnded = onEnded
        return a
      })

      audiosRef.current = instances
      useSynthRef.current = false

      return () => {
        instances.forEach((a) => {
          if (a._onEnded) a.removeEventListener('ended', a._onEnded)
          a.pause()
        })
        audiosRef.current = []
      }
    }

    useSynthRef.current = true
    return () => {
      if (synthRef.current) {
        synthRef.current.destroy()
        synthRef.current = null
      }
    }
  }, [volume, playlist.length])

  const play = useCallback(async () => {
    const current = audiosRef.current[trackIndexRef.current]
    if (!useSynthRef.current && current) {
      try {
        await current.play()
        setIsPlaying(true)
        return
      } catch {
        useSynthRef.current = true
      }
    }
    if (!synthRef.current) {
      synthRef.current = createAmbientSynth(volume)
    }
    if (synthRef.current.start()) {
      setIsPlaying(true)
    }
  }, [volume])

  const pause = useCallback(() => {
    audiosRef.current.forEach((a) => a.pause())
    if (synthRef.current) synthRef.current.stop()
    setIsPlaying(false)
  }, [])

  const toggle = useCallback(() => {
    if (isPlaying) pause()
    else play()
  }, [isPlaying, play, pause])

  const nextTrack = useCallback(async () => {
    const list = audiosRef.current
    if (list.length <= 1) return

    if (synthRef.current) synthRef.current.stop()
    useSynthRef.current = false

    const prev = list[trackIndexRef.current]
    if (prev) {
      prev.pause()
      prev.currentTime = 0
    }

    const next = (trackIndexRef.current + 1) % list.length
    trackIndexRef.current = next
    setTrackIndex(next)

    const nextAudio = list[next]
    nextAudio.volume = volume
    nextAudio.currentTime = 0
    try {
      await nextAudio.play()
      setIsPlaying(true)
    } catch {
      setIsPlaying(false)
    }
  }, [volume])

  return {
    isPlaying,
    play,
    pause,
    toggle,
    nextTrack,
    hasPlaylist: playlist.length > 1,
    currentTrack: playlist[trackIndex] || null,
  }
}