"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";

type BlipKind = "click" | "confirm" | "success";

type SoundContextValue = {
  /** Whether the player has clicked past the boot/title screen. */
  booted: boolean;
  enter: () => void;
  muted: boolean;
  toggleMute: () => void;
  playBlip: (kind?: BlipKind) => void;
};

const SoundContext = createContext<SoundContextValue | null>(null);
const MUTE_KEY = "havin-portfolio-muted";
const BOOTED_KEY = "havin-portfolio-booted";

export function SoundProvider({ children }: { children: ReactNode }) {
  const [booted, setBooted] = useState(false);
  const [muted, setMuted] = useState(false);
  const bgmRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setMuted(localStorage.getItem(MUTE_KEY) === "1");
      // Returning to the site within the same tab session skips the boot screen.
      if (sessionStorage.getItem(BOOTED_KEY) === "1") setBooted(true);
    } catch {
      // ignore
    }

    const audio = new Audio("/audio/bgm-celtic-atmosphere.mp3");
    audio.preload = "none";
    audio.loop = true;
    audio.volume = 0.18;
    bgmRef.current = audio;
    return () => {
      audio.pause();
    };
  }, []);

  const getCtx = useCallback(() => {
    if (!audioCtxRef.current) {
      const Ctor = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      audioCtxRef.current = new Ctor();
    }
    if (audioCtxRef.current.state === "suspended") void audioCtxRef.current.resume();
    return audioCtxRef.current;
  }, []);

  const playBlip = useCallback(
    (kind: BlipKind = "click") => {
      if (muted) return;
      try {
        const ctx = getCtx();
        const notes: Record<BlipKind, number[]> = {
          click: [660],
          confirm: [523, 784],
          success: [523, 659, 784, 1046],
        };
        notes[kind].forEach((freq, i) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "square";
          osc.frequency.value = freq;
          const start = ctx.currentTime + i * 0.08;
          gain.gain.setValueAtTime(0.06, start);
          gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.12);
          osc.connect(gain).connect(ctx.destination);
          osc.start(start);
          osc.stop(start + 0.13);
        });
      } catch {
        // Web Audio unavailable — fail silently, SFX is a nice-to-have.
      }
    },
    [muted, getCtx]
  );

  const enter = useCallback(() => {
    setBooted(true);
    try {
      sessionStorage.setItem(BOOTED_KEY, "1");
    } catch {
      // ignore
    }
    playBlip("confirm");
    if (!muted) void bgmRef.current?.play().catch(() => {});
  }, [muted, playBlip]);

  const toggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(MUTE_KEY, next ? "1" : "0");
      } catch {
        // ignore
      }
      if (next) {
        bgmRef.current?.pause();
      } else if (booted) {
        void bgmRef.current?.play().catch(() => {});
      }
      return next;
    });
  }, [booted]);

  return (
    <SoundContext.Provider value={{ booted, enter, muted, toggleMute, playBlip }}>
      {children}
    </SoundContext.Provider>
  );
}

export function useSound() {
  const ctx = useContext(SoundContext);
  if (!ctx) throw new Error("useSound must be used within SoundProvider");
  return ctx;
}
