export function Footer({ name }: { name: string }) {
  return (
    <footer className="border-t-[3px] border-ink px-6 py-8">
      <div className="font-mono mx-auto flex max-w-6xl flex-col items-center justify-between gap-1 text-xs text-muted sm:flex-row">
        <span>© 2026 {name}</span>
        <span>Built with Next.js & Supabase</span>
      </div>
      <p className="font-mono mx-auto mt-2 max-w-6xl text-center text-[10px] text-muted/70 sm:text-left">
        Music: &ldquo;Celtic Atmosphere&rdquo; by{" "}
        <a
          href="https://creatorchords.com/music/celtic-atmosphere/"
          target="_blank"
          rel="noreferrer"
          className="hover:text-accent"
        >
          Alexander Nakarada (CreatorChords)
        </a>{" "}
        — Licensed under{" "}
        <a
          href="https://creativecommons.org/licenses/by/4.0/"
          target="_blank"
          rel="noreferrer"
          className="hover:text-accent"
        >
          CC BY 4.0
        </a>
      </p>
    </footer>
  );
}
