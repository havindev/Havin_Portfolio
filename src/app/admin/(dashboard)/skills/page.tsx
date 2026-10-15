"use client";

import { useEffect, useState } from "react";
import { useAdminRoles } from "@/components/admin-role-options";
import { AdminSortableList } from "@/components/admin-sortable-list";
import { createClient } from "@/lib/supabase/client";
import type { Skill } from "@/lib/types";

const CATEGORIES: Skill["category"][] = ["design", "engineering", "tools", "workflow", "soft"];

const CATEGORY_LABELS: Record<Skill["category"], string> = {
  design: "Thiết kế game", engineering: "Lập trình & Công nghệ", tools: "Công cụ",
  workflow: "Triển khai & Sản phẩm", soft: "Kỹ năng làm việc",
};

export default function AdminSkillsPage() {
  const jobRoles = useAdminRoles();
  const [newRoles, setNewRoles] = useState<string[]>([]);
  const [error, setError] = useState("");
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  const [newName, setNewName] = useState("");
  const [newCategory, setNewCategory] = useState<Skill["category"]>("design");

  async function refresh() {
    const supabase = createClient();
    const { data } = await supabase.from("skills").select("*").order("sort_order");
    setSkills(data ?? []);
    setLoading(false);
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    refresh();
  }, []);

  async function addSkill() {
    if (!newName.trim()) return;
    const supabase = createClient();
    const count = Math.max(-1, ...skills.filter((s) => s.category === newCategory).map((s) => s.sort_order)) + 1;
    const { error } = await supabase
      .from("skills")
      .insert({ name: newName.trim(), category: newCategory, sort_order: count, roles: newRoles });
    if (error) { setError("Không thêm được kỹ năng. Hãy thử lại."); return; }
    setError("");
    setNewName("");
    refresh();
  }

  async function removeSkill(id: string) {
    const supabase = createClient();
    await supabase.from("skills").delete().eq("id", id);
    refresh();
  }

  async function renameSkill(id: string, patch: Partial<Pick<Skill, "name" | "name_en" | "roles">>) {
    const supabase = createClient();
    const { error } = await supabase.from("skills").update(patch).eq("id", id);
    if (error) { setError("Không lưu được kỹ năng."); return; }
    setError("");
    setSkills((current) => current.map((skill) => skill.id === id ? { ...skill, ...patch } : skill));
  }

  if (loading) return <p className="text-muted">Đang tải…</p>;

  return (
    <div className="max-w-2xl space-y-8">
      <h1 className="text-xl font-semibold">Skills</h1>

      <div className="card flex flex-wrap gap-2 rounded-2xl p-4">
        <select
          value={newCategory}
          onChange={(e) => setNewCategory(e.target.value as Skill["category"])}
          className="rounded-lg border border-border bg-surface-raised px-3 py-2 text-sm outline-none"
        >
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {CATEGORY_LABELS[c]}
            </option>
          ))}
        </select>
        <input
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="Tên kỹ năng mới"
          className="flex-1 rounded-lg border border-border bg-surface-raised px-3 py-2 text-sm outline-none focus:border-accent"
        />
        <button
          onClick={addSkill}
          className="rounded-full bg-accent px-4 py-2 text-sm font-medium text-black"
        >
          Thêm
        </button>
      </div>

      {error && <p role="alert" className="text-red-400">{error}</p>}
      <fieldset className="flex flex-wrap gap-3 text-sm"><legend>Role cho kỹ năng mới</legend>
        {jobRoles.map((job) => <label key={job.id}><input type="checkbox" checked={newRoles.includes(job.id)} onChange={() => setNewRoles((roles) => roles.includes(job.id) ? roles.filter((id) => id !== job.id) : [...roles, job.id])} /> {job.name}</label>)}
      </fieldset>
      {CATEGORIES.map((cat) => (
        <div key={cat}>
          <h2 className="font-mono mb-2 text-xs uppercase tracking-wide text-accent">{CATEGORY_LABELS[cat]}</h2>
          <AdminSortableList items={skills.filter((s) => s.category === cat)} table="skills" onChange={(ordered) => setSkills((current) => [...current.filter((s) => s.category !== cat), ...ordered])}>
              {(s) => (
                <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    defaultValue={s.name}
                    onBlur={(e) => renameSkill(s.id, { name: e.target.value })}
                    placeholder="VI"
                    className="flex-1 rounded-lg border border-border bg-surface-raised px-3 py-2 text-sm outline-none focus:border-accent"
                  />
                  <input
                    defaultValue={s.name_en ?? ""}
                    onBlur={(e) => renameSkill(s.id, { name_en: e.target.value })}
                    placeholder="EN"
                    className="flex-1 rounded-lg border border-border bg-surface-raised px-3 py-2 text-sm outline-none focus:border-accent"
                  />
                  <button
                    onClick={() => removeSkill(s.id)}
                    className="rounded-lg border border-border px-3 py-2 text-sm text-muted hover:text-red-400"
                  >
                    Xoá
                  </button>
                </div>
                <div className="flex flex-wrap gap-3 text-xs">
                  {jobRoles.map((job) => <label key={job.id}><input type="checkbox" checked={(s.roles ?? ["design", "dev"]).includes(job.id)} onChange={() => { const roles = s.roles ?? ["design", "dev"]; void renameSkill(s.id, { roles: roles.includes(job.id) ? roles.filter((id) => id !== job.id) : [...roles, job.id] }); }} /> {job.name}</label>)}
                </div>
                </div>
              )}
          </AdminSortableList>
        </div>
      ))}
    </div>
  );
}
