export function youtubeId(url: string): string | null {
  try {
    const parsed = new URL(url);
    const id = parsed.hostname === "youtu.be" ? parsed.pathname.slice(1) : ["youtube.com", "www.youtube.com", "m.youtube.com"].includes(parsed.hostname) ? parsed.searchParams.get("v") : null;
    return id && /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null;
  } catch { return null; }
}

// Curated local project images and public product screenshots.
export const PROJECT_GALLERIES: Record<string, string[]> = {
  "2ba39411-29c3-409e-9175-ac101ff6b270": [
    "/projects/boltora/landscape-01-clear-the-board.webp",
    "/projects/boltora/landscape-02-think-before-you-unscrew.webp",
    "/projects/boltora/landscape-03-use-powerful-boosters.webp",
    "/projects/boltora/portrait-04-face-more-complex-puzzles.webp",
    "/projects/boltora/portrait-05-break-through-obstacle.webp",
    "/projects/boltora/portrait-06-create-extra-holes.webp",
    "/projects/boltora/portrait-07-remove-tricky-screws.webp",
    "/projects/boltora/portrait-08-freeze-time-and-think.webp",
    "/projects/boltora/portrait-09-complete-every-challenge.webp",
    "/projects/boltora/portrait-10-more-levels-more-fun.webp"
],
  "c4a021ec-77ef-4774-9966-2b9748ff8ef1": [
    "/projects/crystal-garden/feature_01_relax_and_clear.webp",
    "/projects/crystal-garden/feature_02_chain_crystal_combos.webp",
    "/projects/crystal-garden/feature_03_500_magical_levels.webp",
    "/projects/crystal-garden/screenshot_phone_01_drag_drop_relax.webp",
    "/projects/crystal-garden/screenshot_phone_02_clear_lines.webp",
    "/projects/crystal-garden/screenshot_phone_03_crystal_combos.webp",
    "/projects/crystal-garden/screenshot_phone_04_best_move.webp",
    "/projects/crystal-garden/screenshot_phone_05_magical_levels.webp",
    "/projects/crystal-garden/screenshot_phone_06_daily_rewards.webp",
    "/projects/crystal-garden/screenshot_phone_07_crystal_skins.webp"
],
};
