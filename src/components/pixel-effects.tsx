"use client";
import { useMotionPreference } from "./motion-context";

import { useEffect, useRef } from "react";

export function PixelEffects() {
  const { reduced } = useMotionPreference();
  const layer = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (reduced) return;
    const media = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let dispose: (() => void) | undefined;
    const sync = () => {
      dispose?.();
      if (!media.matches || !layer.current) return;
      const root = layer.current;
      let active: HTMLElement | null = null;
      let lastDust = 0;
      const reset = () => { active?.style.removeProperty("translate"); active = null; };
      const dust = (x: number, y: number, burst: boolean) => {
        for (let i = 0; i < (burst ? 6 : 1); i++) {
          if (root.childElementCount >= 24) root.firstElementChild?.remove();
          const p = document.createElement("span");
          p.className = "pixel-dust";
          p.style.left = `${Math.round(x / 2) * 2}px`;
          p.style.top = `${Math.round(y / 2) * 2}px`;
          const angle = i / 12 * Math.PI * 2;
          const radius = 18 + Math.random() * 26;
          p.style.setProperty("--dust-x", `${burst ? Math.round(Math.cos(angle) * radius) : Math.round(Math.random() * 12 - 6)}px`);
          p.style.setProperty("--dust-y", `${burst ? Math.round(Math.sin(angle) * radius) : 18}px`);
          p.style.background = i % 3 === 0 ? "#ffd166" : "var(--accent)";
          p.addEventListener("animationend", () => p.remove(), { once: true });
          root.appendChild(p);
        }
      };
      const move = (event: PointerEvent) => {
        if (event.pointerType !== "mouse") { reset(); return; }
        if (event.target instanceof Element && event.target.closest("#top") && performance.now() - lastDust > 140) {
          dust(event.clientX, event.clientY, false);
          lastDust = performance.now();
        }
        const button = event.target instanceof Element ? event.target.closest<HTMLElement>(".magnetic-cta:not(:disabled)") : null;
        if (button !== active) { reset(); active = button; }
        if (active) {
          active.style.removeProperty("translate");
          const box = active.getBoundingClientRect();
          const x = Math.round(Math.max(-5, Math.min(5, (event.clientX - box.left - box.width / 2) * 0.12)));
          const y = Math.round(Math.max(-5, Math.min(5, (event.clientY - box.top - box.height / 2) * 0.12)));
          active.style.translate = `${x}px ${y}px`;
        }
      };
      const click = (event: MouseEvent) => {
        if (event.detail === 0 || (event instanceof PointerEvent && event.pointerType !== "mouse")) return;
        if (event.target instanceof Element && event.target.closest(".pixel-btn, .project-cover")) dust(event.clientX, event.clientY, true);
      };
      const clear = () => { reset(); root.replaceChildren(); };
      document.addEventListener("pointermove", move, { passive: true });
      document.addEventListener("click", click);
      document.addEventListener("pointerleave", clear);
      document.addEventListener("visibilitychange", clear);
      window.addEventListener("blur", clear);
      window.addEventListener("scroll", reset, { passive: true });
      dispose = () => {
        clear();
        document.removeEventListener("pointermove", move);
        document.removeEventListener("click", click);
        document.removeEventListener("pointerleave", clear);
        document.removeEventListener("visibilitychange", clear);
        window.removeEventListener("blur", clear);
        window.removeEventListener("scroll", reset);
      };
    };
    sync();
    media.addEventListener("change", sync);
    return () => { dispose?.(); media.removeEventListener("change", sync); };
  }, [reduced]);
  return <div ref={layer} className="pixel-effects" aria-hidden="true" />;
}
