import React from 'react';

function TechBadge({ name }) {
  return <span className="tech">{name}</span>;
}

function ProjectCard({ p }) {
  return (
    <article className="card" aria-label={p.title}>
      {p.featured && <div className="featured">🌟 Featured</div>}
      <h4>{p.title}</h4>
      <div style={{fontSize:13,color:'var(--muted)'}}>{p.description}</div>

      <div className="techs">
        {p.tech.map((t, i) => <TechBadge key={i} name={t} />)}
      </div>

      <div style={{marginTop:12}}>
        <a href={p.live} target="_blank" rel="noreferrer" style={{textDecoration:'none',fontWeight:700}}>
          View live
        </a>
      </div>
    </article>
  );
}

export default function ProjectsSection({ projects = [] }) {
  return (
    <section className="projects" id="projects">
      <h3>Selected projects</h3>
      <div className="grid">
        {projects.map(p => <ProjectCard key={p.id} p={p} />)}
      </div>
    </section>
  );
}
