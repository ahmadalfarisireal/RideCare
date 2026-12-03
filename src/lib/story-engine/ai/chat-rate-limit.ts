import type { RateLimitResult } from "./rate-limit";

interface ChatRateLimitEntry {
  count: number;
  resetAt: number;
}

const WINDOW_MS = 60_000;
/** Chat butuh satu permintaan per giliran, jadi batasnya lebih longgar dari analisis (6/menit). */
export const CHAT_MAX_REQUESTS_PER_MINUTE = 15;
const PRUNE_THRESHOLD = 1_000;

const store = new Map<string, ChatRateLimitEntry>();

function pruneExpired(now: number): void {
  for (const [key, entry] of store) {
    if (entry.resetAt <= now) store.delete(key);
  }
}

export function checkChatRateLimit(ip: string): RateLimitResult {
  const now = Date.now();
  const key = ip || "unknown";
  if (store.size > PRUNE_THRESHOLD) pruneExpired(now);

  const existing = store.get(key);
  if (!existing || existing.resetAt <= now) {
    store.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return { allowed: true, retryAfterMs: 0 };
  }

  if (existing.count >= CHAT_MAX_REQUESTS_PER_MINUTE) {
    return { allowed: false, retryAfterMs: Math.max(0, existing.resetAt - now) };
  }

  existing.count += 1;
  return { allowed: true, retryAfterMs: 0 };
}

export function __resetChatRateLimitForTest(): void {
  store.clear();
}
