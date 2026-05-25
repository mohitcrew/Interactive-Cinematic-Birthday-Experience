import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

const AudioContextClass = () => window.AudioContext || window.webkitAudioContext;

export function useAudioManager() {
  const ctxRef = useRef(null);
  const musicRef = useRef(null);
  const samplesRef = useRef({});
  const loopElsRef = useRef({});
  const loopTargetVolumeRef = useRef({});
  const [enabled, setEnabled] = useState(false);
  const [emotionalMode, setEmotionalMode] = useState(false);

  const ensureContext = useCallback(() => {
    const Ctx = AudioContextClass();
    if (!Ctx) return null;
    if (!ctxRef.current) ctxRef.current = new Ctx();
    if (ctxRef.current.state === 'suspended') ctxRef.current.resume();
    return ctxRef.current;
  }, []);

  const playTone = useCallback(
    ({ frequency = 420, duration = 0.08, type = 'sine', volume = 0.04, bend = 0 } = {}) => {
      if (!enabled) return;
      const ctx = ensureContext();
      if (!ctx) return;
      const oscillator = ctx.createOscillator();
      const gain = ctx.createGain();
      oscillator.type = type;
      oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);
      if (bend) oscillator.frequency.exponentialRampToValueAtTime(Math.max(40, frequency + bend), ctx.currentTime + duration);
      gain.gain.setValueAtTime(volume, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
      oscillator.connect(gain).connect(ctx.destination);
      oscillator.start();
      oscillator.stop(ctx.currentTime + duration);
    },
    [enabled, ensureContext],
  );

  const startMusic = useCallback(() => {
    const ctx = ensureContext();
    if (!ctx || musicRef.current) return;
    const gain = ctx.createGain();
    gain.gain.value = emotionalMode ? 0.018 : 0.028;
    const oscA = ctx.createOscillator();
    const oscB = ctx.createOscillator();
    oscA.type = emotionalMode ? 'sine' : 'triangle';
    oscB.type = 'sine';
    oscA.frequency.value = emotionalMode ? 196 : 98;
    oscB.frequency.value = emotionalMode ? 247 : 146.83;
    oscA.connect(gain);
    oscB.connect(gain);
    gain.connect(ctx.destination);
    oscA.start();
    oscB.start();
    musicRef.current = { oscA, oscB, gain };
  }, [emotionalMode, ensureContext]);

  const stopMusic = useCallback(() => {
    if (!musicRef.current) return;
    const { oscA, oscB, gain } = musicRef.current;
    const ctx = ctxRef.current;
    if (ctx) gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.2);
    setTimeout(() => {
      try {
        oscA.stop();
        oscB.stop();
      } catch {
        // Audio nodes can already be stopped during fast toggles.
      }
      musicRef.current = null;
    }, 230);
  }, []);

  const loadSamples = useCallback((map = {}) => {
    try {
      Object.entries(map).forEach(([key, url]) => {
        if (!url) return;
        const a = new Audio(url);
        a.preload = 'auto';
        samplesRef.current[key] = a;
      });
    } catch (e) {
      // safe noop
    }
  }, []);

  const playSample = useCallback((name, { volume = 1, force = false } = {}) => {
    if (!enabled && !force) return;
    const src = samplesRef.current[name];
    if (!src) return;
    try {
      const clone = src.cloneNode();
      clone.volume = Math.max(0, Math.min(1, volume));
      clone.play().catch(() => {});
    } catch (e) {
      // ignore play errors
    }
  }, [enabled]);

  const loopRef = useRef(null);

  const startLoop = useCallback((name, { volume = 0.6 } = {}) => {
    const src = samplesRef.current[name];
    if (!src) return;
    try {
      const loop = src.cloneNode();
      loop.loop = true;
      loop.volume = 0; // start muted and fade in when enabled
      loopElsRef.current[name] = loop;
      loopTargetVolumeRef.current[name] = Math.max(0, Math.min(1, volume));
      // start playback but keep muted until enabled
      loop.play().catch(() => {});
      if (enabled) {
        // fade to target
        fadeAudioVolume(loop, loopTargetVolumeRef.current[name], 800);
      }
    } catch (e) {
      // ignore
    }
  }, [enabled]);

  const stopLoop = useCallback(() => {
    try {
      Object.values(loopElsRef.current).forEach((el) => {
        try {
          el.pause();
          el.currentTime = 0;
        } catch {}
      });
      loopElsRef.current = {};
      loopTargetVolumeRef.current = {};
    } catch (e) {
      // ignore
    }
  }, []);

  // smooth fade helper for HTMLAudioElement volume
  const fadeAudioVolume = (el, to, duration = 600) => {
    if (!el) return;
    try {
      const from = Number(el.volume || 0);
      const steps = Math.max(6, Math.floor(duration / 50));
      const stepTime = duration / steps;
      let step = 0;
      const id = setInterval(() => {
        step += 1;
        const progress = step / steps;
        const next = from + (to - from) * progress;
        el.volume = Math.max(0, Math.min(1, next));
        if (step >= steps) {
          clearInterval(id);
          el.volume = Math.max(0, Math.min(1, to));
        }
      }, stepTime);
      return id;
    } catch (e) {
      return null;
    }
  };

  const fadeLoopTo = useCallback((name, toVolume = 0, duration = 600) => {
    const el = loopElsRef.current[name];
    if (!el) return;
    fadeAudioVolume(el, Math.max(0, Math.min(1, toVolume)), duration);
  }, []);

  const toggle = useCallback(() => {
    setEnabled((value) => !value);
  }, []);

  useEffect(() => {
    if (enabled) {
      Object.entries(loopElsRef.current).forEach(([name, el]) => {
        try {
          el.play().catch(() => {});
          const target = loopTargetVolumeRef.current[name] || 0.08;
          fadeAudioVolume(el, target, 800);
        } catch {}
      });
    } else {
      stopMusic();
      // fade out and pause loops
      Object.values(loopElsRef.current).forEach((el) => {
        try {
          fadeAudioVolume(el, 0, 500);
          setTimeout(() => {
            try {
              el.pause();
            } catch {}
          }, 600);
        } catch {}
      });
    }
    return undefined;
  }, [enabled, stopMusic]);

  useEffect(() => {
    if (!musicRef.current) return;
    musicRef.current.gain.gain.value = emotionalMode ? 0.018 : 0.028;
    musicRef.current.oscA.frequency.value = emotionalMode ? 196 : 98;
    musicRef.current.oscB.frequency.value = emotionalMode ? 247 : 146.83;
  }, [emotionalMode]);

  return useMemo(
    () => ({
      enabled,
      toggle,
      setEnabled,
      setEmotionalMode,
      loadSamples,
      playSample,
      startLoop,
      fadeLoopTo,
      startMusic,
      stopMusic,
      stopLoop,
      click: () => playTone({ frequency: 520, duration: 0.06, type: 'square', volume: 0.035, bend: 80 }),
      glitch: () => playTone({ frequency: 76, duration: 0.12, type: 'sawtooth', volume: 0.035, bend: 260 }),
      meme: () => playTone({ frequency: 290, duration: 0.16, type: 'square', volume: 0.045, bend: -130 }),
      arcade: () => playTone({ frequency: 730, duration: 0.09, type: 'triangle', volume: 0.04, bend: 160 }),
      soft: () => playTone({ frequency: 392, duration: 0.25, type: 'sine', volume: 0.025, bend: 98 }),
    }),
    [enabled, playTone, toggle],
  );
}
