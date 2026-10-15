"use client";

import { useState } from "react";

export function AdminTagsEditor({ value, suggestions, onChange }: {
  value: string[]; suggestions: string[]; onChange: (tags: string[]) => void;
}) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  function add(raw: string) {
    const tag = raw.trim();
    if (!tag) return;
    if (value.some((existing) => existing.toLocaleLowerCase() === tag.toLocaleLowerCase())) {
      setError("Tag này đã có trong dự án."); return;
    }
    onChange([...value, tag]); setText(""); setError("");
  }
  function move(index: number, offset: number) {
    const tags = [...value];
    [tags[index], tags[index + offset]] = [tags[index + offset], tags[index]];
    onChange(tags);
  }
  return (
    <fieldset className="space-y-3 rounded-lg border border-border p-3">
      <legend className="px-1 text-sm text-accent">Tags dự án & bộ lọc</legend>
      <p className="text-xs text-muted">Tự đặt nhãn thể loại, công nghệ hoặc lĩnh vực. Nhãn này xuất hiện trên thẻ dự án và tự tạo nút lọc phía trên website cho role đang xem. Xoá tag khỏi mọi dự án thì nút lọc đó biến mất.</p>
      <ul className="space-y-2">
        {value.map((tag, index) => <li key={index} className="flex flex-wrap items-center gap-2">
          <input aria-label={`Tên tag ${index + 1}`} value={tag} onChange={(e) => { const tags = [...value]; tags[index] = e.target.value; onChange(tags); }} className="min-w-0 flex-1 border border-border bg-surface-raised px-3 py-2 text-sm" />
          <button type="button" aria-label={`Đưa tag ${index + 1} lên`} disabled={index === 0} onClick={() => move(index, -1)} className="px-2 py-2 disabled:opacity-30">↑</button>
          <button type="button" aria-label={`Đưa tag ${index + 1} xuống`} disabled={index === value.length - 1} onClick={() => move(index, 1)} className="px-2 py-2 disabled:opacity-30">↓</button>
          <button type="button" aria-label={`Xoá tag ${index + 1}`} onClick={() => onChange(value.filter((_, i) => i !== index))} className="px-2 py-2 text-sm text-red-400">Xoá</button>
        </li>)}
      </ul>
      <div className="flex gap-2">
        <input aria-label="Tag mới" value={text} onChange={(e) => setText(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); add(text); } }} placeholder="Ví dụ: Digital Marketing, 3D Modeling" className="min-w-0 flex-1 border border-border bg-surface-raised px-3 py-2 text-sm" />
        <button type="button" onClick={() => add(text)} className="px-3 py-2 text-sm text-accent">+ Thêm tag</button>
      </div>
      {error && <p role="alert" className="text-xs text-red-400">{error}</p>}
      {suggestions.some((tag) => !value.some((v) => v.toLocaleLowerCase() === tag.toLocaleLowerCase())) && <div className="flex flex-wrap gap-2">
        <span className="text-xs text-muted">Dùng tag có sẵn:</span>
        {suggestions.filter((tag) => !value.some((v) => v.toLocaleLowerCase() === tag.toLocaleLowerCase())).map((tag) => <button key={tag} type="button" onClick={() => add(tag)} className="border border-border px-2 py-1 text-xs text-accent">+ {tag}</button>)}
      </div>}
      <p className="text-xs text-muted">Bấm Lưu dự án để áp dụng. Thứ tự tag trên thẻ theo danh sách này; bộ lọc gom theo thứ tự dự án.</p>
    </fieldset>
  );
}
