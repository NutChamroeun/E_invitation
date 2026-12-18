import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Pre-creates and pre-buffers (`preload = 'auto'`, `.load()`) an HTMLAudioElement
 * per track so first-tap playback and Next-Song switching happen at 0ms latency.
 */
export function useAudioPlayer(tracks = [], defaultVolume = 0.3) {
  const audioPoolRef = useRef([]);
  const activeIdxRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !tracks.length) return undefined;

    const pool = tracks.map((track, idx) => {
      const audio = new Audio(track.src);
      audio.preload = 'auto';
      audio.volume = defaultVolume;
      audio.loop = tracks.length === 1;
      try {
        audio.load();
      } catch {
        // Ignore eager load warning in restricted environments
      }
      audio.dataset.trackIndex = String(idx);
      return audio;
    });

    const handleEnded = (idx) => {
      if (tracks.length <= 1) return;
      const nextIdx = (idx + 1) % pool.length;
      activeIdxRef.current = nextIdx;
      setActiveIndex(nextIdx);
      const nextAudio = pool[nextIdx];
      if (nextAudio) {
        nextAudio.volume = defaultVolume;
        nextAudio.currentTime = 0;
        nextAudio
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
    };

    const listeners = pool.map((audio, idx) => {
      const onEnded = () => handleEnded(idx);
      const onPlay = () => {
        if (activeIdxRef.current === idx) setIsPlaying(true);
      };
      const onPause = () => {
        if (activeIdxRef.current === idx && audio.paused) setIsPlaying(false);
      };
      audio.addEventListener('ended', onEnded);
      audio.addEventListener('play', onPlay);
      audio.addEventListener('pause', onPause);
      return { audio, onEnded, onPlay, onPause };
    });

    audioPoolRef.current = pool;

    return () => {
      listeners.forEach(({ audio, onEnded, onPlay, onPause }) => {
        audio.pause();
        audio.removeEventListener('ended', onEnded);
        audio.removeEventListener('play', onPlay);
        audio.removeEventListener('pause', onPause);
      });
      audioPoolRef.current = [];
    };
  }, [tracks, defaultVolume]);

  const startAudio = useCallback(() => {
    const pool = audioPoolRef.current;
    if (!pool.length) return;
    const current = pool[activeIdxRef.current] || pool[0];
    if (!current) return;
    current.volume = defaultVolume;
    const playPromise = current.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }, [defaultVolume]);

  const toggleAudio = useCallback(() => {
    const pool = audioPoolRef.current;
    if (!pool.length) return;
    const current = pool[activeIdxRef.current] || pool[0];
    if (!current) return;

    if (current.paused) {
      current.volume = defaultVolume;
      current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      current.pause();
      setIsPlaying(false);
    }
  }, [defaultVolume]);

  const nextTrack = useCallback(() => {
    const pool = audioPoolRef.current;
    if (pool.length <= 1) return;
    const prevIdx = activeIdxRef.current;
    const prevAudio = pool[prevIdx];
    if (prevAudio) {
      prevAudio.pause();
      prevAudio.currentTime = 0;
    }

    const nextIdx = (prevIdx + 1) % pool.length;
    activeIdxRef.current = nextIdx;
    setActiveIndex(nextIdx);

    const nextAudio = pool[nextIdx];
    if (nextAudio) {
      nextAudio.volume = defaultVolume;
      nextAudio.currentTime = 0;
      nextAudio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }, [defaultVolume]);

  return {
    isPlaying,
    activeIndex,
    currentTrack: tracks[activeIndex] || tracks[0] || null,
    hasMultipleTracks: tracks.length > 1,
    startAudio,
    toggleAudio,
    nextTrack,
  };
}