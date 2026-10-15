import { Reveal } from "@/components/reveal";

export function SectionHeading({ index, title }: { index: string; title: string }) {
  return (
    <Reveal className="mb-10 flex items-center gap-3">
      <span className="font-pixel inline-block border-[3px] border-ink bg-accent px-2 py-1 text-[11px] text-ink shadow-[var(--pixel-shadow-sm)] sm:text-xs">
        STAGE {index}
      </span>
      <h2 className="font-pixel text-lg tracking-tight sm:text-2xl">{title}</h2>
      <span className="h-1 flex-1 bg-border" />
    </Reveal>
  );
}

