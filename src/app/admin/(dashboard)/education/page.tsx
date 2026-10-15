"use client";

import { useEffect, useState } from "react";
import { AdminSortableList } from "@/components/admin-sortable-list";
import { createClient } from "@/lib/supabase/client";
import type { Education } from "@/lib/types";

const EMPTY: Omit<Education, "id"> = {
  school: "",
  degree: "",
  period: "",
  note: "",
  sort_order: 0,
};

export default function AdminEducationPage() {
  const [items, setItems] = useState<Education[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | "new" | null>(null);
  const [draft, setDraft] = useState<Omit<Education, "id">>(EMPTY);

  async function refresh() {
    const supabase = createClient();
    const { data } = await supabase.from("education").select("*").order("sort_order");
    setItems(data ?? []);
    setLoading(false);
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    refresh();
  }, []);

  function startNew() {
    setDraft({ ...EMPTY, sort_order: Math.max(-1, ...items.map((item) => item.sort_order)) + 1 });
    setEditingId("new");
  }

  function startEdit(item: Education) {
    setDraft(item);
    setEditingId(item.id);
  }

  async function save() {
    const supabase = createClient();
    if (editingId === "new") {
      await supabase.from("education").insert(draft);
    } else if (editingId) {
      await supabase.from("education").update(draft).eq("id", editingId);
    }
    setEditingId(null);
    refresh();
  }

  async function remove(id: string) {
    const supabase = createClient();
    await supabase.from("education").delete().eq("id", id);
    refresh();
  }

  if (loading) return <p className="text-muted">Đang tải…</p>;

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Education</h1>
        <button
          onClick={startNew}
          className="rounded-full bg-accent px-4 py-2 text-sm font-medium text-black"
        >
          + Thêm mục
        </button>
      </div>

      {editingId && (
        <div className="card space-y-3 rounded-2xl p-5">
          <input
            value={draft.school}
            onChange={(e) => setDraft({ ...draft, school: e.target.value })}
            placeholder="Trường / Trung tâm"
            className="w-full rounded-lg border border-border bg-surface-raised px-3 py-2 text-sm outline-none focus:border-accent"
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              value={draft.degree}
              onChange={(e) => setDraft({ ...draft, degree: e.target.value })}
              placeholder="Bằng cấp / Khoá học (VI)"
              className="rounded-lg border border-border bg-surface-raised px-3 py-2 text-sm outline-none focus:border-accent"
            />
            <input
              value={draft.degree_en ?? ""}
              onChange={(e) => setDraft({ ...draft, degree_en: e.target.value })}
              placeholder="Degree (EN)"
              className="rounded-lg border border-border bg-surface-raised px-3 py-2 text-sm outline-none focus:border-accent"
            />
          </div>
          <input
            value={draft.period}
            onChange={(e) => setDraft({ ...draft, period: e.target.value })}
            placeholder="Thời gian"
            className="w-full rounded-lg border border-border bg-surface-raised px-3 py-2 text-sm outline-none focus:border-accent"
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              value={draft.note}
              onChange={(e) => setDraft({ ...draft, note: e.target.value })}
              placeholder="Ghi chú VI (tuỳ chọn)"
              className="rounded-lg border border-border bg-surface-raised px-3 py-2 text-sm outline-none focus:border-accent"
            />
            <input
              value={draft.note_en ?? ""}
              onChange={(e) => setDraft({ ...draft, note_en: e.target.value })}
              placeholder="Note EN (optional)"
              className="rounded-lg border border-border bg-surface-raised px-3 py-2 text-sm outline-none focus:border-accent"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={save}
              className="rounded-full bg-accent px-4 py-2 text-sm font-medium text-black"
            >
              Lưu
            </button>
            <button
              onClick={() => setEditingId(null)}
              className="rounded-full border border-border px-4 py-2 text-sm text-muted"
            >
              Huỷ
            </button>
          </div>
        </div>
      )}

      <AdminSortableList items={items} table="education" onChange={setItems} disabled={!!editingId}>
        {(item) => (
          <div className="card flex items-start justify-between gap-4 rounded-2xl p-4">
            <div>
              <p className="font-medium">{item.school}</p>
              <p className="font-mono text-xs text-accent">
                {item.degree} · {item.period}
              </p>
            </div>
            <div className="flex shrink-0 gap-2">
              <button onClick={() => startEdit(item)} className="text-sm text-muted hover:text-foreground">
                Sửa
              </button>
              <button
                onClick={() => remove(item.id)}
                className="text-sm text-muted hover:text-red-400"
              >
                Xoá
              </button>
            </div>
          </div>
        )}
      </AdminSortableList>
    </div>
  );
}
