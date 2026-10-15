"use client";
import { useMotionPreference } from "./motion-context";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

export function Reveal({ children, delay = 0, className = "", style }: {
  children: ReactNode; delay?: number; className?: string; style?: CSSProperties;
}) {
  const { reduced } = useMotionPreference();
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = ref.current;
    const media = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!element || !("IntersectionObserver" in window)) return;
    let observer: IntersectionObserver | undefined;
    const sync = () => {
      observer?.disconnect();
      element.classList.remove("reveal-pending", "reveal-visible");
      if (reduced || !media.matches) return;
      element.classList.add("reveal-pending");
      observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("reveal-visible");
          observer?.disconnect();
        }
      }, { threshold: 0, rootMargin: "0px 0px -24px 0px" });
      observer.observe(element);
    };
    sync();
    media.addEventListener("change", sync);
    return () => { observer?.disconnect(); media.removeEventListener("change", sync); };
  }, [reduced]);
  return <div ref={ref} className={`pixel-reveal ${className}`} style={{ ...style, "--reveal-delay": `${Math.min(delay, 0.16)}s` } as CSSProperties}>{children}</div>;
}
