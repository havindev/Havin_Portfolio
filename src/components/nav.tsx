"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import { RoleToggle } from "@/components/role-toggle";
import { LocaleToggle } from "@/components/locale-toggle";
import { useLocale } from "@/components/locale-context";
import { PixelCloseIcon, PixelMenuIcon } from "@/components/pixel-icons";

const SECTION_IDS = ["about", "skills", "experience", "projects", "contact"] as const;

export function Nav({ name }: { name: string }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("about");
  const { t } = useLocale();

  const links = [
    { href: "#about", id: "about", label: t.navAbout },
    { href: "#skills", id: "skills", label: t.navSkills },
    { href: "#experience", id: "experience", label: t.navExperience },
    { href: "#projects", id: "projects", label: t.navProjects },
    { href: "#contact", id: "contact", label: t.navContact },
  ];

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
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b-[3px] border-ink bg-background/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2 font-pixel text-xs tracking-tight sm:text-sm">
          <Image src="/projects/orynthals-icon.png" alt="" width={24} height={24} className="pixelated" />
          {name.split(" ").slice(-2).join(" ")}
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <ul className="font-pixel flex items-center gap-6 text-[11px]">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={clsx(
                    "border-b-2 pb-1 transition-colors",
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
            <RoleToggle />
            <LocaleToggle />
          </div>
        </div>

        <button
          className="text-foreground md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <PixelCloseIcon size={20} /> : <PixelMenuIcon size={20} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-border px-6 pb-6 md:hidden">
          <ul className="font-pixel flex flex-col gap-4 py-4 text-xs">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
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
            <RoleToggle />
            <LocaleToggle />
          </div>
        </div>
      )}
    </header>
  );
}
