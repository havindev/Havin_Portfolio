"use client";

import { PixelSoundIcon } from "@/components/pixel-icons";
import { useLocale } from "@/components/locale-context";
import { useSound } from "@/components/sound-context";

export function BootScreen({ name }: { name: string }) {
  const { booted, enter, muted, toggleMute } = useSound();
  const { locale, t } = useLocale();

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
        <p className="font-mono mt-3 text-xs text-muted sm:text-sm">{locale === "vi" ? "Từ ý tưởng đến trải nghiệm chơi" : "From ideas to playable experiences"}</p>

        <button
          onClick={() => enter()}
          autoFocus
          className="pixel-btn font-pixel mx-auto mt-12 block start-pulse bg-accent-design px-6 py-3 text-sm text-ink"
        >
          {t.pressStart}
        </button>

        <button
          onClick={toggleMute}
          aria-label={locale === "vi" ? (muted ? "Bật âm thanh" : "Tắt âm thanh") : (muted ? "Enable sound" : "Mute sound")}
          title={locale === "vi" ? (muted ? "Bật âm thanh" : "Tắt âm thanh") : (muted ? "Enable sound" : "Mute sound")}
          aria-pressed={!muted}
          className="pixel-btn mx-auto mt-5 flex h-11 w-11 items-center justify-center bg-surface text-muted hover:text-accent"
        >
          <PixelSoundIcon muted={muted} size={16} />
        </button>

        <p className="font-mono mt-6 text-[10px] text-muted">{locale === "vi" ? `Âm thanh ${muted ? "TẮT" : "BẬT"} — bấm để bắt đầu` : `Sound ${muted ? "OFF" : "ON"} — click to begin`}</p>
      </div>
    </div>
  );
}

