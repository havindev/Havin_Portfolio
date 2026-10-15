"use client";

import { PixelSoundIcon } from "@/components/pixel-icons";
import { useLocale } from "@/components/locale-context";
import { useSound } from "@/components/sound-context";

export function MusicToggle() {
  const { muted, toggleMute, booted } = useSound();
  const { locale } = useLocale();
  if (!booted) return null;
  const label = locale === "vi" ? (muted ? "Bật âm thanh" : "Tắt âm thanh") : (muted ? "Enable sound" : "Mute sound");
  return (
    <button onClick={toggleMute} aria-label={label} title={label} aria-pressed={!muted}
      className="pixel-btn fixed bottom-5 right-5 z-40 flex h-11 w-11 items-center justify-center bg-surface text-muted hover:text-accent">
      <PixelSoundIcon muted={muted} size={16} />
    </button>
  );
}
