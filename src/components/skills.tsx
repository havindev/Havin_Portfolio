"use client";

import Image from "next/image";
import { useMemo } from "react";
import { useLocale } from "@/components/locale-context";
import { Reveal } from "@/components/reveal";
import { useRole } from "@/components/role-context";
import { SectionHeading } from "@/components/section-heading";
import { pick } from "@/lib/i18n";
import type { Skill } from "@/lib/types";

const GROUPS: { key: Skill["category"]; title: string; title_en: string }[] = [
  { key: "design", title: "Thiết kế game", title_en: "Game Design" },
  { key: "engineering", title: "Lập trình & Công nghệ", title_en: "Programming & Technology" },
  { key: "tools", title: "Công cụ", title_en: "Tools" },
  { key: "workflow", title: "Triển khai & Sản phẩm", title_en: "Implementation & Delivery" },
  { key: "soft", title: "Kỹ năng làm việc", title_en: "Collaboration & Work Skills" },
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
      <SectionHeading index="03" title={t.sectionSkills} />
      <div className="role-content skills-grid grid gap-5 md:grid-cols-2">
        {ordered.map((group, i) => {
          const items = skills
            .filter((s) => s.category === group.key && (s.roles ?? ["design", "dev"]).includes(role))
            .sort((a, b) => a.sort_order - b.sort_order);
          if (!items.length) return null;
          const isPrimary = group.key === primaryKey;
          return (
            <Reveal
              key={group.key}
              delay={i * 0.08}
              className={`card skill-panel p-6 sm:p-8 ${isPrimary ? "skill-primary" : ""}`}
              style={isPrimary ? { borderColor: "var(--accent)" } : undefined}
            >
              <h3 className="font-pixel flex items-center gap-2 text-[10px] uppercase tracking-wide text-accent">
                {pick(group.title, group.title_en, locale)}
                {isPrimary && <span className="h-2 w-2 bg-accent" />}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {items.map((s) => (
                  <li key={s.id} className="flex items-center gap-2 text-sm text-foreground/90">
                    <Image src={`/icons/${group.key === "design" ? "gamepad" : group.key === "engineering" ? "engineering" : "tools"}.png`} alt="" width={16} height={16} unoptimized className="pixelated shrink-0" />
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

