"use client";

import { useRole } from "@/components/role-context";
import clsx from "clsx";
import { useLocale } from "@/components/locale-context";
import { pick } from "@/lib/i18n";

export function RoleToggle({ className, variant = "buttons" }: { className?: string; variant?: "buttons" | "select" }) {
  const { role, setRole, roles } = useRole();
  const { locale } = useLocale();

  if (variant === "select") return (
    <label className={clsx("font-pixel flex min-w-0 items-center text-[10px]", className)}>
      <span className="sr-only">{locale === "vi" ? "Chọn role công việc" : "Choose job role"}</span>
      <select value={role} onChange={(e) => setRole(e.target.value)} className="pixel-btn min-h-11 min-w-0 max-w-[220px] bg-surface px-2 py-2 text-foreground focus:border-accent">
        {roles.map((job) => <option key={job.id} value={job.id}>{pick(job.name, job.name_en, locale)}</option>)}
      </select>
    </label>
  );

  return (
    <div
      className={clsx("font-pixel inline-flex max-w-full flex-wrap items-center gap-1.5 text-[10px] sm:text-xs", className)}
      role="group"
      aria-label={locale === "vi" ? "Chọn role công việc" : "Choose job role"}
    >
      {roles.map((opt) => (
        <button
          key={opt.id}
          type="button"
          aria-pressed={role === opt.id}
          onClick={() => setRole(opt.id)}
          className={clsx(
            "pixel-btn inline-flex min-h-11 items-center gap-1.5 px-2.5 py-1.5 transition-colors sm:px-3",
            role === opt.id ? "bg-accent text-ink" : "bg-surface text-muted hover:text-foreground"
          )}
        >
          {pick(opt.name, opt.name_en, locale)}
        </button>
      ))}
    </div>
  );
}

