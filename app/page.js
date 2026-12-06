'use client';
import { useEffect, useRef, useState } from 'react';

const EMAIL = 'Priyankasilverims@gmail.com';
const LINKEDIN = 'https://www.linkedin.com/in/priyanka312/';
const SUGGESTIONS = ['Tell me about yourself', 'Walk me through your experience', 'What have you built with AI?', "What's your biggest impact?"];

function Photo() {
  const [ok, setOk] = useState(true);
  return ok ? <img src="/photo.jpg" alt="Priyanka Silveri" onError={() => setOk(false)} /> : <span>PS</span>;
}

export default function PriBot() {
  const [state, setState] = useState('idle'); // idle | connecting | active
  const [speaking, setSpeaking] = useState(false);
  const [msgs, setMsgs] = useState([]);
  const [note, setNote] = useState('');
  const [text, setText] = useState('');
  const [showText, setShowText] = useState(false); // voice-first: transcript and typing are opt-in
  const conv = useRef(null);
  const end = useRef(null);

  useEffect(() => { end.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }); }, [msgs]);
  useEffect(() => () => { conv.current?.endSession?.(); }, []);

  async function startCall() {
    if (state !== 'idle') return;
    setNote(''); setState('connecting');
    try {
      const r = await fetch('/api/voice-token');
      if (!r.ok) {
        const { error, detail } = await r.json().catch(() => ({}));
        setState('idle');
        setNote(error === 'too_many'
          ? "You've called a few times already. Please try again in a little while, or email me."
          : error === 'not_configured'
            ? "PriBot isn't connected to my voice yet. Please check back soon, or email me."
            : "PriBot couldn't connect right now. Please try again in a minute." + (detail ? ` (${detail})` : ''));
        return;
      }
      const { signedUrl } = await r.json();
      await navigator.mediaDevices.getUserMedia({ audio: true });
      const { Conversation } = await import('@elevenlabs/client');
      setMsgs([]); setShowText(false);
      conv.current = await Conversation.startSession({
        signedUrl,
        onConnect: () => setState('active'),
        onDisconnect: () => { setState('idle'); setSpeaking(false); conv.current = null; },
        onError: () => { setState('idle'); setSpeaking(false); setNote('The call dropped. Please try again.'); },
        onModeChange: ({ mode }) => setSpeaking(mode === 'speaking'),
        onMessage: ({ message, source }) => {
          if (message) setMsgs((m) => [...m, { who: source === 'user' ? 'you' : 'me', text: message }]);
        }
      });
    } catch {
      setState('idle');
      setNote('Please allow microphone access so we can talk. (Look for the mic icon in your browser’s address bar.)');
    }
  }

  async function endCall() {
    try { await conv.current?.endSession(); } catch {}
    conv.current = null; setState('idle'); setSpeaking(false);
  }

  function sendText(t) {
    const q = (t ?? text).trim();
    if (!q || state !== 'active') return;
    conv.current?.sendUserMessage?.(q);
    setMsgs((m) => [...m, { who: 'you', text: q }]);
    setText('');
  }

  const status = state === 'connecting' ? 'Connecting…'
    : state === 'active' ? (speaking ? 'Speaking…' : 'Listening… just talk to me')
    : 'Tap Call to start';

  return (
    <main className="page">
      <section className="hero">
        <div className={`avatar ${state === 'active' ? (speaking ? 'speaking' : 'listening') : ''}`}><Photo /></div>
        <div className="eyebrow">PRIBOT · AI VOICE AGENT</div>
        <h1>Hi, I&apos;m Priyanka</h1>
        <p className="lead">To get to know me more, call me by clicking the button below. Ask anything about my work, projects or skills.</p>

        <div className="controls">
          {state === 'active'
            ? <button className="end" onClick={endCall}>End call</button>
            : <button className="call" onClick={startCall} disabled={state === 'connecting'}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" /></svg>
                {state === 'connecting' ? 'Connecting…' : 'Call me'}
              </button>}
          <div className="status" aria-live="polite">
            {state === 'active' && <span className="wave" aria-hidden="true"><i /><i /><i /><i /></span>}
            {status}
          </div>
        </div>
        {state === 'active' && (() => {
          const lastMe = [...msgs].reverse().find((m) => m.who === 'me');
          const lastYou = [...msgs].reverse().find((m) => m.who === 'you');
          return !showText && (lastMe || lastYou) ? (
            <div className="captions" aria-live="polite">
              {lastYou && <p className="capYou">You: {lastYou.text}</p>}
              {lastMe && <p className="capMe">{lastMe.text}</p>}
            </div>
          ) : null;
        })()}
        {state === 'active' && (
          <button className="textToggle" onClick={() => setShowText(!showText)} aria-expanded={showText}>
            {showText ? 'Hide full conversation' : 'Type instead or see the full conversation'}
          </button>
        )}
        {note && <p className="note" role="alert">{note}</p>}
      </section>

      {showText && (state === 'active' || msgs.length > 0) && (
        <section className="panel">
          <div className="chips">
            {SUGGESTIONS.map((s) => <button key={s} disabled={state !== 'active'} onClick={() => sendText(s)}>{s}</button>)}
          </div>
          <div className="transcript" aria-live="polite">
            {msgs.length === 0 && <p className="hint">Your conversation will appear here.</p>}
            {msgs.map((m, i) => <div key={i} className={m.who}>{m.text}</div>)}
            <div ref={end} />
          </div>
          <form className="ask" onSubmit={(e) => { e.preventDefault(); sendText(); }}>
            <label htmlFor="q" className="sr">Type a question</label>
            <input id="q" value={text} onChange={(e) => setText(e.target.value)} maxLength={300}
              placeholder={state === 'active' ? 'Or type a question…' : 'Start a call to type here'} disabled={state !== 'active'} />
            <button type="submit" disabled={state !== 'active' || !text.trim()}>Send</button>
          </form>
        </section>
      )}

      <footer>
        <a href={`mailto:${EMAIL}`}>Email me</a>
        <a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a>
        <span>Answers come only from my resume and projects. Voice by ElevenLabs.</span>
      </footer>
    </main>
  );
}
