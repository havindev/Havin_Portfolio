"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { useLocale } from "@/components/locale-context";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { useSound } from "@/components/sound-context";
import { pick } from "@/lib/i18n";
import type { Profile } from "@/lib/types";

type Status = "idle" | "sending" | "sent" | "error";

export function Contact({ profile }: { profile: Profile }) {
  const [status, setStatus] = useState<Status>("idle");
  const [showAchievement, setShowAchievement] = useState(false);
  const { locale, t } = useLocale();
  const { playBlip } = useSound();

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("failed");
      setStatus("sent");
      form.reset();
      playBlip("success");
      setShowAchievement(true);
      setTimeout(() => setShowAchievement(false), 4500);
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="mx-auto max-w-4xl px-6 py-24">
      <SectionHeading index="06" title={t.sectionContact} />
      <Reveal className="grid gap-8 sm:grid-cols-5">
        <div className="space-y-4 sm:col-span-2">
          <p className="text-sm leading-relaxed text-muted">{t.contactIntro}</p>
          <div className="space-y-3 text-sm">
            <a href={`mailto:${profile.email}`} className="flex items-center gap-2 hover:text-accent">
              <Image src="/icons/mail.png" alt="" width={18} height={18} /> {profile.email}
            </a>
            <a href={`tel:${profile.phone}`} className="flex items-center gap-2 hover:text-accent">
              <Image src="/icons/phone.png" alt="" width={18} height={18} /> {profile.phone}
            </a>
            <div className="flex items-center gap-2 text-muted">
              <Image src="/icons/map-pin.png" alt="" width={18} height={18} />{" "}
              {pick(profile.location, profile.location_en, locale)}
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="card space-y-4 p-6 sm:col-span-3">
          <div className="grid gap-4 sm:grid-cols-2">
            <input
              name="name"
              required
              placeholder={t.formName}
              className="border-[3px] border-ink bg-surface-raised px-4 py-2.5 text-sm outline-none focus:border-accent"
            />
            <input
              name="email"
              type="email"
              required
              placeholder={t.formEmail}
              className="border-[3px] border-ink bg-surface-raised px-4 py-2.5 text-sm outline-none focus:border-accent"
            />
          </div>
          <input
            name="subject"
            placeholder={t.formSubject}
            className="w-full border-[3px] border-ink bg-surface-raised px-4 py-2.5 text-sm outline-none focus:border-accent"
          />
          <textarea
            name="message"
            required
            rows={4}
            placeholder={t.formMessage}
            className="w-full border-[3px] border-ink bg-surface-raised px-4 py-2.5 text-sm outline-none focus:border-accent"
          />
          <button
            type="submit"
            disabled={status === "sending"}
            className="pixel-btn font-pixel bg-accent px-5 py-2.5 text-[11px] text-ink disabled:opacity-50"
          >
            {status === "sending" ? t.formSending : t.formSubmit}
          </button>
          {status === "sent" && <p className="text-sm text-accent">{t.formSuccess}</p>}
          {status === "error" && <p className="text-sm text-red-400">{t.formError}</p>}
        </form>
      </Reveal>

      {showAchievement && (
        <div
          role="status"
          className="card font-pixel fixed bottom-20 left-5 z-50 flex items-center gap-3 bg-surface px-4 py-3 text-foreground"
          style={{ borderColor: "var(--accent)" }}
        >
          <Image src="/projects/orynthals-icon.png" alt="" width={28} height={28} className="pixelated" />
          <div>
            <p className="text-[10px] text-accent">{t.achievementTitle}</p>
            <p className="font-mono text-xs text-muted">{t.achievementBody}</p>
          </div>
        </div>
      )}
    </section>
  );
}
