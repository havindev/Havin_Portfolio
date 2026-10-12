import type { ReactNode } from "react";
import { AdminNav } from "./admin-nav";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col sm:flex-row">
      <AdminNav />
      <div className="flex-1 overflow-x-hidden p-6 sm:p-10">{children}</div>
    </div>
  );
}
