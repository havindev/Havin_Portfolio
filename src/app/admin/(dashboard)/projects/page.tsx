"use client";

import { useEffect, useState } from "react";
import { AdminContributionsEditor } from "@/components/admin-contributions-editor";
import { AdminTagsEditor } from "@/components/admin-tags-editor";
import { useAdminRoles } from "@/components/admin-role-options";
import { AdminFileUpload } from "@/components/admin-file-upload";
import { AdminSortableList } from "@/components/admin-sortable-list";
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
  const jobRoles = useAdminRoles();
  const [saveError, setSaveError] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploads, setUploads] = useState(0);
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
    setDraft({ ...EMPTY, sort_order: Math.max(-1, ...items.map((item) => item.sort_order)) + 1 });
    setEditingId("new");
  }

  function startEdit(item: Project) {
    setDraft(item);
    setEditingId(item.id);
  }

  async function save() {
    if (uploads > 0 || saving) return;
    setSaving(true);
    setSaveError("");
    const tags = Array.from(new Map(draft.tags.map((tag) => tag.trim()).filter(Boolean).map((tag) => [tag.toLocaleLowerCase(), tag])).values());
    const supabase = createClient();
    try {
      const payload = { ...draft, tags };
      const { error } = editingId === "new"
        ? await supabase.from("projects").insert(payload)
        : await supabase.from("projects").update(payload).eq("id", editingId!);
      if (error) throw error;
      setEditingId(null);
      await refresh();
    } catch {
      setSaveError("Không lưu được dự án. Hãy thử lại.");
    } finally { setSaving(false); }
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
          disabled={uploads > 0 || saving}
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

          <label className="block space-y-2 text-sm">Quy mô nhóm (để trống nếu chưa xác nhận)
            <input type="number" min="1" step="1" value={draft.team_size ?? ""} onChange={(e) => setDraft({ ...draft, team_size: e.target.value ? Number(e.target.value) : null })} className="ml-2 border border-border bg-surface-raised p-2" />
          </label>
          <AdminFileUpload label="Ảnh bìa dự án (ảnh ngang / screenshot)" kind="image" value={draft.cover_url ?? ""} onBusyChange={(busy) => setUploads((count) => count + (busy ? 1 : -1))} onChange={(url) => setDraft((current) => ({ ...current, cover_url: url }))} />
          <label className="block space-y-2 text-sm">Video demo YouTube
            <input value={draft.video_url ?? ""} onChange={(e) => setDraft({ ...draft, video_url: e.target.value })} placeholder="https://youtu.be/..." className="w-full border border-border bg-surface-raised p-3" />
          </label>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={draft.featured ?? false} onChange={(e) => setDraft({ ...draft, featured: e.target.checked })} /> Dự án tiêu biểu (nếu nhiều mục được chọn, ưu tiên mục có thứ tự đầu tiên)</label>
          <AdminContributionsEditor value={draft.contributions ?? []} roles={jobRoles.filter((role) => draft.roles.includes(role.id))} onChange={(contributions) => setDraft((current) => ({ ...current, contributions }))} />
          <AdminTagsEditor key={editingId} value={draft.tags} suggestions={Array.from(new Set(items.flatMap((item) => item.tags)))} onChange={(tags) => setDraft((current) => ({ ...current, tags }))} />
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              value={draft.metric_label}
              onChange={(e) => setDraft({ ...draft, metric_label: e.target.value })}
              placeholder="Chỉ số (vd: 10K+ downloads)"
              className="rounded-lg border border-border bg-surface-raised px-3 py-2 text-sm outline-none focus:border-accent"
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <AdminFileUpload label="Ảnh dự án / thumbnail" kind="image" value={draft.image_url} onBusyChange={(busy) => setUploads((count) => count + (busy ? 1 : -1))} onChange={(url) => setDraft((current) => ({ ...current, image_url: url }))} />
            <input
              value={draft.link_live}
              onChange={(e) => setDraft({ ...draft, link_live: e.target.value })}
              placeholder="Link dự án (Google Play, itch.io...)"
              className="rounded-lg border border-border bg-surface-raised px-3 py-2 text-sm outline-none focus:border-accent"
            />
          </div>
          <div className="flex flex-wrap gap-4 text-sm">
            {jobRoles.map(({ id: r, name }) => (
              <label key={r} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={draft.roles.includes(r)}
                  onChange={() => toggleRole(r)}
                />
                {name}
              </label>
            ))}
          </div>
          {saveError && <p role="alert" className="text-red-400">{saveError}</p>}
          <div className="flex gap-2">
            <button
              disabled={uploads > 0 || saving}
              onClick={save}
              className="rounded-full bg-accent px-4 py-2 text-sm font-medium text-black"
            >
              Lưu
            </button>
            <button
              disabled={uploads > 0 || saving}
              onClick={() => setEditingId(null)}
              className="rounded-full border border-border px-4 py-2 text-sm text-muted"
            >
              Huỷ
            </button>
          </div>
        </div>
      )}

      <fieldset disabled={uploads > 0 || saving} className="min-w-0">
      <AdminSortableList items={items} table="projects" onChange={setItems} disabled={!!editingId || uploads > 0}>
        {(item) => (
          <div className="card flex items-start justify-between gap-4 rounded-2xl p-4">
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
          </div>
        )}
      </AdminSortableList>
      </fieldset>
    </div>
  );
}
