/**
 * Limitation de débit en mémoire : N requêtes par fenêtre et par clé (IP).
 * ⚠️ Limite : la mémoire n'est pas partagée entre instances serverless. En production,
 * compléter par une règle de limitation Cloudflare/Vercel (WAF) ou un stockage KV/Redis.
 */
const buckets = new Map<string, { count: number; reset: number }>();

export function rateLimit(key: string, limit = 5, windowMs = 10 * 60 * 1000): boolean {
  const now = Date.now();
  const b = buckets.get(key);
  if (!b || b.reset < now) {
    buckets.set(key, { count: 1, reset: now + windowMs });
    if (buckets.size > 5000) for (const [k, v] of buckets) if (v.reset < now) buckets.delete(k);
    return true;
  }
  b.count += 1;
  return b.count <= limit;
}
