"use client";

import { useRef, useState, type ReactNode } from "react";
import { createClient } from "@/lib/supabase/client";

type Ordered = { id: string; sort_order: number };
export function AdminSortableList<T extends Ordered>({ items, table, onChange, children, disabled = false }: {
  items: T[];
  table: "education" | "experiences" | "projects" | "skills";
  onChange: (items: T[]) => void;
  children: (item: T) => ReactNode;
  disabled?: boolean;
}) {
  const dragged = useRef<string | null>(null);
  const locked = useRef(false);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState("");
  const [target, setTarget] = useState<string | null>(null);

  async function move(id: string, to: number) {
    if (locked.current || disabled) return;
    const from = items.findIndex((item) => item.id === id);
    if (from < 0 || to < 0 || to >= items.length || from === to) return;
    const next = [...items];
    next.splice(to, 0, next.splice(from, 1)[0]);
    const ordered = next.map((item, index) => ({ ...item, sort_order: index }));
    locked.current = true;
    setSaving(true);
    setStatus("Đang lưu thứ tự…");
    try {
      const { error } = await createClient().rpc("reorder_content", { content_table: table, ordered_ids: ordered.map((item) => item.id) });
      if (error) throw error;
      onChange(ordered);
      setStatus("Đã lưu thứ tự.");
    } catch {
      setStatus("Không lưu được thứ tự. Hãy kiểm tra kết nối và migration 004 rồi thử lại.");
    } finally {
      locked.current = false;
      setSaving(false);
    }
  }

  return (
    <div className="space-y-3" aria-busy={saving}>
      <p className="text-xs text-muted">Kéo nút ⠿ thả vào mục muốn đặt vị trí, hoặc dùng ↑ ↓. Thứ tự tự lưu.</p>
      <p role="status" className="text-sm text-accent">{status}</p>
      <ul className="space-y-3">
        {items.map((item, index) => (
          <li key={item.id} onDragOver={(e) => { if (!dragged.current || saving || disabled) return; e.preventDefault(); e.dataTransfer.dropEffect = "move"; setTarget(item.id); }}
            onDrop={(e) => { e.preventDefault(); const id = dragged.current; dragged.current = null; setTarget(null); if (id) void move(id, index); }}
            className={target === item.id ? "outline-2 outline-accent" : ""}>
            <div className="mb-1 flex items-center gap-2 text-sm text-muted">
              <button type="button" draggable={!saving && !disabled} disabled={saving || disabled}
                onDragStart={(e) => { dragged.current = item.id; e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", item.id); }}
                onDragEnd={() => { dragged.current = null; setTarget(null); }}
                aria-label={`Kéo mục ${index + 1} để sắp xếp`} className="cursor-grab px-3 py-2 active:cursor-grabbing">⠿</button>
              <span>{index + 1}</span>
              <button type="button" aria-label={`Đưa mục ${index + 1} lên`} disabled={saving || disabled || index === 0} onClick={() => void move(item.id, index - 1)} className="px-3 py-2 disabled:opacity-30">↑</button>
              <button type="button" aria-label={`Đưa mục ${index + 1} xuống`} disabled={saving || disabled || index === items.length - 1} onClick={() => void move(item.id, index + 1)} className="px-3 py-2 disabled:opacity-30">↓</button>
            </div>
            <fieldset disabled={saving} className="min-w-0">{children(item)}</fieldset>
          </li>
        ))}
      </ul>
    </div>
  );
}
