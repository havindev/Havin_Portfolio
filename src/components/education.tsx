"use client";

import { useLocale } from "@/components/locale-context";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { pick } from "@/lib/i18n";
import type { Education as EducationType } from "@/lib/types";

export function Education({ education }: { education: EducationType[] }) {
  const { locale, t } = useLocale();
  const sorted = [...education].sort((a, b) => a.sort_order - b.sort_order);

  return (
    <section id="education" className="mx-auto max-w-4xl px-6 py-24">
      <SectionHeading index="05" title={t.sectionEducation} />
      <div className="grid gap-4 sm:grid-cols-2">
        {sorted.map((ed, i) => (
          <Reveal key={ed.id} delay={(i % 2) * 0.08} className="card p-5">
            <p className="font-pixel text-xs">{ed.school}</p>
            <p className="text-sm text-foreground/80">{pick(ed.degree, ed.degree_en, locale)}</p>
            <p className="font-mono mt-2 text-xs text-muted">{ed.period}</p>
            {ed.note && (
              <p className="mt-2 text-sm text-foreground/70">{pick(ed.note, ed.note_en, locale)}</p>
            )}
          </Reveal>
        ))}
      </div>
    </section>
  );
}
