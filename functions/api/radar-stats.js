// Same-origin relay for Cloudflare Radar continent medians.
// The Radar API token lives only in the RADAR_API_TOKEN Pages secret and
// never reaches the browser. Radar data is a trailing 90-day window, so
// responses are cached hard (24h) in the Cloudflare cache.
// Data: Cloudflare Radar (CC BY-NC 4.0) — https://radar.cloudflare.com
const API = 'https://api.cloudflare.com/client/v4';
const REGIONS = { world: null, NA: 'NA', EU: 'EU', AS: 'AS', SA: 'SA', AF: 'AF', OC: 'OC' };

function num(v) {
  const n = typeof v === 'string' ? parseFloat(v) : v;
  return typeof n === 'number' && Number.isFinite(n) ? Math.round(n * 10) / 10 : null;
}

async function radar(path, token) {
  const response = await fetch(API + path, {
    headers: { Authorization: 'Bearer ' + token, Accept: 'application/json' },
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error('Radar ' + response.status);
  const data = await response.json();
  if (!data || data.success !== true || !data.result) throw new Error('Radar payload');
  return data.result;
}

async function regionStats(continent, token) {
  const q = continent ? '?continent=' + continent : '';
  const [speed, ip] = await Promise.all([
    radar('/radar/quality/speed/summary' + q, token),
    radar('/radar/http/summary/ip_version' + q + (q ? '&' : '?') + 'dateRange=28d', token),
  ]);
  const s = speed.summary_0 || {};
  const v = ip.summary_0 || {};
  return {
    dl: num(s.bandwidthDownload),
    ul: num(s.bandwidthUpload),
    rtt: num(s.latencyIdle),
    ipv6: num(v.IPv6),
    updated: (speed.meta && speed.meta.lastUpdated) || null,
  };
}

export async function onRequest({ request, env, waitUntil }) {
  const headers = { 'Content-Type': 'application/json; charset=utf-8', 'X-Content-Type-Options': 'nosniff' };
  if (request.method !== 'GET') {
    return new Response(JSON.stringify({ error: 'Read-only endpoint' }), { status: 405, headers: { ...headers, Allow: 'GET' } });
  }
  const token = env && env.RADAR_API_TOKEN;
  if (!token) {
    // Not configured yet: the panel keeps its honest "Not measured" fallback.
    return new Response(JSON.stringify({ schema_version: 1, status: 'unconfigured', regions: {} }), { status: 503, headers: { ...headers, 'Cache-Control': 'no-store' } });
  }

  const cache = caches.default;
  const cacheKey = new Request(new URL('/api/radar-stats?cached=v1', request.url).toString(), { method: 'GET' });
  const hit = await cache.match(cacheKey);
  if (hit) return hit;

  const regions = {};
  let updated = null;
  await Promise.all(Object.entries(REGIONS).map(async ([key, continent]) => {
    try {
      const stats = await regionStats(continent, token);
      if (stats.dl !== null && stats.ul !== null && stats.rtt !== null && stats.ipv6 !== null) {
        regions[key] = { dl: stats.dl, ul: stats.ul, rtt: stats.rtt, ipv6: stats.ipv6 };
        if (!updated && stats.updated) updated = stats.updated;
      }
    } catch (_) { /* leave this region absent; the panel falls back per region */ }
  }));

  if (!Object.keys(regions).length) {
    return new Response(JSON.stringify({ schema_version: 1, status: 'unavailable', regions: {} }), { status: 502, headers: { ...headers, 'Cache-Control': 'no-store' } });
  }

  const body = JSON.stringify({
    schema_version: 1,
    status: 'live',
    source: 'Cloudflare Radar',
    license: 'CC BY-NC 4.0',
    updated,
    regions,
  });
  const response = new Response(body, { headers: { ...headers, 'Cache-Control': 'public, max-age=21600, s-maxage=86400' } });
  waitUntil(cache.put(cacheKey, response.clone()));
  return response;
}
