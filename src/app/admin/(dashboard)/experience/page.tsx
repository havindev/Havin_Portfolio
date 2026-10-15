"use client";

import { useEffect, useState } from "react";
import { useAdminRoles } from "@/components/admin-role-options";
import { AdminSortableList } from "@/components/admin-sortable-list";
import { createClient } from "@/lib/supabase/client";
import type { Bullet, Experience, Role } from "@/lib/types";

const EMPTY: Omit<Experience, "id"> = {
  title: "",
  company: "",
  period: "",
  bullets: [],
  roles: ["design", "dev"],
  sort_order: 0,
};

const EMPTY_BULLET: Bullet = { text: "", text_en: "", roles: ["design", "dev"] };

export default function AdminExperiencePage() {
  const jobRoles = useAdminRoles();
  const [items, setItems] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | "new" | null>(null);
  const [draft, setDraft] = useState<Omit<Experience, "id">>(EMPTY);

  async function refresh() {
    const supabase = createClient();
    const { data } = await supabase.from("experiences").select("*").order("sort_order");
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

  function startEdit(item: Experience) {
    setDraft(item);
    setEditingId(item.id);
  }

  async function save() {
    const supabase = createClient();
    if (editingId === "new") {
      await supabase.from("experiences").insert(draft);
    } else if (editingId) {
      await supabase.from("experiences").update(draft).eq("id", editingId);
    }
    setEditingId(null);
    refresh();
  }

  async function remove(id: string) {
    const supabase = createClient();
    await supabase.from("experiences").delete().eq("id", id);
    refresh();
  }

  function toggleRole(role: Role) {
    setDraft((d) => ({
      ...d,
      roles: d.roles.includes(role) ? d.roles.filter((r) => r !== role) : [...d.roles, role],
    }));
  }

  function updateBullet(index: number, patch: Partial<Bullet>) {
    setDraft((d) => {
      const bullets = [...d.bullets];
      bullets[index] = { ...bullets[index], ...patch };
      return { ...d, bullets };
    });
  }

  function toggleBulletRole(index: number, role: Role) {
    setDraft((d) => {
      const bullets = [...d.bullets];
      const b = bullets[index];
      bullets[index] = {
        ...b,
        roles: b.roles.includes(role) ? b.roles.filter((r) => r !== role) : [...b.roles, role],
      };
      return { ...d, bullets };
    });
  }

  function addBullet() {
    setDraft((d) => ({ ...d, bullets: [...d.bullets, { ...EMPTY_BULLET }] }));
  }

  function removeBullet(index: number) {
    setDraft((d) => ({ ...d, bullets: d.bullets.filter((_, i) => i !== index) }));
  }

  if (loading) return <p className="text-muted">Đang tải…</p>;

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Experience</h1>
        <button
          onClick={startNew}
          className="rounded-full bg-accent px-4 py-2 text-sm font-medium text-black"
        >
          + Thêm mục
        </button>
      </div>

      {editingId && (
        <div className="card space-y-4 rounded-2xl p-5">
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              value={draft.title}
              onChange={(e) => setDraft({ ...draft, title: e.target.value })}
              placeholder="Chức danh"
              className="rounded-lg border border-border bg-surface-raised px-3 py-2 text-sm outline-none focus:border-accent"
            />
            <input
              value={draft.period}
              onChange={(e) => setDraft({ ...draft, period: e.target.value })}
              placeholder="Thời gian (vd: 02/2026 – 09/2026)"
              className="rounded-lg border border-border bg-surface-raised px-3 py-2 text-sm outline-none focus:border-accent"
            />
          </div>
          <input
            value={draft.company}
            onChange={(e) => setDraft({ ...draft, company: e.target.value })}
            placeholder="Công ty / Dự án"
            className="w-full rounded-lg border border-border bg-surface-raised px-3 py-2 text-sm outline-none focus:border-accent"
          />

          <div>
            <p className="mb-2 text-sm font-medium text-muted">
              Mục này hiện cho vai trò (ẩn hoàn toàn nếu bỏ chọn tất cả)
            </p>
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
          </div>

          <div>
            <p className="mb-2 text-sm font-medium text-muted">
              Gạch đầu dòng — mỗi dòng chỉ hiện với vai trò được tick (vd: bullet kỹ thuật chỉ tick
              &ldquo;dev&rdquo;, bullet thiết kế chỉ tick &ldquo;design&rdquo;, bullet dùng chung thì tick cả hai)
            </p>
            <div className="space-y-3">
              {draft.bullets.map((b, i) => (
                <div key={i} className="rounded-lg border border-border p-3">
                  <textarea
                    value={b.text}
                    onChange={(e) => updateBullet(i, { text: e.target.value })}
                    placeholder="Nội dung (VI)"
                    rows={2}
                    className="w-full rounded-lg border border-border bg-surface-raised px-3 py-2 text-sm outline-none focus:border-accent"
                  />
                  <textarea
                    value={b.text_en ?? ""}
                    onChange={(e) => updateBullet(i, { text_en: e.target.value })}
                    placeholder="Content (EN)"
                    rows={2}
                    className="mt-2 w-full rounded-lg border border-border bg-surface-raised px-3 py-2 text-sm outline-none focus:border-accent"
                  />
                  <div className="mt-2 flex items-center justify-between">
                    <div className="flex flex-wrap gap-4 text-sm">
                      {jobRoles.map(({ id: r, name }) => (
                        <label key={r} className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={b.roles.includes(r)}
                            onChange={() => toggleBulletRole(i, r)}
                          />
                          {name}
                        </label>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeBullet(i)}
                      className="text-sm text-muted hover:text-red-400"
                    >
                      Xoá dòng
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={addBullet}
              className="mt-2 text-sm text-accent hover:underline"
            >
              + Thêm gạch đầu dòng
            </button>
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

      <AdminSortableList items={items} table="experiences" onChange={setItems} disabled={!!editingId}>
        {(item) => (
          <div className="card flex items-start justify-between gap-4 rounded-2xl p-4">
            <div>
              <p className="font-medium">{item.title}</p>
              <p className="font-mono text-xs text-accent">
                {item.company} · {item.period}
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
