"use client";

import { useEffect, useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";
import { defaultContent } from "@/lib/default-content";
import type { Profile, Stat } from "@/lib/types";

export default function AdminProfilePage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedAt, setSavedAt] = useState<number | null>(null);

  useEffect(() => {
    const supabase = createClient();
    supabase
      .from("profile")
      .select("*")
      .limit(1)
      .maybeSingle()
      .then(({ data }) => {
        setProfile(data ?? defaultContent.profile);
        setLoading(false);
      });
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!profile) return;
    setSaving(true);

    const supabase = createClient();
    const payload = { ...profile };
    const isNew = profile.id === "default";
    if (isNew) delete (payload as Partial<Profile>).id;

    const { data, error } = isNew
      ? await supabase.from("profile").insert(payload).select().single()
      : await supabase.from("profile").update(payload).eq("id", profile.id).select().single();

    setSaving(false);
    if (!error && data) {
      setProfile(data);
      setSavedAt(Date.now());
    }
  }

  function updateStat(index: number, patch: Partial<Stat>) {
    if (!profile) return;
    const stats = [...profile.stats];
    stats[index] = { ...stats[index], ...patch };
    setProfile({ ...profile, stats });
  }

  function addStat() {
    if (!profile) return;
    setProfile({ ...profile, stats: [...profile.stats, { label: "", value: "" }] });
  }

  function removeStat(index: number) {
    if (!profile) return;
    setProfile({ ...profile, stats: profile.stats.filter((_, i) => i !== index) });
  }

  if (loading || !profile) return <p className="text-muted">Đang tải…</p>;

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
      <h1 className="text-xl font-semibold">Hồ sơ & Hero</h1>

      <Field label="Họ tên">
        <Input
          value={profile.full_name}
          onChange={(v) => setProfile({ ...profile, full_name: v })}
        />
      </Field>

      <Field label="Headline (meta)">
        <Input value={profile.headline} onChange={(v) => setProfile({ ...profile, headline: v })} />
      </Field>

      <p className="text-xs text-muted">
        Mỗi trường có cặp VI / EN. Để trống ô EN thì bản tiếng Anh sẽ tự fallback về bản tiếng Việt.
      </p>

      <fieldset className="card space-y-4 rounded-2xl p-5">
        <legend className="px-1 text-sm font-medium text-accent">Tagline — Game Designer</legend>
        <Field label="VI">
          <Input
            value={profile.tagline_designer}
            onChange={(v) => setProfile({ ...profile, tagline_designer: v })}
          />
        </Field>
        <Field label="EN">
          <Input
            value={profile.tagline_designer_en ?? ""}
            onChange={(v) => setProfile({ ...profile, tagline_designer_en: v })}
          />
        </Field>
      </fieldset>

      <fieldset className="card space-y-4 rounded-2xl p-5">
        <legend className="px-1 text-sm font-medium text-accent">Tagline — Unity Developer</legend>
        <Field label="VI">
          <Input
            value={profile.tagline_developer}
            onChange={(v) => setProfile({ ...profile, tagline_developer: v })}
          />
        </Field>
        <Field label="EN">
          <Input
            value={profile.tagline_developer_en ?? ""}
            onChange={(v) => setProfile({ ...profile, tagline_developer_en: v })}
          />
        </Field>
      </fieldset>

      <fieldset className="card space-y-4 rounded-2xl p-5">
        <legend className="px-1 text-sm font-medium text-accent">Summary — Game Designer</legend>
        <Field label="VI">
          <Textarea
            value={profile.summary_designer}
            onChange={(v) => setProfile({ ...profile, summary_designer: v })}
          />
        </Field>
        <Field label="EN">
          <Textarea
            value={profile.summary_designer_en ?? ""}
            onChange={(v) => setProfile({ ...profile, summary_designer_en: v })}
          />
        </Field>
      </fieldset>

      <fieldset className="card space-y-4 rounded-2xl p-5">
        <legend className="px-1 text-sm font-medium text-accent">Summary — Unity Developer</legend>
        <Field label="VI">
          <Textarea
            value={profile.summary_developer}
            onChange={(v) => setProfile({ ...profile, summary_developer: v })}
          />
        </Field>
        <Field label="EN">
          <Textarea
            value={profile.summary_developer_en ?? ""}
            onChange={(v) => setProfile({ ...profile, summary_developer_en: v })}
          />
        </Field>
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="Email">
          <Input value={profile.email} onChange={(v) => setProfile({ ...profile, email: v })} />
        </Field>
        <Field label="Phone">
          <Input value={profile.phone} onChange={(v) => setProfile({ ...profile, phone: v })} />
        </Field>
        <Field label="Location">
          <Input
            value={profile.location}
            onChange={(v) => setProfile({ ...profile, location: v })}
          />
        </Field>
      </div>

      <fieldset className="card space-y-4 rounded-2xl p-5">
        <legend className="px-1 text-sm font-medium text-accent">CV (PDF) theo vai trò</legend>
        <p className="text-xs text-muted">
          Nút &ldquo;Tải CV&rdquo; sẽ trỏ tới CV Developer khi đang xem vai trò Unity Developer (nếu có),
          ngược lại dùng CV Designer.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="CV — Game Designer (VI)">
            <Input value={profile.cv_url} onChange={(v) => setProfile({ ...profile, cv_url: v })} />
          </Field>
          <Field label="CV — Game Designer (EN)">
            <Input
              value={profile.cv_url_en ?? ""}
              onChange={(v) => setProfile({ ...profile, cv_url_en: v })}
            />
          </Field>
          <Field label="CV — Unity Developer (VI, tuỳ chọn)">
            <Input
              value={profile.cv_url_dev ?? ""}
              onChange={(v) => setProfile({ ...profile, cv_url_dev: v })}
            />
          </Field>
          <Field label="CV — Unity Developer (EN, tuỳ chọn)">
            <Input
              value={profile.cv_url_dev_en ?? ""}
              onChange={(v) => setProfile({ ...profile, cv_url_dev_en: v })}
            />
          </Field>
        </div>
      </fieldset>

      <Field label="Link ảnh đại diện">
        <Input
          value={profile.avatar_url}
          onChange={(v) => setProfile({ ...profile, avatar_url: v })}
        />
      </Field>

      <div>
        <p className="mb-2 text-sm font-medium text-muted">Số liệu nổi bật (stats)</p>
        <div className="space-y-2">
          {profile.stats.map((s, i) => (
            <div key={i} className="flex gap-2">
              <input
                value={s.value}
                onChange={(e) => updateStat(i, { value: e.target.value })}
                placeholder="Giá trị"
                className="w-20 rounded-lg border border-border bg-surface-raised px-3 py-2 text-sm outline-none focus:border-accent"
              />
              <input
                value={s.label}
                onChange={(e) => updateStat(i, { label: e.target.value })}
                placeholder="Nhãn (VI)"
                className="flex-1 rounded-lg border border-border bg-surface-raised px-3 py-2 text-sm outline-none focus:border-accent"
              />
              <input
                value={s.label_en ?? ""}
                onChange={(e) => updateStat(i, { label_en: e.target.value })}
                placeholder="Label (EN)"
                className="flex-1 rounded-lg border border-border bg-surface-raised px-3 py-2 text-sm outline-none focus:border-accent"
              />
              <button
                type="button"
                onClick={() => removeStat(i)}
                className="rounded-lg border border-border px-3 text-sm text-muted hover:text-red-400"
              >
                Xoá
              </button>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={addStat}
          className="mt-2 text-sm text-accent hover:underline"
        >
          + Thêm số liệu
        </button>
      </div>

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={saving}
          className="rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-black disabled:opacity-50"
        >
          {saving ? "Đang lưu…" : "Lưu thay đổi"}
        </button>
        {savedAt && <span className="text-sm text-muted">Đã lưu.</span>}
      </div>
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block space-y-1.5">
      <span className="text-sm font-medium text-muted">{label}</span>
      {children}
    </label>
  );
}

function Input({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <input
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-lg border border-border bg-surface-raised px-4 py-2.5 text-sm outline-none focus:border-accent"
    />
  );
}

function Textarea({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      rows={4}
      className="w-full rounded-lg border border-border bg-surface-raised px-4 py-2.5 text-sm outline-none focus:border-accent"
    />
  );
}
