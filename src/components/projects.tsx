"use client";
import { useState } from "react";
import { StudioImage as Image } from "./studio-image";
import { useRole } from "./role-context";
import { useLocale } from "./locale-context";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { ProjectPreview } from "./project-preview";
import { pickProjectDescription, pickProjectSubtitle } from "@/lib/i18n";
import { youtubeId } from "@/lib/project-media";
import type { Project } from "@/lib/types";
import clsx from "clsx";

export function Projects({ projects }: { projects: Project[] }) {
  const { role } = useRole();
  const { locale, t } = useLocale();
  const [tag, setTag] = useState<string | null>(null);
  const [selection, setSelection] = useState<{ id: string; role: string } | null>(null);
  const forRole = projects.filter((p) => p.roles.includes(role)).sort((a, b) => a.sort_order - b.sort_order);
  const tags = Array.from(new Set(forRole.flatMap((p) => p.tags)));
  const activeTag = tag && tags.includes(tag) ? tag : null;
  const visible = activeTag ? forRole.filter((p) => p.tags.includes(activeTag)) : forRole;
  const featuredId = forRole.find((p) => p.featured)?.id ?? forRole[0]?.id;
  const selected = selection?.role === role ? forRole.find((p) => p.id === selection.id) : undefined;
  const vi = locale === "vi";
  return <section id="projects" className="mx-auto max-w-6xl px-6 py-24">
    <SectionHeading index="01" title={t.sectionProjects} />
    <p className="section-intro">{vi ? "Sản phẩm thực tế. Vai trò rõ ràng. Những gì tôi đã xây dựng." : "Real products. Clear ownership. A closer look at what I build."}</p>
    {tags.length > 0 && <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label={vi ? "Lọc dự án" : "Filter projects"}>
      {[null, ...tags].map((item) => <button type="button" key={item ?? "all"} onClick={() => setTag(item)} aria-pressed={activeTag === item} className={clsx("pixel-btn px-4 py-2", activeTag === item ? "bg-accent text-ink" : "bg-surface text-muted hover:text-foreground")}>{item ?? t.allTag}</button>)}
    </div>}
    <div key={`${role}-${activeTag}`} className="role-content project-grid grid gap-6 md:grid-cols-2">
      {visible.map((p, i) => {
        const featured = !activeTag && p.id === featuredId;
        const video = youtubeId(p.video_url || p.link_live);
        return <Reveal key={p.id} delay={i * .04} className={clsx("card project-card overflow-hidden", featured && "featured-project md:col-span-2 md:grid md:grid-cols-[1.15fr_1fr]")}>
          <button type="button" aria-label={`${vi ? "Xem nhanh" : "Preview"}: ${p.title}`} onClick={() => setSelection({ id: p.id, role })} className="project-cover project-logo-cover group relative flex w-full items-center justify-center overflow-hidden bg-surface-raised text-left">
            <div className="project-logo relative h-28 w-28 sm:h-36 sm:w-36">
              <Image unoptimized src={p.image_url || "/icons/engineering.png"} alt={p.title} fill sizes="144px" className="object-contain" />
            </div>
            <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
            <span className="absolute bottom-4 left-4 border border-white/20 bg-black/50 px-3 py-2 text-xs text-white">{video ? "▶ " : "↗ "}{vi ? "Khám phá dự án" : "Explore project"}</span>
            {p.metric_label && <span className="absolute right-4 top-4 bg-background/90 px-3 py-2 text-xs text-foreground">{p.metric_label}</span>}
          </button>
          <div className="flex flex-col p-6 sm:p-8">
            {featured && <p className="eyebrow mb-3">{vi ? "Dự án tiêu biểu" : "Selected work"} / 01</p>}
            <h3 className="text-xl font-bold tracking-tight sm:text-2xl">{p.title}</h3>
            <p className="mt-2 font-mono text-xs leading-relaxed text-accent">{pickProjectSubtitle(p, role, locale)}</p>
            <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-muted">{pickProjectDescription(p, role, locale)}</p>
            <div className="my-5 flex flex-wrap gap-2">{p.tags.map((item) => <span key={item} className="border border-border px-2 py-1 font-mono text-[11px] text-muted">{item}</span>)}</div>
            <div className="mt-auto flex flex-wrap items-center gap-4">
              <button type="button" onClick={() => setSelection({ id: p.id, role })} className="pixel-btn bg-accent px-4 py-3 text-ink">{vi ? "Xem nhanh ↗" : "Quick view ↗"}</button>
              {p.link_live && <a href={p.link_live} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-sm text-muted hover:text-accent">{video ? (vi ? "Video demo ↗" : "Video demo ↗") : (vi ? "Xem sản phẩm ↗" : "View product ↗")}</a>}
            </div>
          </div>
        </Reveal>;
      })}
    </div>
    {selected && <ProjectPreview key={selected.id} project={selected} role={role} onClose={() => setSelection(null)} />}
  </section>;
}
