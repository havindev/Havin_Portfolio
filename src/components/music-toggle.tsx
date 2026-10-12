"use client";

import Image from "next/image";
import { useSound } from "@/components/sound-context";

export function MusicToggle() {
  const { muted, toggleMute, booted } = useSound();

  if (!booted) return null;

  return (
    <button
      onClick={toggleMute}
      aria-label={muted ? "Bật nhạc nền" : "Tắt nhạc nền"}
      aria-pressed={!muted}
      className="pixel-btn fixed bottom-5 right-5 z-40 flex h-11 w-11 items-center justify-center bg-surface"
    >
      <Image
        src={muted ? "/icons/volume-off.png" : "/icons/volume-on.png"}
        alt=""
        width={22}
        height={22}
      />
    </button>
  );
}
