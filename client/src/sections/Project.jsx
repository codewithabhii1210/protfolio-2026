import { useEffect, useState } from 'react';
import { CONFIG } from '../config';

// API docs (title/description/technologies...) -> card shape (name/summary/stack...) the cards use.
// Falls back to the curated CONFIG cards whenever the API is unreachable or returns nothing.
const fromApi = list => list.map(p => ({
  id: p._id,
  name: p.title,
  tag: p.tag || (p.featured ? 'Featured Project' : 'Project'),
  year: p.year,
  kind: p.kind,
  summary: p.description,
  highlights: p.highlights || [],
  stack: p.technologies || [],
  github: p.githubUrl,
  live: p.liveUrl,
  image: p.image,
}));

function ProjectCard({ p }) {
  return (
    <article className="card pcard" data-tilt data-reveal data-cursor="view">
      {p.image && <img className="pc-img" src={p.image} alt={`${p.name} preview`} width="1200" height="750" loading="lazy" />}
      <div className="pc-head">
        <p className="tag"><span className="dot" />{p.tag}</p>
        <small className="pc-year">{p.year}</small>
      </div>
      <h3 className="pc-name">{p.name}</h3>
      {p.kind && <p className="pc-kind">{p.kind}</p>}
      <p className="lead pc-sum">{p.summary}</p>
      {p.highlights.length > 0 && (
        <ul className="list pc-list">
          {p.highlights.map(h => <li key={h}>{h}</li>)}
        </ul>
      )}
      <div className="tags">{p.stack.map(s => <span key={s}>{s}</span>)}</div>
      <div className="row pc-row">
        {p.live && <a data-mag className="btn primary" href={p.live} target="_blank" rel="noreferrer">Live Demo</a>}
        {p.github && <a data-mag className="btn" href={p.github} target="_blank" rel="noreferrer">GitHub</a>}
      </div>
    </article>
  );
}

export default function Project() {
  const [list, setList] = useState(CONFIG.projects);

  useEffect(() => {
    let alive = true;
    fetch('/api/projects')
      .then(r => (r.ok ? r.json() : Promise.reject()))
      .then(d => { if (alive && Array.isArray(d) && d.length) setList(fromApi(d)); })
      .catch(() => {}); // API down -> keep the CONFIG fallback cards
    return () => { alive = false; };
  }, []);

  return (
    <section id="work" className="sec">
      <p className="tag" data-reveal><span className="dot" />Featured Work · 2026</p>
      <h2 className="big" data-reveal>Selected Projects.</h2>
      <p className="lead" data-reveal>Three products I designed, built and shipped end to end — each one live in production.</p>
      <div className="pgrid">
        {list.map(p => <ProjectCard key={p.id} p={p} />)}
      </div>
    </section>
  );
}
