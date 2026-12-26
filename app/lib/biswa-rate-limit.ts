export const RATE_LIMIT_WINDOW_MS = 60_000;
export const RATE_LIMIT_MAX_REQUESTS = 15;

const requestLog = new Map<string, number[]>();

export function checkRateLimit(
  key: string,
  now: number = Date.now(),
): { allowed: boolean; retryAfterSec: number } {
  const cutoff = now - RATE_LIMIT_WINDOW_MS;

  // Periodically trim stale keys when the map grows
  if (requestLog.size > 500) {
    for (const [entryKey, timestamps] of requestLog.entries()) {
      const fresh = timestamps.filter((t) => t > cutoff);
      if (fresh.length === 0) {
        requestLog.delete(entryKey);
      } else {
        requestLog.set(entryKey, fresh);
      }
    }
  }

  const timestamps = (requestLog.get(key) ?? []).filter((t) => t > cutoff);

  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = timestamps[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((oldest + RATE_LIMIT_WINDOW_MS - now) / 1000));
    requestLog.set(key, timestamps);
    return { allowed: false, retryAfterSec };
  }

  timestamps.push(now);
  requestLog.set(key, timestamps);
  return { allowed: true, retryAfterSec: 0 };
}

export function resetRateLimitsForTests(): void {
  requestLog.clear();
}
