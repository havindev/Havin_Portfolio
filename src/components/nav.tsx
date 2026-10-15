"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import { useRole } from "@/components/role-context";
import type { Experience } from "@/lib/types";
import { RoleToggle } from "@/components/role-toggle";
import { LocaleToggle } from "@/components/locale-toggle";
import { useLocale } from "@/components/locale-context";
import { PixelCloseIcon, PixelMenuIcon } from "@/components/pixel-icons";

const SECTION_IDS = ["projects", "about", "skills", "experience", "education", "contact"] as const;

export function Nav({ experiences }: { experiences: Experience[] }) {
  const { role } = useRole();
  const hasExperience = experiences.some((item) => item.roles.includes(role));
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const { locale, t } = useLocale();
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  const links = [
    { href: "#projects", id: "projects", label: t.navProjects },
    { href: "#about", id: "about", label: t.navAbout },
    { href: "#skills", id: "skills", label: t.navSkills },
    { href: "#experience", id: "experience", label: t.navExperience },
    { href: "#education", id: "education", label: t.sectionEducation },
    { href: "#contact", id: "contact", label: t.navContact },
  ].filter((link) => link.id !== "experience" || hasExperience);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [role]);

  useEffect(() => {
    if (!open) return;
    const key = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); toggle.current?.focus(); }
    };
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !panel.current?.contains(event.target) && !toggle.current?.contains(event.target)) setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 1280px)");
    const resize = () => { if (desktop.matches) setOpen(false); };
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", outside);
    desktop.addEventListener("change", resize);
    return () => { document.removeEventListener("keydown", key); document.removeEventListener("pointerdown", outside); desktop.removeEventListener("change", resize); };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b-[3px] border-ink bg-background/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2 font-pixel text-xs tracking-tight sm:text-sm">
          <Image src="/images/logo-h.webp" alt="" width={28} height={28} className="pixelated" />
          Portfolio: Havin Nguyen
        </a>

        <div className="hidden items-center gap-8 xl:flex">
          <ul className="font-pixel flex items-center gap-6 text-[11px]">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  aria-current={active === l.id ? "location" : undefined}
                  className={clsx(
                    "inline-flex min-h-11 items-center border-b-2 transition-colors",
                    active === l.id
                      ? "border-accent text-accent"
                      : "border-transparent text-muted hover:text-foreground"
                  )}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <RoleToggle variant="select" />
            <LocaleToggle />
          </div>
        </div>

        <button
          ref={toggle}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          className="flex h-11 w-11 items-center justify-center text-foreground xl:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={locale === "vi" ? "Menu điều hướng" : "Navigation menu"}
        >
          {open ? <PixelCloseIcon size={20} /> : <PixelMenuIcon size={20} />}
        </button>
      </nav>

      {open && (
        <div ref={panel} id="mobile-navigation" className="border-t border-border px-6 pb-6 xl:hidden">
          <ul className="font-pixel flex flex-col gap-4 py-4 text-xs">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  aria-current={active === l.id ? "location" : undefined}
                  onClick={() => setOpen(false)}
                  className={clsx(
                    "transition-colors",
                    active === l.id ? "text-accent" : "text-muted hover:text-foreground"
                  )}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center gap-2">
            <RoleToggle variant="select" />
            <LocaleToggle />
          </div>
        </div>
      )}
    </header>
  );
}
