"use client";
import { useEffect, useRef, useState } from "react";
import { StudioImage as Image } from "./studio-image";
import { useLocale } from "./locale-context";
import { pickBullets, pickProjectDescription, pickProjectSubtitle } from "@/lib/i18n";
import { youtubeId, PROJECT_GALLERIES } from "@/lib/project-media";
import type { Project, Role } from "@/lib/types";

export function ProjectPreview({ project, role, onClose }: { project: Project; role: Role; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [playing, setPlaying] = useState(false);
  const [index, setIndex] = useState(0);
  const { locale } = useLocale();
  const vi = locale === "vi";
  const video = youtubeId(project.video_url || project.link_live);
  const curated = PROJECT_GALLERIES[project.id] ?? [];
  const supplied = project.gallery_urls?.length ? project.gallery_urls : curated.length && curated.every((src) => src.startsWith("/")) ? curated : null;
  const images = Array.from(new Set(supplied ?? [project.cover_url, ...curated, project.image_url].filter((src): src is string => !!src && !src.startsWith("/icons/"))));
  const media = [...images.map((src) => ({ kind: "image", src })), ...(video ? [{ kind: "video", src: `https://i.ytimg.com/vi/${video}/hqdefault.jpg` }] : [])];
  const current = media[index] ?? { kind: "image", src: "/icons/engineering.png" };
  function select(next: number) { setPlaying(false); setIndex((next + media.length) % media.length); }
  useEffect(() => {
    const element = dialog.current!;
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    element.showModal();
    return () => { element.close(); document.body.style.overflow = overflow; previous?.focus(); };
  }, []);
  return <dialog ref={dialog} onCancel={onClose} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }} aria-labelledby="preview-title" className="project-dialog" onKeyDown={(e) => { if (media.length > 1 && ["ArrowLeft", "ArrowRight"].includes(e.key)) { e.preventDefault(); select(index + (e.key === "ArrowRight" ? 1 : -1)); } }}>
      <header className="preview-header sticky top-0 z-20 flex items-start justify-between gap-4 border-b border-border bg-surface/95 p-5 backdrop-blur sm:px-8">
        <div><p className="eyebrow">{vi ? "Hồ sơ dự án" : "Project overview"}</p><h2 id="preview-title" className="mt-2 text-lg font-bold sm:text-2xl">{project.title}</h2></div>
        <button type="button" autoFocus onClick={onClose} aria-label={vi ? "Đóng cửa sổ" : "Close preview"} className="pixel-btn shrink-0 bg-surface-raised px-4 py-2">✕</button>
      </header>
    <div className="relative bg-surface p-5 sm:p-8">
      <div className="relative overflow-hidden bg-background" style={{ aspectRatio: (current.src.includes("screenshot_phone") || current.src.includes("/portrait-")) ? "9 / 16" : "16 / 9", maxHeight: "65dvh" }} aria-label={vi ? "Thư viện ảnh và video" : "Image and video gallery"}>
        {playing && video && current.kind === "video" ? <iframe src={`https://www.youtube-nocookie.com/embed/${video}`} title={`${project.title} — video demo`} allow="fullscreen; picture-in-picture" allowFullScreen className="absolute inset-0 h-full w-full border-0" /> : <>
          <Image key={current.src} unoptimized src={current.src} alt={`${project.title} — ${index + 1}`} fill sizes="(max-width: 768px) 100vw, 850px" className="object-contain" />
          {current.kind === "video" && <button type="button" onClick={() => setPlaying(true)} className="pixel-btn absolute bottom-4 left-4 bg-accent px-4 py-3 text-ink">▶ {vi ? "Phát video demo" : "Play demo video"}</button>}
        </>}
      </div>
      {media.length > 1 && <div className="my-4 flex items-center gap-2">
        <button type="button" onClick={() => select(index - 1)} aria-label={vi ? "Ảnh/video trước" : "Previous media"} className="pixel-btn shrink-0 bg-surface-raised px-3">←</button>
        <div className="flex min-w-0 flex-1 gap-2 overflow-x-auto py-1" role="group" aria-label={vi ? "Chọn ảnh hoặc video" : "Select media"}>
          {media.map((item, n) => <button type="button" key={`${item.kind}-${item.src}`} onClick={() => select(n)} aria-pressed={n === index} aria-label={`${item.kind === "video" ? "Video" : (vi ? "Ảnh" : "Image")} ${n + 1}`} className={`gallery-thumb relative h-12 w-20 shrink-0 overflow-hidden border-2 ${n === index ? "border-accent" : "border-border"}`}>
            <Image unoptimized src={item.src} alt="" fill sizes="80px" className="object-cover" />
            {item.kind === "video" && <span className="absolute inset-0 flex items-center justify-center bg-black/40 text-white">▶</span>}
          </button>)}
        </div>
        <button type="button" onClick={() => select(index + 1)} aria-label={vi ? "Ảnh/video tiếp" : "Next media"} className="pixel-btn shrink-0 bg-surface-raised px-3">→</button>
      </div>}
      <p role="status" className="mb-5 text-xs text-muted">{index + 1} / {Math.max(1, media.length)} · {current.kind === "video" ? "Video" : (vi ? "Hình ảnh" : "Image")}</p>
      <p className="font-mono text-sm text-accent">{pickProjectSubtitle(project, role, locale)}</p>
      <p className="mt-4 leading-relaxed text-foreground/85">{pickProjectDescription(project, role, locale)}</p>
      {pickBullets(project.contributions ?? [], role, locale).length > 0 && <section className="mt-6 border-t border-border pt-5"><h3 className="font-bold">{vi ? "Đóng góp cá nhân" : "My contribution"}</h3>
        {project.team_size && <p className="mt-2 text-sm text-muted">{vi ? "Quy mô nhóm" : "Team size"}: {project.team_size}</p>}
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted">{pickBullets(project.contributions ?? [], role, locale).map((text, i) => <li key={i}>{text}</li>)}</ul>
      </section>}
      <div className="mt-6 flex flex-wrap gap-2">{project.tags.map((tag) => <span key={tag} className="border border-border px-3 py-1 text-xs text-muted">{tag}</span>)}</div>
      <div className="mt-6 flex flex-wrap gap-3">
        {project.link_details && <a href={project.link_details} target="_blank" rel="noopener noreferrer" className="pixel-btn bg-surface-raised px-4 py-3">{vi ? "Bài viết dự án ↗" : "Project article ↗"}</a>}
        {project.link_live && <a href={project.link_live} target="_blank" rel="noopener noreferrer" className="pixel-btn bg-accent px-4 py-3 text-ink">{video ? (vi ? "Mở video ↗" : "Open video ↗") : (vi ? "Xem sản phẩm ↗" : "View product ↗")}</a>}
      </div>
    </div>
  </dialog>;
}
