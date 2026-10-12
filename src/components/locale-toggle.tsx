"use client";

import { useLocale } from "@/components/locale-context";
import clsx from "clsx";

export function LocaleToggle({ className }: { className?: string }) {
  const { locale, setLocale } = useLocale();

  return (
    <div
      className={clsx("font-pixel inline-flex items-center gap-1 text-[10px]", className)}
      role="tablist"
      aria-label="Chọn ngôn ngữ / Choose language"
    >
      {(["vi", "en"] as const).map((l) => (
        <button
          key={l}
          role="tab"
          aria-selected={locale === l}
          onClick={() => setLocale(l)}
          className={clsx(
            "pixel-btn px-2 py-1.5 uppercase transition-colors",
            locale === l ? "bg-foreground text-background" : "bg-surface text-muted hover:text-foreground"
          )}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
