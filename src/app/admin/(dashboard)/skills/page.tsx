"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Skill } from "@/lib/types";

const CATEGORIES: Skill["category"][] = ["design", "engineering", "tools"];

export default function AdminSkillsPage() {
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
    const count = skills.filter((s) => s.category === newCategory).length;
    await supabase
      .from("skills")
      .insert({ name: newName.trim(), category: newCategory, sort_order: count });
    setNewName("");
    refresh();
  }

  async function removeSkill(id: string) {
    const supabase = createClient();
    await supabase.from("skills").delete().eq("id", id);
    refresh();
  }

  async function renameSkill(id: string, patch: Partial<Pick<Skill, "name" | "name_en">>) {
    const supabase = createClient();
    await supabase.from("skills").update(patch).eq("id", id);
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
              {c}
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

      {CATEGORIES.map((cat) => (
        <div key={cat}>
          <h2 className="font-mono mb-2 text-xs uppercase tracking-wide text-accent">{cat}</h2>
          <ul className="space-y-2">
            {skills
              .filter((s) => s.category === cat)
              .map((s) => (
                <li key={s.id} className="flex items-center gap-2">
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
                </li>
              ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
