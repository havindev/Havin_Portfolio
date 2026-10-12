"use client";

import { useMemo } from "react";
import { useLocale } from "@/components/locale-context";
import { Reveal } from "@/components/reveal";
import { useRole } from "@/components/role-context";
import { SectionHeading } from "@/components/section-heading";
import { pick } from "@/lib/i18n";
import type { Skill } from "@/lib/types";

const GROUPS: { key: Skill["category"]; title: string }[] = [
  { key: "design", title: "Game Design" },
  { key: "engineering", title: "Engine & Programming" },
  { key: "tools", title: "Design & Media Tools" },
];

export function Skills({ skills }: { skills: Skill[] }) {
  const { role } = useRole();
  const { locale, t } = useLocale();

  // Lead with the group most relevant to the active role so a recruiter
  // scanning top-to-bottom sees the right strengths first.
  const primaryKey: Skill["category"] = role === "design" ? "design" : "engineering";
  const ordered = useMemo(
    () => [...GROUPS].sort((a, b) => (a.key === primaryKey ? -1 : b.key === primaryKey ? 1 : 0)),
    [primaryKey]
  );

  return (
    <section id="skills" className="mx-auto max-w-5xl px-6 py-24">
      <SectionHeading index="02" title={t.sectionSkills} />
      <div className="grid gap-6 sm:grid-cols-3">
        {ordered.map((group, i) => {
          const items = skills
            .filter((s) => s.category === group.key)
            .sort((a, b) => a.sort_order - b.sort_order);
          if (!items.length) return null;
          const isPrimary = group.key === primaryKey;
          return (
            <Reveal
              key={group.key}
              delay={i * 0.08}
              className="card p-6"
              style={isPrimary ? { borderColor: "var(--accent)" } : undefined}
            >
              <h3 className="font-pixel flex items-center gap-2 text-[10px] uppercase tracking-wide text-accent">
                {group.title}
                {isPrimary && <span className="h-2 w-2 bg-accent" />}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {items.map((s) => (
                  <li key={s.id} className="flex items-center gap-2 text-sm text-foreground/90">
                    <span className="h-1.5 w-1.5 bg-accent" />
                    {pick(s.name, s.name_en, locale)}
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
