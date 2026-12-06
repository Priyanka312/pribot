// Spoken answers: reads a written answer aloud in Priyanka's cloned ElevenLabs voice.
import { limited } from '../../../lib/limit.js';

export const runtime = 'nodejs';

export async function POST(req) {
  const key = process.env.ELEVENLABS_API_KEY?.trim();
  const voice = process.env.ELEVENLABS_VOICE_ID?.trim();
  if (!key || !voice) return Response.json({ error: 'not_configured' }, { status: 503 });
  if (limited(req, 'tts', Number(process.env.TTS_PER_HOUR || 20))) return Response.json({ error: 'too_many' }, { status: 429 });

  let text = '';
  try { text = String((await req.json())?.text || '').trim(); } catch {}
  if (!text) return Response.json({ error: 'empty' }, { status: 400 });
  text = text.replace(/https?:\/\/\S+/g, 'the link in the chat').slice(0, 700);

  try {
    const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voice)}?output_format=mp3_44100_128`, {
      method: 'POST',
      headers: { 'xi-api-key': key, 'Content-Type': 'application/json', Accept: 'audio/mpeg' },
      body: JSON.stringify({ text, model_id: process.env.ELEVENLABS_TTS_MODEL || 'eleven_flash_v2_5' }),
      signal: AbortSignal.timeout(30_000)
    });
    if (!r.ok) {
      let reason = '';
      try { const e = await r.json(); reason = e?.detail?.message || e?.detail?.status || ''; } catch {}
      return Response.json({ error: 'unavailable', detail: `ElevenLabs ${r.status}${reason ? `: ${reason}` : ''}` }, { status: 502 });
    }
    return new Response(await r.arrayBuffer(), { headers: { 'Content-Type': 'audio/mpeg', 'Cache-Control': 'no-store' } });
  } catch {
    return Response.json({ error: 'unavailable' }, { status: 502 });
  }
}
