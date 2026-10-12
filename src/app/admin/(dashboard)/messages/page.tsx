"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Message = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  created_at: string;
};

export default function AdminMessagesPage() {
  const [items, setItems] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const supabase = createClient();
    supabase
      .from("messages")
      .select("*")
      .order("created_at", { ascending: false })
      .then(({ data }) => {
        setItems(data ?? []);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="text-muted">Đang tải…</p>;

  return (
    <div className="max-w-2xl space-y-4">
      <h1 className="text-xl font-semibold">Tin nhắn liên hệ</h1>
      {items.length === 0 && <p className="text-sm text-muted">Chưa có tin nhắn nào.</p>}
      <ul className="space-y-3">
        {items.map((m) => (
          <li key={m.id} className="card rounded-2xl p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-medium">
                {m.name} <span className="text-muted">· {m.email}</span>
              </p>
              <span className="font-mono text-xs text-muted">
                {new Date(m.created_at).toLocaleString("vi-VN")}
              </span>
            </div>
            {m.subject && <p className="font-mono mt-1 text-xs text-accent">{m.subject}</p>}
            <p className="mt-2 text-sm text-foreground/85">{m.message}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
