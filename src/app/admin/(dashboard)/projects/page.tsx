"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Project, Role } from "@/lib/types";

const EMPTY: Omit<Project, "id"> = {
  title: "",
  subtitle: "",
  description: "",
  tags: [],
  roles: ["design", "dev"],
  image_url: "",
  metric_label: "",
  link_live: "",
  link_details: "",
  sort_order: 0,
};

export default function AdminProjectsPage() {
  const [items, setItems] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | "new" | null>(null);
  const [draft, setDraft] = useState<Omit<Project, "id">>(EMPTY);

  async function refresh() {
    const supabase = createClient();
    const { data } = await supabase.from("projects").select("*").order("sort_order");
    setItems(data ?? []);
    setLoading(false);
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    refresh();
  }, []);

  function startNew() {
    setDraft({ ...EMPTY, sort_order: items.length });
    setEditingId("new");
  }

  function startEdit(item: Project) {
    setDraft(item);
    setEditingId(item.id);
  }

  async function save() {
    const supabase = createClient();
    if (editingId === "new") {
      await supabase.from("projects").insert(draft);
    } else if (editingId) {
      await supabase.from("projects").update(draft).eq("id", editingId);
    }
    setEditingId(null);
    refresh();
  }

  async function remove(id: string) {
    const supabase = createClient();
    await supabase.from("projects").delete().eq("id", id);
    refresh();
  }

  function toggleRole(role: Role) {
    setDraft((d) => ({
      ...d,
      roles: d.roles.includes(role) ? d.roles.filter((r) => r !== role) : [...d.roles, role],
    }));
  }

  if (loading) return <p className="text-muted">Đang tải…</p>;

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Projects</h1>
        <button
          onClick={startNew}
          className="rounded-full bg-accent px-4 py-2 text-sm font-medium text-black"
        >
          + Thêm dự án
        </button>
      </div>

      {editingId && (
        <div className="card space-y-3 rounded-2xl p-5">
          <input
            value={draft.title}
            onChange={(e) => setDraft({ ...draft, title: e.target.value })}
            placeholder="Tên dự án"
            className="w-full rounded-lg border border-border bg-surface-raised px-3 py-2 text-sm outline-none focus:border-accent"
          />
          <p className="text-xs text-muted">
            Phụ đề/mô tả &ldquo;Developer&rdquo; để trống thì vai trò Unity Developer sẽ tự dùng bản
            &ldquo;Designer&rdquo; bên dưới.
          </p>

          <fieldset className="rounded-lg border border-border p-3">
            <legend className="px-1 text-xs font-medium text-accent">Game Designer view</legend>
            <input
              value={draft.subtitle}
              onChange={(e) => setDraft({ ...draft, subtitle: e.target.value })}
              placeholder="Phụ đề VI (vd: Game Designer · Google Play)"
              className="w-full rounded-lg border border-border bg-surface-raised px-3 py-2 text-sm outline-none focus:border-accent"
            />
            <input
              value={draft.subtitle_en ?? ""}
              onChange={(e) => setDraft({ ...draft, subtitle_en: e.target.value })}
              placeholder="Subtitle EN"
              className="mt-2 w-full rounded-lg border border-border bg-surface-raised px-3 py-2 text-sm outline-none focus:border-accent"
            />
            <textarea
              value={draft.description}
              onChange={(e) => setDraft({ ...draft, description: e.target.value })}
              rows={3}
              placeholder="Mô tả VI"
              className="mt-2 w-full rounded-lg border border-border bg-surface-raised px-3 py-2 text-sm outline-none focus:border-accent"
            />
            <textarea
              value={draft.description_en ?? ""}
              onChange={(e) => setDraft({ ...draft, description_en: e.target.value })}
              rows={3}
              placeholder="Description EN"
              className="mt-2 w-full rounded-lg border border-border bg-surface-raised px-3 py-2 text-sm outline-none focus:border-accent"
            />
          </fieldset>

          <fieldset className="rounded-lg border border-border p-3">
            <legend className="px-1 text-xs font-medium text-accent">
              Unity Developer view (tuỳ chọn)
            </legend>
            <input
              value={draft.subtitle_dev ?? ""}
              onChange={(e) => setDraft({ ...draft, subtitle_dev: e.target.value })}
              placeholder="Phụ đề VI"
              className="w-full rounded-lg border border-border bg-surface-raised px-3 py-2 text-sm outline-none focus:border-accent"
            />
            <input
              value={draft.subtitle_dev_en ?? ""}
              onChange={(e) => setDraft({ ...draft, subtitle_dev_en: e.target.value })}
              placeholder="Subtitle EN"
              className="mt-2 w-full rounded-lg border border-border bg-surface-raised px-3 py-2 text-sm outline-none focus:border-accent"
            />
            <textarea
              value={draft.description_dev ?? ""}
              onChange={(e) => setDraft({ ...draft, description_dev: e.target.value })}
              rows={3}
              placeholder="Mô tả VI (góc nhìn kỹ thuật)"
              className="mt-2 w-full rounded-lg border border-border bg-surface-raised px-3 py-2 text-sm outline-none focus:border-accent"
            />
            <textarea
              value={draft.description_dev_en ?? ""}
              onChange={(e) => setDraft({ ...draft, description_dev_en: e.target.value })}
              rows={3}
              placeholder="Description EN (technical angle)"
              className="mt-2 w-full rounded-lg border border-border bg-surface-raised px-3 py-2 text-sm outline-none focus:border-accent"
            />
          </fieldset>

          <div className="grid gap-3 sm:grid-cols-2">
            <input
              value={draft.tags.join(", ")}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  tags: e.target.value
                    .split(",")
                    .map((t) => t.trim())
                    .filter(Boolean),
                })
              }
              placeholder="Tags, phân cách bởi dấu phẩy"
              className="rounded-lg border border-border bg-surface-raised px-3 py-2 text-sm outline-none focus:border-accent"
            />
            <input
              value={draft.metric_label}
              onChange={(e) => setDraft({ ...draft, metric_label: e.target.value })}
              placeholder="Chỉ số (vd: 10K+ downloads)"
              className="rounded-lg border border-border bg-surface-raised px-3 py-2 text-sm outline-none focus:border-accent"
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              value={draft.image_url}
              onChange={(e) => setDraft({ ...draft, image_url: e.target.value })}
              placeholder="Link ảnh/thumbnail"
              className="rounded-lg border border-border bg-surface-raised px-3 py-2 text-sm outline-none focus:border-accent"
            />
            <input
              value={draft.link_live}
              onChange={(e) => setDraft({ ...draft, link_live: e.target.value })}
              placeholder="Link dự án (Google Play, itch.io...)"
              className="rounded-lg border border-border bg-surface-raised px-3 py-2 text-sm outline-none focus:border-accent"
            />
          </div>
          <div className="flex gap-4 text-sm">
            {(["design", "dev"] as Role[]).map((r) => (
              <label key={r} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={draft.roles.includes(r)}
                  onChange={() => toggleRole(r)}
                />
                {r}
              </label>
            ))}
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

      <ul className="space-y-3">
        {items.map((item) => (
          <li key={item.id} className="card flex items-start justify-between gap-4 rounded-2xl p-4">
            <div>
              <p className="font-medium">{item.title}</p>
              <p className="font-mono text-xs text-accent">{item.subtitle}</p>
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
          </li>
        ))}
      </ul>
    </div>
  );
}
