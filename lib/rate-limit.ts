type Entry = { count: number; first: number };

const store = new Map<string, Entry>();

export const MAX_ATTEMPTS = 5;
export const WINDOW_MS = 10 * 60 * 1000;

function prune(now: number, windowMs: number) {
  if (store.size < 5000) return;
  for (const [key, e] of store) {
    if (now - e.first > windowMs) store.delete(key);
  }
}

export function isBlocked(
  key: string,
  max: number = MAX_ATTEMPTS,
  windowMs: number = WINDOW_MS,
  now: number = Date.now()
): boolean {
  const e = store.get(key);
  if (!e) return false;
  if (now - e.first > windowMs) {
    store.delete(key);
    return false;
  }
  return e.count >= max;
}

export function recordFailure(
  key: string,
  windowMs: number = WINDOW_MS,
  now: number = Date.now()
): void {
  prune(now, windowMs);
  const e = store.get(key);
  if (!e || now - e.first > windowMs) {
    store.set(key, { count: 1, first: now });
  } else {
    e.count += 1;
  }
}

export function clearFailures(key: string): void {
  store.delete(key);
}
