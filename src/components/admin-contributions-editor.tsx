"use client";
import type { Bullet, JobRole } from "@/lib/types";
export function AdminContributionsEditor({ value, roles, onChange }: { value: Bullet[]; roles: JobRole[]; onChange: (items: Bullet[]) => void }) {
  function update(index: number, patch: Partial<Bullet>) { onChange(value.map((item, i) => i === index ? { ...item, ...patch } : item)); }
  return <fieldset className="space-y-3 border border-border p-3">
    <legend>Đóng góp cá nhân theo role</legend>
    <p className="text-xs text-muted">Chỉ ghi phần bạn trực tiếp thực hiện, tách khỏi tính năng/kết quả chung của nhóm. Mỗi dòng cần chọn role hiển thị.</p>
    {value.map((item, index) => <div key={index} className="space-y-2 border border-border p-3">
      <textarea aria-label={`Đóng góp ${index + 1} VI`} placeholder="Bạn trực tiếp làm gì? (VI)" value={item.text} onChange={(e) => update(index, { text: e.target.value })} className="w-full bg-surface-raised p-2" />
      <textarea aria-label={`Đóng góp ${index + 1} EN`} placeholder="Your contribution (EN)" value={item.text_en ?? ""} onChange={(e) => update(index, { text_en: e.target.value })} className="w-full bg-surface-raised p-2" />
      <div className="flex flex-wrap gap-3 text-xs">{roles.map((job) => <label key={job.id}><input type="checkbox" checked={item.roles.includes(job.id)} onChange={() => update(index, { roles: item.roles.includes(job.id) ? item.roles.filter((id) => id !== job.id) : [...item.roles, job.id] })} /> {job.name}</label>)}</div>
      <button type="button" onClick={() => onChange(value.filter((_, i) => i !== index))}>Xoá dòng</button>
    </div>)}
    <button type="button" className="text-accent" onClick={() => onChange([...value, { text: "", text_en: "", roles: roles.map((job) => job.id) }])}>+ Thêm đóng góp</button>
  </fieldset>;
}
