"use client";

import Image from "next/image";
import { useLocale } from "@/components/locale-context";
import { useRole } from "@/components/role-context";
import { RoleToggle } from "@/components/role-toggle";
import { PixelChevronDownIcon } from "@/components/pixel-icons";
import { pick, pickCvUrl } from "@/lib/i18n";
import type { Profile } from "@/lib/types";

export function Hero({ profile }: { profile: Profile }) {
  const { role } = useRole();
  const { locale, t } = useLocale();
  const tagline =
    role === "design"
      ? pick(profile.tagline_designer, profile.tagline_designer_en, locale)
      : pick(profile.tagline_developer, profile.tagline_developer_en, locale);
  const summary =
    role === "design"
      ? pick(profile.summary_designer, profile.summary_designer_en, locale)
      : pick(profile.summary_developer, profile.summary_developer_en, locale);
  const cvUrl = pickCvUrl(profile, role, locale);
  const classLabel = role === "design" ? "Game Designer" : "Unity Developer";

  return (
    <section
      id="top"
      className="bg-grid crt-scanlines relative flex min-h-[90vh] flex-col justify-center overflow-hidden border-b-[3px] border-ink px-6 py-24"
    >
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[40rem] -translate-x-1/2 rounded-full opacity-30 blur-3xl transition-colors duration-700"
        style={{ background: "var(--accent)" }}
      />

      <div className="relative mx-auto grid w-full max-w-5xl items-center gap-10 lg:grid-cols-[1fr_auto]">
        <div>
          {/* RPG-style dialogue box */}
          <div className="card float-pixel mb-6 inline-block px-4 py-2">
            <p className="font-mono text-xs text-accent sm:text-sm">
              <span>{`> ${t.whoami}`}</span>
              <span className="cursor-blink" />
            </p>
          </div>

          <h1 className="font-pixel glow-text text-2xl leading-snug tracking-tight sm:text-4xl">
            {profile.full_name}
          </h1>

          <p className="font-pixel mt-4 text-sm leading-relaxed text-muted transition-colors duration-500 sm:text-base">
            {tagline}
          </p>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted">{summary}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <RoleToggle />
            <a
              href="#contact"
              className="pixel-btn font-pixel inline-flex items-center gap-2 bg-accent px-4 py-2 text-[11px] text-ink"
            >
              <Image src="/icons/mail.png" alt="" width={16} height={16} />
              {t.contactCta}
            </a>
            {cvUrl ? (
              <a
                href={cvUrl}
                target="_blank"
                rel="noreferrer"
                className="pixel-btn font-pixel bg-surface px-4 py-2 text-[11px] text-foreground"
              >
                {t.downloadCv}
              </a>
            ) : null}
          </div>

          {profile.stats?.length ? (
            <div className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {profile.stats.map((s) => (
                <div key={s.label} className="card px-3 py-3">
                  <div className="font-pixel text-lg sm:text-xl">{s.value}</div>
                  <div className="font-mono mt-1 text-[10px] text-muted sm:text-xs">
                    {pick(s.label, s.label_en, locale)}
                  </div>
                </div>
              ))}
            </div>
          ) : null}
        </div>

        {/* Character-select style portrait */}
        <div className="float-pixel mx-auto lg:mx-0">
          <div className="card relative w-48 p-3 sm:w-56">
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <Image
                src={profile.avatar_url || "/images/avatar-photo.jpg"}
                alt={profile.full_name}
                fill
                sizes="224px"
                priority
                className="object-cover"
              />
            </div>
            <div
              className="font-pixel absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap border-2 border-ink bg-accent px-2 py-1 text-[9px] text-ink"
            >
              {classLabel.toUpperCase()}
            </div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label={t.scrollDown}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted transition-colors hover:text-foreground"
      >
        <PixelChevronDownIcon size={20} />
      </a>
    </section>
  );
}
