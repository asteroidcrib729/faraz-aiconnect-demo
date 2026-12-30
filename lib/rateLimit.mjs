/**
 * Minimal per-process sliding-window rate limiter for stateless MCP routes.
 */
export function createRateLimit({ limit = 60, windowMs = 60_000 } = {}) {
  const buckets = new Map();

  return function check(key, now = Date.now()) {
    const k = String(key || "unknown");
    const entry = buckets.get(k);
    if (!entry || now >= entry.resetAt) {
      if (buckets.size > 5_000) {
        for (const [oldKey, oldVal] of buckets) {
          if (now >= oldVal.resetAt) buckets.delete(oldKey);
        }
      }
      buckets.set(k, { count: 1, resetAt: now + windowMs });
      return { ok: true, remaining: limit - 1, retryAfterSeconds: 0 };
    }
    if (entry.count >= limit) {
      return {
        ok: false,
        remaining: 0,
        retryAfterSeconds: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)),
      };
    }
    entry.count += 1;
    return { ok: true, remaining: limit - entry.count, retryAfterSeconds: 0 };
  };
}

export function visitorAddress(headers, headerName = "x-real-ip") {
  const value = headers.get(headerName);
  if (!value) return "anonymous";
  return value.split(",")[0].trim() || "anonymous";
}

export function tooManyRequests(retryAfterSeconds) {
  return Response.json(
    { error: "Rate limit exceeded. Please retry shortly." },
    {
      status: 429,
      headers: { "Retry-After": String(retryAfterSeconds) },
    }
  );
}
