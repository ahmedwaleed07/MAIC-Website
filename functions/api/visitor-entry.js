export async function onRequestPost({ request, env }) {
  const reply = status => new Response(null, { status, headers: { 'Cache-Control': 'no-store' } });
  const url = new URL(request.url);
  if (request.headers.get('Origin') !== url.origin) return reply(403);
  if (!env.MAIC_TURNSTILE_SECRET) return reply(503);
  const data = await request.json().catch(() => null);
  if (typeof data?.token !== 'string' || !data.token || data.token.length > 2048) return reply(400);
  try {
    const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: new URLSearchParams({ secret: env.MAIC_TURNSTILE_SECRET, response: data.token })
    });
    if (!response.ok) return reply(503);
    const check = await response.json();
    const accepted = check.success && check.action === 'visitor_entry' &&
      check.hostname === url.hostname && ['maic-edu.org', 'www.maic-edu.org'].includes(url.hostname);
    return reply(accepted ? 204 : 403);
  } catch { return reply(503); }
}
