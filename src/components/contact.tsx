"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { SocialLinks } from "@/components/social-links";
import { useLocale } from "@/components/locale-context";
import { PixelMailIcon, PixelPhoneIcon, PixelPinIcon } from "@/components/pixel-icons";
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
      const result = await res.json();
      if (!result.persisted) throw new Error("not persisted");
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
            <a href={`mailto:${profile.email}`} className="flex min-w-0 items-center gap-2 break-all hover:text-accent">
              <PixelMailIcon size={16} className="shrink-0 text-accent" /> {profile.email}
            </a>
            <a href={`tel:${profile.phone}`} className="flex min-w-0 items-center gap-2 break-all hover:text-accent">
              <PixelPhoneIcon size={16} className="shrink-0 text-accent" /> {profile.phone}
            </a>
            <div className="flex items-center gap-2 text-muted">
              <PixelPinIcon size={16} className="shrink-0 text-accent" />{" "}
              {pick(profile.location, profile.location_en, locale)}
            </div>
          </div>
          <SocialLinks />
        </div>

        <form aria-busy={status === "sending"} onSubmit={handleSubmit} className="card space-y-4 p-6 sm:col-span-3">
          <div className="grid gap-4 sm:grid-cols-2">
            <label htmlFor="contact-name" className="block min-w-0 space-y-2 text-sm text-foreground/90">
            <span>{t.formName}</span>
            <input
              name="name" autoComplete="name" id="contact-name"
              required
              placeholder={t.formName}
              className="w-full min-w-0 border-[3px] border-ink bg-surface-raised px-4 py-2.5 text-sm outline-none focus:border-accent"
            />
          </label>
            <label htmlFor="contact-email" className="block min-w-0 space-y-2 text-sm text-foreground/90">
            <span>{t.formEmail}</span>
            <input
              name="email" autoComplete="email" id="contact-email"
              type="email"
              required
              placeholder={t.formEmail}
              className="w-full min-w-0 border-[3px] border-ink bg-surface-raised px-4 py-2.5 text-sm outline-none focus:border-accent"
            />
          </label>
          </div>
          <label htmlFor="contact-subject" className="block min-w-0 space-y-2 text-sm text-foreground/90">
            <span>{t.formSubject}</span>
            <input
            name="subject" id="contact-subject"
            placeholder={t.formSubject}
            className="w-full min-w-0 border-[3px] border-ink bg-surface-raised px-4 py-2.5 text-sm outline-none focus:border-accent"
          />
          </label>
          <label htmlFor="contact-message" className="block min-w-0 space-y-2 text-sm text-foreground/90">
            <span>{t.formMessage}</span>
            <textarea
            name="message" id="contact-message"
            required
            rows={4}
            placeholder={t.formMessage}
            className="w-full min-w-0 border-[3px] border-ink bg-surface-raised px-4 py-2.5 text-sm outline-none focus:border-accent"
          />
          </label>
          <button
            type="submit"
            disabled={status === "sending"}
            className="pixel-btn font-pixel bg-accent px-5 py-2.5 text-[11px] text-ink disabled:opacity-50"
          >
            {status === "sending" ? t.formSending : t.formSubmit}
          </button>
          {status === "sent" && <p role="status" className="text-sm text-accent">{t.formSuccess}</p>}
          {status === "error" && <p role="alert" className="text-sm text-red-400">{t.formError}</p>}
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

