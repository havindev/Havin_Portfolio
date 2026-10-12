"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { useRole } from "@/components/role-context";
import { useLocale } from "@/components/locale-context";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { PixelChevronDownIcon } from "@/components/pixel-icons";
import { pickProjectDescription, pickProjectSubtitle } from "@/lib/i18n";
import type { Project } from "@/lib/types";
import clsx from "clsx";

export function Projects({ projects }: { projects: Project[] }) {
  const { role } = useRole();
  const { locale, t } = useLocale();
  const [tag, setTag] = useState<string | null>(null);

  const forRole = useMemo(
    () => projects.filter((p) => p.roles.includes(role)).sort((a, b) => a.sort_order - b.sort_order),
    [projects, role]
  );

  const allTags = useMemo(
    () => Array.from(new Set(forRole.flatMap((p) => p.tags))),
    [forRole]
  );

  const visible = tag ? forRole.filter((p) => p.tags.includes(tag)) : forRole;

  return (
    <section id="projects" className="mx-auto max-w-5xl px-6 py-24">
      <SectionHeading index="04" title={t.sectionProjects} />

      {allTags.length > 0 && (
        <div className="font-pixel mb-8 flex flex-wrap gap-2 text-[10px]">
          <button
            onClick={() => setTag(null)}
            className={clsx(
              "pixel-btn px-2.5 py-1.5 transition-colors",
              tag === null ? "bg-accent text-ink" : "bg-surface text-muted hover:text-foreground"
            )}
          >
            {t.allTag}
          </button>
          {allTags.map((tg) => (
            <button
              key={tg}
              onClick={() => setTag(tg)}
              className={clsx(
                "pixel-btn px-2.5 py-1.5 transition-colors",
                tag === tg ? "bg-accent text-ink" : "bg-surface text-muted hover:text-foreground"
              )}
            >
              {tg.toLowerCase()}
            </button>
          ))}
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        {visible.map((p, i) => (
          <Reveal key={p.id} delay={(i % 2) * 0.1} className="card flex flex-col">
            <div className="flex items-center justify-between p-6 pb-0">
              {p.image_url ? (
                <div className="pixelated relative h-12 w-12 overflow-hidden border-[3px] border-ink">
                  <Image
                    src={p.image_url}
                    alt=""
                    fill
                    sizes="48px"
                    className="pixelated object-cover"
                  />
                </div>
              ) : (
                <div className="flex h-12 w-12 items-center justify-center border-[3px] border-ink bg-surface-raised">
                  <Image src="/icons/gamepad.png" alt="" width={26} height={26} />
                </div>
              )}
              {p.metric_label && (
                <span className="font-pixel border-2 border-ink bg-surface-raised px-2 py-1 text-[10px] text-muted">
                  {p.metric_label}
                </span>
              )}
            </div>
            <div className="flex flex-1 flex-col p-6 pt-4">
              <h3 className="font-pixel text-sm">{p.title}</h3>
              <p className="font-mono mt-1 text-xs text-accent">
                {pickProjectSubtitle(p, role, locale)}
              </p>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-foreground/80">
                {pickProjectDescription(p, role, locale)}
              </p>
              <div className="font-mono mt-4 flex flex-wrap gap-1.5">
                {p.tags.map((tg) => (
                  <span
                    key={tg}
                    className="border border-border bg-surface-raised px-2 py-0.5 text-[11px] text-muted"
                  >
                    {tg}
                  </span>
                ))}
              </div>
              {p.link_live && (
                <a
                  href={p.link_live}
                  target="_blank"
                  rel="noreferrer"
                  className="font-pixel mt-4 inline-flex items-center gap-1 text-[11px] text-accent hover:underline"
                >
                  {t.viewProject} <PixelChevronDownIcon size={12} rotate={-135} />
                </a>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
