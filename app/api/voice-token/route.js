// Gives the browser a short-lived signed URL for the ElevenLabs agent.
// The API key stays on the server and is never sent to visitors.
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const hits = new Map();
function limited(ip, perHour = Number(process.env.CALLS_PER_HOUR || 4)) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 3_600_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > perHour;
}

export async function GET(req) {
  const key = process.env.ELEVENLABS_API_KEY?.trim();
  const agent = process.env.ELEVENLABS_AGENT_ID?.trim();
  if (!key || !agent) return Response.json({ error: 'not_configured' }, { status: 503 });

  const ip = (req.headers.get('x-forwarded-for') || 'local').split(',')[0].trim();
  if (limited(ip)) return Response.json({ error: 'too_many' }, { status: 429 });

  try {
    const r = await fetch(`https://api.elevenlabs.io/v1/convai/conversation/get-signed-url?agent_id=${encodeURIComponent(agent)}`, {
      headers: { 'xi-api-key': key },
      signal: AbortSignal.timeout(10_000)
    });
    if (!r.ok) return Response.json({ error: 'unavailable' }, { status: 502 });
    const j = await r.json();
    return Response.json({ signedUrl: j.signed_url }, { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return Response.json({ error: 'unavailable' }, { status: 502 });
  }
}
