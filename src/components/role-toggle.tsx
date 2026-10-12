"use client";

import { useRole } from "@/components/role-context";
import clsx from "clsx";

export function RoleToggle({ className }: { className?: string }) {
  const { role, setRole } = useRole();

  return (
    <div
      className={clsx("font-pixel inline-flex items-center gap-1.5 text-[10px] sm:text-xs", className)}
      role="tablist"
      aria-label="Chọn góc nhìn portfolio"
    >
      {(
        [
          { key: "design", label: "DESIGNER", icon: "🎨" },
          { key: "dev", label: "DEVELOPER", icon: "⚙" },
        ] as const
      ).map((opt) => (
        <button
          key={opt.key}
          role="tab"
          aria-selected={role === opt.key}
          onClick={() => setRole(opt.key)}
          className={clsx(
            "pixel-btn inline-flex items-center gap-1.5 px-2.5 py-1.5 transition-colors sm:px-3",
            role === opt.key ? "bg-accent text-ink" : "bg-surface text-muted hover:text-foreground"
          )}
        >
          <span aria-hidden>{opt.icon}</span>
          {opt.label}
        </button>
      ))}
    </div>
  );
}
