"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import clsx from "clsx";
import { createClient } from "@/lib/supabase/client";

const LINKS = [
  { href: "/admin", label: "Profile" },
  { href: "/admin/skills", label: "Skills" },
  { href: "/admin/experience", label: "Experience" },
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/education", label: "Education" },
  { href: "/admin/messages", label: "Messages" },
];

export function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();

  async function signOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <aside className="w-full shrink-0 border-b border-border sm:w-56 sm:border-b-0 sm:border-r">
      <div className="flex flex-col gap-1 p-4">
        <p className="font-mono mb-2 px-2 text-xs text-accent">{"> admin"}</p>
        {LINKS.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={clsx(
              "rounded-lg px-3 py-2 text-sm transition-colors",
              pathname === l.href
                ? "bg-surface-raised text-foreground"
                : "text-muted hover:text-foreground"
            )}
          >
            {l.label}
          </Link>
        ))}
        <button
          onClick={signOut}
          className="mt-4 rounded-lg px-3 py-2 text-left text-sm text-muted hover:text-foreground"
        >
          Đăng xuất
        </button>
        <Link href="/" className="rounded-lg px-3 py-2 text-sm text-muted hover:text-foreground">
          ← Xem trang web
        </Link>
      </div>
    </aside>
  );
}
