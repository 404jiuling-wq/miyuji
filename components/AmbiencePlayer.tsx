"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

export function AmbiencePlayer() {
  const contextRef = useRef<AudioContext | null>(null);
  const rainGainRef = useRef<GainNode | null>(null);
  const musicGainRef = useRef<GainNode | null>(null);
  const rainNoiseRef = useRef<AudioBufferSourceNode | null>(null);
  const rainHighRef = useRef<BiquadFilterNode | null>(null);
  const rainLowRef = useRef<BiquadFilterNode | null>(null);
  const graphBuiltRef = useRef(false);
  // Start "locked" by default; browsers often block autoplay.
  // If unlocking works automatically, this will be turned off quickly.
  const [needsUserTap, setNeedsUserTap] = useState(true);

  // Soft audio visualization (music + rain) at the bottom of the page.
  const analyserRef = useRef<AnalyserNode | null>(null);
  const frequencyDataRef = useRef<Uint8Array | null>(null);
  const timeDataRef = useRef<Uint8Array | null>(null);

  // Real music tracks (place your licensed files in /public/audio).
  const canonAudioRef = useRef<HTMLAudioElement | null>(null);
  const sakuraAudioRef = useRef<HTMLAudioElement | null>(null);
  const canonSourceRef = useRef<MediaElementAudioSourceNode | null>(null);
  const sakuraSourceRef = useRef<MediaElementAudioSourceNode | null>(null);
  const canonGainRef = useRef<GainNode | null>(null);
  const sakuraGainRef = useRef<GainNode | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);

  // Fallback synth (in case mp3 files are missing or blocked).
  const synthStopRef = useRef<(() => void) | null>(null);
  const synthStartedRef = useRef(false);

  const audioUrls = useMemo(
    () => ({
      canon: "/audio/canon.mp3",
      sakura: "/audio/sakura-tears.mp3"
    }),
    []
  );

  const startSynthFallback = (ctx: AudioContext) => {
    if (synthStartedRef.current) return;
    const canonGain = canonGainRef.current;
    const sakuraGain = sakuraGainRef.current;
    if (!canonGain || !sakuraGain) return;

    synthStartedRef.current = true;

    const mkPad = (target: GainNode, preset: { baseHz: number; detune: number; filterHz: number; wobbleHz: number }) => {
      const oscA = ctx.createOscillator();
      oscA.type = "triangle";
      oscA.frequency.value = preset.baseHz;
      oscA.detune.value = preset.detune;

      const oscB = ctx.createOscillator();
      oscB.type = "sine";
      oscB.frequency.value = preset.baseHz * 2;
      oscB.detune.value = preset.detune * 0.6;

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = preset.filterHz;
      filter.Q.value = 0.75;

      const amp = ctx.createGain();
      amp.gain.value = 0.018;

      const lfo = ctx.createOscillator();
      lfo.type = "sine";
      lfo.frequency.value = preset.wobbleHz;

      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 0.02;

      lfo.connect(lfoGain);
      lfoGain.connect(amp.gain);

      oscA.connect(filter);
      oscB.connect(filter);
      filter.connect(amp);
      amp.connect(target);

      oscA.start();
      oscB.start();
      lfo.start();

      return { oscA, oscB, lfo, filter, amp };
    };

    // Two distinct pads (day vs night) so crossfade is obvious.
    const day = mkPad(canonGain, { baseHz: 220, detune: 7, filterHz: 1500, wobbleHz: 0.22 });
    const night = mkPad(sakuraGain, { baseHz: 246.94, detune: -9, filterHz: 1850, wobbleHz: 0.27 });

    // Gentle rhythmic pulses so you can perceive "music" clearly.
    const bpm = 92;
    const beatSec = 60 / bpm;
    let nextAt = ctx.currentTime + 0.12;

    const pulse = (t: number, node: { amp: GainNode; filter: BiquadFilterNode }, peak: number) => {
      node.amp.gain.cancelScheduledValues(t);
      node.amp.gain.setValueAtTime(0.014, t);
      node.amp.gain.linearRampToValueAtTime(peak, t + 0.012);
      node.amp.gain.exponentialRampToValueAtTime(0.018, t + beatSec * 0.32);
      node.filter.frequency.setTargetAtTime(1100 + Math.random() * 700, t, 0.02);
    };

    const interval = window.setInterval(() => {
      const now = ctx.currentTime;
      while (nextAt < now + 0.18) {
        pulse(nextAt, { amp: day.amp, filter: day.filter }, 0.085);
        pulse(nextAt, { amp: night.amp, filter: night.filter }, 0.095);
        nextAt += beatSec;
      }
    }, 120);

    synthStopRef.current = () => {
      window.clearInterval(interval);
      try {
        day.oscA.stop();
        day.oscB.stop();
        day.lfo.stop();
        night.oscA.stop();
        night.oscB.stop();
        night.lfo.stop();
      } catch {
        // noop
      }
    };
  };

  const createNoiseBuffer = (ctx: AudioContext) => {
    const frameCount = Math.max(1, Math.floor(ctx.sampleRate * 2));
    const buffer = ctx.createBuffer(1, frameCount, ctx.sampleRate);
    const channelData = buffer.getChannelData(0);
    for (let i = 0; i < frameCount; i += 1) {
      channelData[i] = Math.random() * 2 - 1;
    }
    return buffer;
  };

  const lerp = (from: number, to: number, mix: number) => from + (to - from) * mix;

  const smoothstep = (edge0: number, edge1: number, value: number) => {
    const x = Math.min(1, Math.max(0, (value - edge0) / (edge1 - edge0)));
    return x * x * (3 - 2 * x);
  };

  const getStyleMix = () => {
    const now = new Date();
    const hour = now.getHours() + now.getMinutes() / 60;
    // 0 -> healing (daytime), 1 -> ethereal (nighttime)
    // Afternoon starts moving toward night; post-midnight slowly returns to daytime.
    if (hour >= 15 && hour < 23) return smoothstep(15, 23, hour);
    if (hour >= 23 || hour < 2) return 1;
    if (hour >= 2 && hour < 9) return 1 - smoothstep(2, 9, hour);
    return 0;
  };

  const getTimeTheme = () => {
    const hour = new Date().getHours();
    if (hour >= 6 && hour < 17) return "day";
    if (hour >= 17 && hour < 20) return "dusk";
    return "night";
  };

  const applyAdaptiveTheme = (smoothSeconds = 4.6) => {
    const ctx = contextRef.current;
    const theme = getTimeTheme();
    const styleMix = getStyleMix();
    document.documentElement.setAttribute("data-time-theme", theme);

    if (!ctx || !musicGainRef.current || !rainGainRef.current) return;

    const now = ctx.currentTime;
    // Keep the day/night music transition, but make rain gentler ("spring drizzle").
    // Music volume is intentionally boosted so it stays audible on mobile/CI environments.
    const healingStyle = { music: 0.36, rain: 0.036, lowPass: 1460, highPass: 72 };
    const etherealStyle = { music: 0.55, rain: 0.024, lowPass: 2380, highPass: 148 };
    const targets = {
      music: lerp(healingStyle.music, etherealStyle.music, styleMix),
      rain: lerp(healingStyle.rain, etherealStyle.rain, styleMix),
      lowPass: lerp(healingStyle.lowPass, etherealStyle.lowPass, styleMix),
      highPass: lerp(healingStyle.highPass, etherealStyle.highPass, styleMix)
    };
    const visibilityFactor = document.hidden ? 0.16 : 1;

    musicGainRef.current.gain.setTargetAtTime(targets.music * visibilityFactor, now, smoothSeconds);
    rainGainRef.current.gain.setTargetAtTime(targets.rain * visibilityFactor, now, smoothSeconds);
    rainLowRef.current?.frequency.setTargetAtTime(targets.lowPass, now, smoothSeconds);
    rainHighRef.current?.frequency.setTargetAtTime(targets.highPass, now, smoothSeconds);

    // Crossfade between real tracks: day -> Canon, night -> Sakura Tears.
    if (canonGainRef.current && sakuraGainRef.current) {
      const canonMix = (1 - styleMix) * visibilityFactor;
      const sakuraMix = styleMix * visibilityFactor;
      canonGainRef.current.gain.setTargetAtTime(canonMix, now, smoothSeconds);
      sakuraGainRef.current.gain.setTargetAtTime(sakuraMix, now, smoothSeconds);
    }
  };

  const startEngine = async (): Promise<boolean> => {
    const ctx = contextRef.current ?? new AudioContext();
    contextRef.current = ctx;
    if (ctx.state === "suspended") await ctx.resume();

    if (!graphBuiltRef.current) {
      // Route everything through a master gain -> analyser -> destination chain
      // so the visualization reflects both background music and rain.
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 2048;
      analyser.smoothingTimeConstant = 0.86;

      const masterGain = ctx.createGain();
      masterGain.gain.value = 1;
      masterGainRef.current = masterGain;

      masterGain.connect(analyser);
      analyser.connect(ctx.destination);

      const rainGain = ctx.createGain();
      rainGain.gain.value = 0;

      const musicGain = ctx.createGain();
      musicGain.gain.value = 0;

      const lowPass = ctx.createBiquadFilter();
      lowPass.type = "lowpass";
      lowPass.frequency.value = 2100;
      lowPass.Q.value = 0.55;

      const highPass = ctx.createBiquadFilter();
      highPass.type = "highpass";
      highPass.frequency.value = 105;
      highPass.Q.value = 0.55;

      const rainCompressor = ctx.createDynamicsCompressor();
      rainCompressor.threshold.value = -33;
      rainCompressor.knee.value = 22;
      rainCompressor.ratio.value = 2.0;
      rainCompressor.attack.value = 0.03;
      rainCompressor.release.value = 0.4;

      const noise = ctx.createBufferSource();
      noise.buffer = createNoiseBuffer(ctx);
      noise.loop = true;

      noise.connect(highPass);
      highPass.connect(lowPass);
      lowPass.connect(rainCompressor);
      rainCompressor.connect(rainGain);
      rainGain.connect(masterGain);
      noise.start();

      // Real music tracks (must be provided by you under /public/audio).
      const canonEl = new Audio(audioUrls.canon);
      canonEl.loop = true;
      canonEl.preload = "auto";
      canonEl.crossOrigin = "anonymous";
      canonAudioRef.current = canonEl;

      const sakuraEl = new Audio(audioUrls.sakura);
      sakuraEl.loop = true;
      sakuraEl.preload = "auto";
      sakuraEl.crossOrigin = "anonymous";
      sakuraAudioRef.current = sakuraEl;

      const canonGain = ctx.createGain();
      const sakuraGain = ctx.createGain();
      canonGain.gain.value = 1;
      sakuraGain.gain.value = 0;
      canonGainRef.current = canonGain;
      sakuraGainRef.current = sakuraGain;

      const canonSource = ctx.createMediaElementSource(canonEl);
      const sakuraSource = ctx.createMediaElementSource(sakuraEl);
      canonSourceRef.current = canonSource;
      sakuraSourceRef.current = sakuraSource;

      canonSource.connect(canonGain);
      sakuraSource.connect(sakuraGain);
      canonGain.connect(musicGain);
      sakuraGain.connect(musicGain);

      const dry = ctx.createGain();
      dry.gain.value = 1;
      const wet = ctx.createGain();
      wet.gain.value = 0.2;
      const delay = ctx.createDelay(0.6);
      delay.delayTime.value = 0.2;
      const feedback = ctx.createGain();
      feedback.gain.value = 0.13;

      musicGain.connect(dry);
      dry.connect(masterGain);

      musicGain.connect(delay);
      delay.connect(wet);
      wet.connect(masterGain);

      delay.connect(feedback);
      feedback.connect(delay);

      analyserRef.current = analyser;
      frequencyDataRef.current = new Uint8Array(analyser.frequencyBinCount);
      timeDataRef.current = new Uint8Array(analyser.fftSize);

      rainGainRef.current = rainGain;
      musicGainRef.current = musicGain;
      rainNoiseRef.current = noise;
      rainHighRef.current = highPass;
      rainLowRef.current = lowPass;
      graphBuiltRef.current = true;
    }
    applyAdaptiveTheme(3.6);
    if (ctx.state === "running") {
      const canonOk = await canonAudioRef.current
        ?.play()
        .then(() => true)
        .catch(() => false);
      const sakuraOk = await sakuraAudioRef.current
        ?.play()
        .then(() => true)
        .catch(() => false);

      // If mp3 is missing/blocked, synth fallback guarantees you can hear music.
      if (!canonOk && !sakuraOk) startSynthFallback(ctx);
    }
    return ctx.state === "running";
  };

  const tryResumeOnly = useCallback(async (): Promise<boolean> => {
    const ctx = contextRef.current;
    if (!ctx) return false;
    if (ctx.state === "suspended") await ctx.resume();
    applyAdaptiveTheme(2.4);
    return ctx.state === "running";
  }, []);

  const handleUnlockClick = () => {
    void (async () => {
      try {
        const ok = await startEngine();
        setNeedsUserTap(!ok);
      } catch {
        setNeedsUserTap(true);
      }
    })();
  };

  useEffect(() => {
    applyAdaptiveTheme(0.1);
    const tryStartAudio = async () => {
      try {
        const ok = await startEngine();
        setNeedsUserTap(!ok);
      } catch {
        setNeedsUserTap(true);
      }
    };

    void tryStartAudio();
    const handleUserGestureUnlock = () => {
      void (async () => {
        try {
          const ok = graphBuiltRef.current ? await tryResumeOnly() : await startEngine();
          if (ok) setNeedsUserTap(false);
        } catch {
          setNeedsUserTap(true);
        }
      })();
    };
    const timer = window.setInterval(() => applyAdaptiveTheme(8), 20_000);
    const handleVisibility = () => applyAdaptiveTheme(2.4);
    const handleLifecycleRetry = () => {
      void (async () => {
        const ok = graphBuiltRef.current ? await tryResumeOnly() : await startEngine();
        if (ok) setNeedsUserTap(false);
      })();
    };
    document.addEventListener("visibilitychange", handleVisibility);
    document.addEventListener("pointerdown", handleUserGestureUnlock, { passive: true });
    document.addEventListener("mousedown", handleUserGestureUnlock, { passive: true });
    document.addEventListener("click", handleUserGestureUnlock, { passive: true });
    document.addEventListener("keydown", handleUserGestureUnlock);
    document.addEventListener("touchstart", handleUserGestureUnlock, { passive: true });
    window.addEventListener("pageshow", handleLifecycleRetry);
    window.addEventListener("focus", handleLifecycleRetry);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibility);
      document.removeEventListener("pointerdown", handleUserGestureUnlock);
      document.removeEventListener("mousedown", handleUserGestureUnlock);
      document.removeEventListener("click", handleUserGestureUnlock);
      document.removeEventListener("keydown", handleUserGestureUnlock);
      document.removeEventListener("touchstart", handleUserGestureUnlock);
      window.removeEventListener("pageshow", handleLifecycleRetry);
      window.removeEventListener("focus", handleLifecycleRetry);
      window.clearInterval(timer);
      void canonAudioRef.current?.pause();
      void sakuraAudioRef.current?.pause();
      canonAudioRef.current = null;
      sakuraAudioRef.current = null;
      canonSourceRef.current = null;
      sakuraSourceRef.current = null;
      canonGainRef.current = null;
      sakuraGainRef.current = null;
      masterGainRef.current = null;
      if (rainNoiseRef.current) {
        try {
          rainNoiseRef.current.stop();
        } catch {
          // noop
        }
      }
      if (synthStopRef.current) {
        try {
          synthStopRef.current();
        } catch {
          // noop
        }
      }
      synthStopRef.current = null;
      synthStartedRef.current = false;
      graphBuiltRef.current = false;
      analyserRef.current = null;
      frequencyDataRef.current = null;
      timeDataRef.current = null;
      if (contextRef.current) contextRef.current.close();
      contextRef.current = null;
    };
  }, [tryResumeOnly]);

  // Bottom visual removed.

  return (
    <>
      {needsUserTap && (
        <button
          type="button"
          className="sound-unlock-btn"
          onClick={handleUnlockClick}
          aria-label="开启背景音乐与雨声：浏览器要求先点击一次"
        >
          开启背景音乐与雨声
        </button>
      )}
    </>
  );
}
