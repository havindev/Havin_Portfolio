"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";
import { defaultContent } from "@/lib/default-content";
import { AdminFileUpload } from "@/components/admin-file-upload";
import { getJobRoles } from "@/lib/roles";
import type { Profile, JobRole } from "@/lib/types";

export default function AdminProfilePage() {
  const draggedRole = useRef<string | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [uploads, setUploads] = useState(0);
  const uploadBusy = (busy: boolean) => setUploads((count) => count + (busy ? 1 : -1));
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
        const loaded = data ?? defaultContent.profile;
        setProfile({ ...loaded, job_roles: getJobRoles(loaded).map((job) => ({ ...job, stats: job.stats ?? ((job.id === "design" || job.id === "dev") ? loaded.stats : []) })) });
        setLoading(false);
      });
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!profile || uploads > 0) return;
    for (const job of profile.job_roles ?? []) {
      if (!job.name.trim() || !/^#[0-9a-f]{6}$/i.test(job.color)) {
        setError("Mỗi role cần tên và màu hợp lệ.");
        return;
      }
      for (const url of [job.cv_url, job.cv_url_en]) {
        if (url.trim() && !/^(https?:\/\/|\/(?!\/))/i.test(url.trim())) {
          setError("Link CV phải bắt đầu bằng https://, http:// hoặc /.");
          return;
        }
      }
    }
    setSaving(true);
    setError("");
    setSavedAt(null);

    const supabase = createClient();
    const payload = { ...profile };
    const isNew = profile.id === "default";
    if (isNew) delete (payload as Partial<Profile>).id;

    const { data, error } = isNew
      ? await supabase.from("profile").insert(payload).select().single()
      : await supabase.from("profile").update(payload).eq("id", profile.id).select().single();

    setSaving(false);
    if (error) setError(error.message);
    if (!error && data) {
      setProfile(data);
      setSavedAt(Date.now());
    }
  }

  function moveRole(id: string, index: number) {
    if (!profile?.job_roles || saving) return;
    const roles = [...profile.job_roles];
    const from = roles.findIndex((role) => role.id === id);
    if (from < 0 || index < 0 || index >= roles.length) return;
    roles.splice(index, 0, roles.splice(from, 1)[0]);
    setProfile({ ...profile, job_roles: roles });
    setSavedAt(null);
  }

  function updateRole(index: number, patch: Partial<JobRole>) {
    if (!profile) return;
    setProfile({ ...profile, job_roles: profile.job_roles!.map((job, i) => i === index ? { ...job, ...patch } : job) });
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

      <section className="space-y-4">
        <h2 className="text-lg font-medium">Role công việc</h2>
        <p className="text-xs text-muted">Thêm role như Digital Marketing, Web / Mobile Developer, Animator, VFX Artist, 3D Modeler. Role đầu tiên là mặc định. Kéo thả role rồi bấm Lưu thay đổi. CV cần đúng ngôn ngữ; để trống sẽ ẩn nút tải.</p>
        {profile.job_roles?.map((job, index) => (
          <fieldset key={job.id} onDragOver={(e) => { if (draggedRole.current) e.preventDefault(); }} onDrop={(e) => { e.preventDefault(); if (draggedRole.current) moveRole(draggedRole.current, index); draggedRole.current = null; }} className="card space-y-4 p-5" style={{ borderColor: job.color }}>
            <legend>{job.name || "Role mới"}</legend>
            <button type="button" draggable={!saving} onDragStart={(e) => { draggedRole.current = job.id; e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", job.id); }} onDragEnd={() => { draggedRole.current = null; }} className="cursor-grab px-3 py-2" aria-label="Kéo để sắp xếp role">⠿ Kéo để sắp xếp</button>
            <div className="grid gap-4 sm:grid-cols-2">
              {(["name", "name_en", "tagline", "tagline_en"] as const).map((key) => (
                <Field key={key} label={({ name: "Tên role (VI)", name_en: "Tên role (EN)", tagline: "Tagline (VI)", tagline_en: "Tagline (EN)", cv_url: "Link CV PDF (VI)", cv_url_en: "Link CV PDF (EN)" })[key]}>
                  <input required={key === "name"} type="text" value={job[key]} onChange={(e) => updateRole(index, { [key]: e.target.value })} className="w-full border border-border bg-surface-raised px-3 py-2" />
                </Field>
              ))}
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {(["cv_url", "cv_url_en"] as const).map((key) => <AdminFileUpload key={key} label={key === "cv_url" ? "CV tiếng Việt (PDF)" : "CV tiếng Anh (PDF)"} kind="cv" value={job[key]} disabled={saving || uploads > 0} onBusyChange={uploadBusy} onChange={(url) => setProfile((current) => current ? { ...current, job_roles: current.job_roles!.map((role) => role.id === job.id ? { ...role, [key]: url } : role) } : current)} />)}
            </div>
            <Field label="Màu nhấn"><input type="color" value={job.color} onChange={(e) => updateRole(index, { color: e.target.value })} /><span className="ml-3 font-mono">{job.color}</span></Field>
            <Field label="Giới thiệu ngắn Hero (VI)"><Textarea value={job.intro ?? ""} onChange={(v) => updateRole(index, { intro: v })} /></Field>
            <Field label="Giới thiệu ngắn Hero (EN)"><Textarea value={job.intro_en ?? ""} onChange={(v) => updateRole(index, { intro_en: v })} /></Field>
            <Field label="Giới thiệu (VI)"><Textarea value={job.summary} onChange={(v) => updateRole(index, { summary: v })} /></Field>
            <Field label="Giới thiệu (EN)"><Textarea value={job.summary_en} onChange={(v) => updateRole(index, { summary_en: v })} /></Field>
            <fieldset className="space-y-2 border border-border p-3">
              <legend>Số liệu riêng cho role</legend>
              {(job.stats ?? []).map((stat, i) => <div key={i} className="grid gap-2 sm:grid-cols-4">
                <Input value={stat.value} onChange={(value) => updateRole(index, { stats: job.stats!.map((s, n) => n === i ? { ...s, value } : s) })} />
                <Input value={stat.label} onChange={(label) => updateRole(index, { stats: job.stats!.map((s, n) => n === i ? { ...s, label } : s) })} />
                <Input value={stat.label_en ?? ""} onChange={(label_en) => updateRole(index, { stats: job.stats!.map((s, n) => n === i ? { ...s, label_en } : s) })} />
                <button type="button" onClick={() => updateRole(index, { stats: job.stats!.filter((_, n) => n !== i) })}>Xoá</button>
              </div>)}
              <p className="text-xs text-muted">Giá trị · Nhãn VI · Nhãn EN. Để danh sách trống sẽ ẩn số liệu của role.</p>
              <button type="button" className="text-accent" onClick={() => updateRole(index, { stats: [...(job.stats ?? []), { value: "", label: "", label_en: "" }] })}>+ Thêm số liệu</button>
            </fieldset>
            <div className="flex gap-4 text-sm">
              <button type="button" disabled={saving || index === 0} onClick={() => moveRole(job.id, index - 1)}>↑ Đưa lên</button>
              <button type="button" disabled={saving || index === profile.job_roles!.length - 1} onClick={() => moveRole(job.id, index + 1)}>↓ Đưa xuống</button>
              <button type="button" disabled={saving || uploads > 0 || profile.job_roles!.length === 1} onClick={() => { if (window.confirm("Xoá role này? Dự án và kinh nghiệm vẫn được giữ lại.")) setProfile({ ...profile, job_roles: profile.job_roles!.filter((r) => r.id !== job.id) }); }}>Xoá role</button>
            </div>
          </fieldset>
        ))}
        <button type="button" className="text-accent" onClick={() => setProfile({ ...profile, job_roles: [...profile.job_roles!, { id: crypto.randomUUID(), name: "", name_en: "", color: "#a78bfa", tagline: "", tagline_en: "", summary: "", summary_en: "", cv_url: "", cv_url_en: "" }] })}>+ Thêm role</button>
      </section>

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

      <AdminFileUpload label="Ảnh đại diện" kind="image" value={profile.avatar_url} disabled={saving || uploads > 0} onBusyChange={uploadBusy} onChange={(url) => setProfile((current) => current ? { ...current, avatar_url: url } : current)} />

      {error && <p role="alert" className="text-red-400">Không lưu được: {error}</p>}
      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={saving || uploads > 0}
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
