"use client";
import { useEffect, useRef, useState } from "react";
import { useLocale } from "./locale-context";
import { useMotionPreference } from "./motion-context";
export function PageControls() {
  const bar = useRef<HTMLDivElement>(null);
  const [showTop, setShowTop] = useState(false);
  const { locale } = useLocale();
  const { reduced, toggle } = useMotionPreference();
  const vi = locale === "vi";
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0})`;
      setShowTop(scrollY > 500);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule); };
  }, []);
  return <>
    <div ref={bar} className="reading-progress" aria-hidden="true" />
    <button type="button" onClick={toggle} aria-pressed={reduced} title={vi ? "Giảm hiệu ứng (tôn trọng cài đặt hệ thống)" : "Reduce motion (respects system settings)"} className="pixel-btn motion-control fixed bottom-5 right-20 z-40 bg-surface px-3 py-2 text-[10px] text-muted">{vi ? "Hiệu ứng" : "Motion"}: {reduced ? (vi ? "Nhẹ" : "Low") : (vi ? "Đầy đủ" : "Full")}</button>
    {showTop && <button type="button" onClick={() => { document.getElementById("top")?.scrollIntoView({ behavior: reduced ? "instant" : "smooth" }); const heading = document.querySelector<HTMLElement>("#top h1"); heading?.focus({ preventScroll: true }); }} aria-label={vi ? "Về đầu trang" : "Back to top"} title={vi ? "Về đầu trang" : "Back to top"} className="pixel-btn fixed bottom-20 right-5 z-40 h-11 w-11 bg-surface text-accent">↑</button>}
  </>;
}
