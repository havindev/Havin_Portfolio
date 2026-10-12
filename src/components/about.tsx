"use client";

import { useLocale } from "@/components/locale-context";
import { Reveal } from "@/components/reveal";
import { useRole } from "@/components/role-context";
import { SectionHeading } from "@/components/section-heading";
import { pick } from "@/lib/i18n";
import type { Profile } from "@/lib/types";

export function About({ profile }: { profile: Profile }) {
  const { role } = useRole();
  const { locale, t } = useLocale();

  const summary =
    role === "design"
      ? pick(profile.summary_designer, profile.summary_designer_en, locale)
      : pick(profile.summary_developer, profile.summary_developer_en, locale);

  return (
    <section id="about" className="mx-auto max-w-4xl px-6 py-24">
      <SectionHeading index="01" title={t.sectionAbout} />
      <Reveal className="card p-8">
        <p className="leading-relaxed text-foreground/90">{summary}</p>
        <dl className="font-mono mt-8 grid grid-cols-1 gap-4 text-sm text-muted sm:grid-cols-3">
          <div>
            <dt className="font-pixel text-[10px] uppercase tracking-wide text-accent">{t.emailLabel}</dt>
            <dd className="mt-1 break-words">{profile.email}</dd>
          </div>
          <div>
            <dt className="font-pixel text-[10px] uppercase tracking-wide text-accent">{t.phoneLabel}</dt>
            <dd className="mt-1">{profile.phone}</dd>
          </div>
          <div>
            <dt className="font-pixel text-[10px] uppercase tracking-wide text-accent">{t.locationLabel}</dt>
            <dd className="mt-1">{pick(profile.location, profile.location_en, locale)}</dd>
          </div>
        </dl>
      </Reveal>
    </section>
  );
}
