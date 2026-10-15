"use client";

import { useLocale } from "@/components/locale-context";
import { Reveal } from "@/components/reveal";
import { useRole } from "@/components/role-context";
import { SectionHeading } from "@/components/section-heading";
import { pick, pickBullets } from "@/lib/i18n";
import type { Experience as ExperienceType } from "@/lib/types";

export function Experience({ experiences }: { experiences: ExperienceType[] }) {
  const { role } = useRole();
  const { locale, t } = useLocale();

  const visible = experiences
    .filter((exp) => exp.roles.includes(role))
    .sort((a, b) => a.sort_order - b.sort_order);

  if (!visible.length) return null;

  return (
    <section id="experience" className="mx-auto max-w-4xl px-6 py-24">
      <SectionHeading index="04" title={t.sectionExperience} />
      <div className="role-content experience-track relative space-y-10 border-l-[3px] border-border pl-8">
        {visible.map((exp, i) => {
          const bullets = pickBullets(exp.bullets, role, locale);
          if (!visible.length) return null;

  return (
            <Reveal key={exp.id} delay={i * 0.1} className="experience-entry relative">
              <span className="absolute -left-[2.45rem] top-0.5 h-3 w-3 border-2 border-ink bg-accent" />
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-pixel text-sm sm:text-base">{pick(exp.title, exp.title_en, locale)}</h3>
                <span className="font-mono text-xs text-muted">{exp.period}</span>
              </div>
              <p className="font-mono text-sm text-accent">{exp.company}</p>
              <ul className="mt-3 space-y-1.5">
                {bullets.map((b, i) => (
                  <li key={i} className="flex gap-2 text-sm leading-relaxed text-foreground/85">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-muted" />
                    {b}
                  </li>
                ))}
              </ul>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
