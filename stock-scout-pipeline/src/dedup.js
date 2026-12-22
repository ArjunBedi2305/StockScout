// Stage 2: Track seen URLs / hashes so the same article isn't processed twice.

export async function filterNewItems(items) {
  // TODO: Check against SQLite / JSON store / Supabase
  console.log(`[dedup] Checking ${items.length} item(s) against seen history...`);
  return items;
}

export async function markAsSeen(items) {
  // TODO: Persist item hashes/URLs after processing
  console.log(`[dedup] Marking ${items.length} item(s) as seen.`);
}
