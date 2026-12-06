# PriBot · talk to Priyanka

A one-page voice agent. Visitors tap **Call me**, talk, and hear answers about Priyanka's work **in her own cloned voice**. Answers come only from her resume and projects.

```
Visitor taps Call me → /api/voice-token (keeps the API key secret) → ElevenLabs agent
   listens · thinks (1 agent, knowledge base = resume) · speaks in Priyanka's cloned voice
```

- **1 agent**, hosted by ElevenLabs. Settings and prompt: `knowledge/AGENT_SETUP.md`.
- **Knowledge base:** `knowledge/PriBot-knowledge-base.md` (from her resume, her own positioning, and her shipped projects).
- Visitors can also type mid-call or tap suggested questions; the live transcript shows on screen.
- Each visitor can start 4 calls per hour (`CALLS_PER_HOUR`), and the agent caps calls at 3 minutes, to protect ElevenLabs minutes.

**Stack:** Next.js 16 · React 19 · ElevenLabs Agents (`@elevenlabs/client`) · Vercel (free Hobby plan)

## Deploy
1. Vercel → Add New → Project → import `pribot` (framework: Next.js).
2. Settings → Environment Variables:
   - `ELEVENLABS_API_KEY`: ElevenLabs → Developers → API keys (Agents permission only)
   - `ELEVENLABS_AGENT_ID`: from the PriBot agent page
3. Deploy, open the link, tap **Call me**, allow the microphone.

Optional: add a square photo as `public/photo.jpg`.

Local: `npm install && npm run dev`
