"use client";

import { useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";

const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
export function AdminFileUpload({ value, kind, label, onChange, onBusyChange, disabled = false }: {
  value: string; kind: "image" | "cv"; label: string;
  onChange: (url: string) => void; onBusyChange: (busy: boolean) => void; disabled?: boolean;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [filename, setFilename] = useState("");
  async function upload(file: File) {
    setError("");
    const allowed = kind === "cv" ? ["application/pdf"] : IMAGE_TYPES;
    if (!allowed.includes(file.type)) { setError(kind === "cv" ? "Vui lòng chọn file PDF." : "Chọn ảnh JPG, PNG, WebP hoặc GIF."); return; }
    if (file.size === 0 || file.size > 10 * 1024 * 1024) { setError("File phải có dung lượng từ 1 byte đến 10 MB."); return; }
    setBusy(true);
    onBusyChange(true);
    try {
      const supabase = createClient();
      const { data: { user }, error: authError } = await supabase.auth.getUser();
      if (authError || !user) throw new Error("Vui lòng đăng nhập lại.");
      const extension = ({ "application/pdf": "pdf", "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/gif": "gif" } as Record<string, string>)[file.type];
      const path = `${user.id}/${kind}/${crypto.randomUUID()}.${extension}`;
      const { error: uploadError } = await supabase.storage.from("portfolio-assets").upload(path, file, { contentType: file.type, upsert: false });
      if (uploadError) throw new Error("Không tải được file. Kiểm tra kết nối và cấu hình Storage (migration 005).");
      const { data } = supabase.storage.from("portfolio-assets").getPublicUrl(path);
      onChange(data.publicUrl);
      setFilename(file.name);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Tải file thất bại. Hãy thử lại.");
    } finally {
      setBusy(false);
      onBusyChange(false);
      if (input.current) input.current.value = "";
    }
  }
  return (
    <div className="space-y-2">
      <p className="text-sm font-medium text-muted">{label}</p>
      <input ref={input} type="file" className="hidden" aria-label={label} accept={kind === "cv" ? "application/pdf,.pdf" : IMAGE_TYPES.join(",")} onChange={(e) => { const file = e.target.files?.[0]; if (file) void upload(file); }} disabled={disabled || busy} />
      <button type="button" disabled={disabled || busy} onClick={() => input.current?.click()} className="rounded-lg border border-border px-4 py-2 text-sm hover:border-accent disabled:opacity-50">{busy ? "Đang tải lên…" : value ? "Chọn file thay thế" : "Chọn file từ máy"}</button>
      <p className="text-xs text-muted">{kind === "cv" ? "PDF" : "JPG, PNG, WebP, GIF"} · tối đa 10 MB. Bấm Lưu sau khi tải xong để cập nhật website.</p>
      {value && <div className="space-y-2">
        {kind === "image" && <img src={value} alt={label} className="max-h-36 max-w-full border border-border object-contain" /> /* eslint-disable-line @next/next/no-img-element */}
        <a href={value} target="_blank" rel="noopener noreferrer" className="block break-all text-xs text-accent underline">{filename || (kind === "cv" ? "Xem CV hiện tại" : "Xem ảnh hiện tại")}</a>
      </div>}
      {error && <p role="alert" className="text-sm text-red-400">{error}</p>}
    </div>
  );
}
