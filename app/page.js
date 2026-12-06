'use client';
import ChatBot from '../components/ChatBot.js';

export default function Home() {
  const open = () => window.dispatchEvent(new Event('pribot:open'));
  return (
    <main className="page">
      <section className="hero">
        <div className="avatar"><img src="/avatar.svg" alt="Priyanka Silveri" /></div>
        <div className="eyebrow">PRIBOT · AI ASSISTANT</div>
        <h1>Hi, I&apos;m Priyanka</h1>
        <p className="lead">To get to know me more, chat with me or call me by clicking the button below. Ask anything about my work, projects or skills.</p>
        <div className="controls">
          <button className="call" onClick={open}>Talk to PriBot</button>
        </div>
      </section>
      <footer>
        <a href="mailto:Priyankasilverims@gmail.com">Email me</a>
        <a href="https://www.linkedin.com/in/priyanka312/" target="_blank" rel="noreferrer">LinkedIn</a>
        <span>Answers come only from my resume and projects.</span>
      </footer>
      <ChatBot />
    </main>
  );
}
