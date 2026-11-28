// Shared request guards for the serverless functions in /api.
// Files under api/_lib are not deployed as endpoints (underscore prefix).

const PRODUCTION_ORIGINS = [
  "https://corevolvix.com",
  "https://www.corevolvix.com",
  "https://corevolvix.vercel.app",
];

function allowedOrigins() {
  const origins = new Set(PRODUCTION_ORIGINS);
  for (const host of [process.env.VERCEL_URL, process.env.VERCEL_BRANCH_URL]) {
    if (host) origins.add(`https://${host}`);
  }
  for (const extra of (process.env.ALLOWED_ORIGINS || "").split(",")) {
    if (extra.trim()) origins.add(extra.trim());
  }
  if (process.env.VERCEL_ENV !== "production") {
    origins.add("http://localhost:3003");
    origins.add("http://127.0.0.1:3003");
  }
  return origins;
}

// Same-site only: no wildcard CORS. Returns false (and responds) if blocked.
export function applyCors(req, res, methods = "POST, OPTIONS") {
  const origin = req.headers.origin;
  res.setHeader("Vary", "Origin");
  res.setHeader("Cache-Control", "no-store");
  if (origin && allowedOrigins().has(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Access-Control-Allow-Methods", methods);
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  }
  if (req.method === "OPTIONS") {
    res.status(origin && allowedOrigins().has(origin) ? 204 : 403).end();
    return false;
  }
  // Browsers always send Origin on POST; reject missing or foreign origins.
  if (!origin || !allowedOrigins().has(origin)) {
    res.status(403).json({ error: "Forbidden origin." });
    return false;
  }
  return true;
}

export function clientIp(req) {
  const forwarded = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim();
  return forwarded || String(req.headers["x-real-ip"] || "unknown");
}

// Best-effort in-memory limiter. Resets on cold start and is per-instance:
// see DPDP_PROGRESS.md (open item) for a durable limiter.
export function createRateLimiter(limit, windowMs) {
  const hits = new Map();
  return function allow(key) {
    const now = Date.now();
    const recent = (hits.get(key) || []).filter((time) => now - time < windowMs);
    if (recent.length >= limit) {
      hits.set(key, recent);
      return false;
    }
    recent.push(now);
    hits.set(key, recent);
    if (hits.size > 5000) {
      for (const [entryKey, times] of hits) {
        if (!times.some((time) => now - time < windowMs)) hits.delete(entryKey);
      }
    }
    return true;
  };
}

export function parseBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") {
    try {
      return JSON.parse(req.body);
    } catch {
      return null;
    }
  }
  return null;
}
