"use client";

import { useEffect } from "react";
import { useSound } from "@/components/sound-context";

/** Plays a tiny blip whenever any `.pixel-btn` element is clicked, site-wide. */
export function SfxBinder() {
  const { playBlip, booted } = useSound();

  useEffect(() => {
    if (!booted) return;
    function onClick(e: MouseEvent) {
      const target = e.target as HTMLElement;
      if (target.closest(".pixel-btn")) playBlip("click");
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [booted, playBlip]);

  return null;
}
