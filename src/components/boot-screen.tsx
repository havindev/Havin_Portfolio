"use client";

import { useLocale } from "@/components/locale-context";
import { useSound } from "@/components/sound-context";

export function BootScreen({ name }: { name: string }) {
  const { booted, enter } = useSound();
  const { t } = useLocale();

  if (booted) return null;

  return (
    <div className="bg-grid fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background px-6 text-center">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(circle at 50% 40%, color-mix(in srgb, var(--accent-design) 25%, transparent), transparent 60%)",
        }}
      />
      <div className="relative">
        <p className="font-mono mb-6 text-xs text-muted">{t.bootNewGame}</p>
        <h1 className="font-pixel glow-text text-2xl leading-snug sm:text-4xl">{name}</h1>
        <p className="font-mono mt-3 text-xs text-muted sm:text-sm">{t.bootSubtitle}</p>

        <button
          onClick={enter}
          autoFocus
          className="pixel-btn font-pixel mx-auto mt-12 block animate-pulse bg-accent-design px-6 py-3 text-sm text-ink"
        >
          {t.pressStart}
        </button>

        <p className="font-mono mt-6 text-[10px] text-muted">{t.bootHint}</p>
      </div>
    </div>
  );
}
