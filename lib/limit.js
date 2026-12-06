const buckets = new Map();
// Simple per-visitor limit (resets when the server restarts).
export function limited(req, name, perHour) {
  const ip = (req.headers.get('x-forwarded-for') || 'local').split(',')[0].trim();
  const key = `${name}:${ip}`;
  const now = Date.now();
  const recent = (buckets.get(key) || []).filter((t) => now - t < 3_600_000);
  recent.push(now);
  buckets.set(key, recent);
  return recent.length > perHour;
}
