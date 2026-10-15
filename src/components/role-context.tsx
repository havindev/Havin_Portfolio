"use client";
import { useMotionPreference } from "./motion-context";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import type { Role, JobRole } from "@/lib/types";

type RoleContextValue = {
  role: Role;
  roles: JobRole[];
  activeRole: JobRole;
  setRole: (role: Role) => void;
};

const RoleContext = createContext<RoleContextValue | null>(null);

export function RoleProvider({ children, roles }: { children: ReactNode; roles: JobRole[] }) {
  const { reduced } = useMotionPreference();
  const [role, setRole] = useState<Role>(roles[0].id);

  const activeRole = roles.find((item) => item.id === role) ?? roles[0];
  const previousRole = useRef(role);

  // Set on <html> (not just a wrapper div) so the page-level background
  // gradient on <body>, which reads --accent too, switches color as well.
  useEffect(() => {
    document.documentElement.dataset.role = role;
    document.documentElement.style.setProperty("--accent", activeRole.color);
    if (previousRole.current === role) return;
    previousRole.current = role;
    const media = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (reduced || !media.matches) return;
    const animations = Array.from(document.querySelectorAll<HTMLElement>(".role-content")).map((element) =>
      element.animate([{ opacity: 0.3, transform: "translateY(8px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 320, easing: "ease-out" })
    );
    const stop = () => animations.forEach((animation) => animation.cancel());
    media.addEventListener("change", stop);
    return () => { stop(); media.removeEventListener("change", stop); };
  }, [role, activeRole.color, reduced]);

  return (
    <RoleContext.Provider value={{ role, setRole, roles, activeRole }}>
      <div className="contents">
        {children}
      </div>
    </RoleContext.Provider>
  );
}

export function useRole() {
  const ctx = useContext(RoleContext);
  if (!ctx) throw new Error("useRole must be used within RoleProvider");
  return ctx;
}

