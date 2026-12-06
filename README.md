# PriBot · Priyanka's AI assistant

A RohBot-style chat assistant (adapted with permission from Rohan Jauhari's RohBot). A gold button sits in the corner of the page; it opens a chat where visitors can:

- **Chat** by typing. Answers stream in, written as Priyanka, using only her knowledge base. (Free, via Groq.)
- **Hear answers** in Priyanka's cloned voice by switching the chat to spoken mode. (ElevenLabs text to speech.)
- **Call** her live with the green Call button. The conversation appears as chat messages, with a status bar ("Priyanka is speaking… / Listening…") and End call. They can still type mid-call, for example an email address. (ElevenLabs Agents.)
- Copy or download a transcript, and get her LinkedIn and email.

On phones the chat opens full screen.

```
Typed question → /api/chat (Groq, streams the answer, knowledge base only) → shown in chat
   spoken mode → /api/tts (ElevenLabs, Priyanka's cloned voice) → plays
Call → /api/voice-token (keeps the key secret) → ElevenLabs agent (listens, answers from the knowledge base, speaks in her voice)
```

**Knowledge base:** `knowledge/PriBot-knowledge-base.md` (upload this to the ElevenLabs agent). `lib/knowledge.js` holds the same text for the chat; keep the two in sync.
**Agent settings and prompt:** `knowledge/AGENT_SETUP.md`.

**Stack:** Next.js 16 · React 19 · Groq (free) · ElevenLabs Agents + text to speech · Vercel (free Hobby plan)

## Environment variables (Vercel > Settings > Environment Variables)
| Name | What it is |
|---|---|
| `GROQ_API_KEY` | Free Groq key, for typed chat |
| `ELEVENLABS_API_KEY` | Starts with `sk_`. Permissions: ElevenLabs Agents = Write, Text to Speech = Access |
| `ELEVENLABS_AGENT_ID` | Starts with `agent_`, from the PriBot agent page |
| `ELEVENLABS_VOICE_ID` | Your "Priyanka" voice ID, for spoken chat answers |

After changing variables: Deployments > ⋯ > Redeploy. Also turn off Settings > Deployment Protection > Vercel Authentication so visitors can open the site.

## Using it on another site (like the portfolio)
Copy `components/` and `hooks/`, then render `<ChatBot />` on the page. Any button can open it with `window.dispatchEvent(new Event('pribot:open'))`.

Picture: `public/avatar.svg` (see `public/README.md` to use a photo).

Local: `npm install && npm run dev`
