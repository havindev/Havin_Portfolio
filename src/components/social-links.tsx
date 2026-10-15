"use client";

import { useLocale } from "@/components/locale-context";

const LINKS = [
  { name: "Facebook", href: "https://www.facebook.com/dev.havin", path: "M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.413c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.97h-1.513c-1.49 0-1.956.93-1.956 1.885v2.266h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073Z" },
  { name: "GitHub", href: "https://github.com/havindev", path: "M12 .297a12 12 0 0 0-3.793 23.385c.6.111.82-.26.82-.577v-2.234c-3.338.726-4.043-1.416-4.043-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.775.418-1.305.762-1.605-2.665-.303-5.467-1.334-5.467-5.931 0-1.31.469-2.381 1.236-3.221-.124-.303-.536-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.52 11.52 0 0 1 12 6.097c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.655 1.652.243 2.873.119 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.625-5.479 5.921.43.372.823 1.102.823 2.222v3.294c0 .319.216.694.825.576A12.001 12.001 0 0 0 12 .297Z" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/havinnguyen/", path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286ZM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124ZM7.119 20.452H3.555V9h3.564v11.452ZM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003Z" },
];

export function SocialLinks() {
  const { locale } = useLocale();
  return <nav aria-label={locale === "vi" ? "Liên kết mạng xã hội" : "Social profiles"} className="flex flex-wrap gap-3">
    {LINKS.map(({ name, href, path }) => <a key={name} href={href} target="_blank" rel="noopener noreferrer" title={name} aria-label={`${name} (${locale === "vi" ? "mở tab mới" : "opens in a new tab"})`} className="pixel-btn flex h-11 w-11 items-center justify-center bg-surface-raised text-muted transition-colors hover:text-accent focus-visible:text-accent">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d={path} /></svg>
    </a>)}
  </nav>;
}
