import React, { useMemo } from 'react';

const QUOTES = [
  "Small steps build big things.",
  "Ship early. Learn fast.",
  "Design for people, not panels.",
  "Code that helps is good code."
];

export default function Intro({ name = 'Nasrin', welcome = 'Welcome to my site' }) {
  const pick = useMemo(() => {
    return QUOTES[Math.floor(Math.random() * QUOTES.length)];
  }, []);

  return (
    <section className="hero" id="home">
      <div className="h1">Hi, I'm {name}.</div>
      <div className="h-sub">{welcome}</div>
      <div style={{marginTop:8,fontSize:13,color:'var(--muted)'}}>✨ {pick}</div>
    </section>
  );
}
