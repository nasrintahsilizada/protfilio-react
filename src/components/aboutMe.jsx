import React, { useState } from 'react';

export default function AboutMe({ learning = 'React, Vite, and modern web tooling' }) {
  const [open, setOpen] = useState(false);

  return (
    <section className="about" id="about">
      <h3>About me</h3>
      <p style={{color:'var(--muted)'}}>
        {open ? learning : 'A developer who loves building things. Click to learn more.'}
      </p>
      <button className="btn" onClick={() => setOpen(v => !v)} style={{marginTop:8}}>
        {open ? 'Show less' : 'Show more'}
      </button>
    </section>
  );
}