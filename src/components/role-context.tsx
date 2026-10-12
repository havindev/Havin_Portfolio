"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Role } from "@/lib/types";

type RoleContextValue = {
  role: Role;
  setRole: (role: Role) => void;
};

const RoleContext = createContext<RoleContextValue | null>(null);

export function RoleProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role>("design");

  // Set on <html> (not just a wrapper div) so the page-level background
  // gradient on <body>, which reads --accent too, switches color as well.
  useEffect(() => {
    document.documentElement.dataset.role = role;
  }, [role]);

  return (
    <RoleContext.Provider value={{ role, setRole }}>
      <div data-role={role} className="contents">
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
