"use client";
import { createContext, useContext, useEffect, useSyncExternalStore, type ReactNode } from "react";
const MotionContext = createContext({ reduced: false, toggle: () => {} });
function subscribe(listener: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", listener);
  window.addEventListener("storage", listener);
  window.addEventListener("portfolio-motion-change", listener);
  return () => { media.removeEventListener("change", listener); window.removeEventListener("storage", listener); window.removeEventListener("portfolio-motion-change", listener); };
}
function snapshot() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
  try { return localStorage.getItem("havin-reduced-motion") === "1"; } catch { return memoryPreference; }
}
let memoryPreference = false;
function getPreference() { return snapshot(); }
export function MotionProvider({ children }: { children: ReactNode }) {
  const reduced = useSyncExternalStore(subscribe, getPreference, () => false);
  useEffect(() => { document.documentElement.dataset.motion = reduced ? "reduced" : "full"; }, [reduced]);
  function toggle() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    memoryPreference = !reduced;
    try { localStorage.setItem("havin-reduced-motion", memoryPreference ? "1" : "0"); } catch {}
    window.dispatchEvent(new Event("portfolio-motion-change"));
  }
  return <MotionContext.Provider value={{ reduced, toggle }}>{children}</MotionContext.Provider>;
}
export function useMotionPreference() { return useContext(MotionContext); }
