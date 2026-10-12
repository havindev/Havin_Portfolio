export function Footer({ name }: { name: string }) {
  return (
    <footer className="border-t-[3px] border-ink px-6 py-8">
      <div className="font-mono mx-auto flex max-w-6xl flex-col items-center justify-between gap-1 text-xs text-muted sm:flex-row">
        <span>© 2026 {name}</span>
        <span>Built with Next.js & Supabase</span>
      </div>
      <p className="font-mono mx-auto mt-2 max-w-6xl text-center text-[10px] text-muted/70 sm:text-left">
        Music: &ldquo;Lofi Vinyl E-Piano Loop&rdquo; by{" "}
        <a
          href="https://freesound.org/people/holizna/sounds/629176/"
          target="_blank"
          rel="noreferrer"
          className="hover:text-accent"
        >
          holizna
        </a>{" "}
        (Freesound, CC0)
      </p>
    </footer>
  );
}
