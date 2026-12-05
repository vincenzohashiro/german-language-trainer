import { useState } from 'react';
import { useApp } from '../state.jsx';
import { lessons, LEVELS } from '../data/lessons.js';
import { LevelBadge, PageHeader } from '../components.jsx';

export default function Lessons() {
  const { progress } = useApp();
  const [filter, setFilter] = useState(() => {
    const f = sessionStorage.getItem('lessonFilter');
    sessionStorage.removeItem('lessonFilter');
    return f || 'all';
  });
  const levels = filter === 'all' ? LEVELS : LEVELS.filter((l) => l.id === filter);

  return (
    <>
      <PageHeader
        eyebrow="Lektionen"
        title="Lessons"
        lead="Work through them in order — each lesson builds on the one before. Pass the quiz with 80% to tick it off."
      />
      <div className="segmented" role="group" aria-label="Filter by level">
        {['all', ...LEVELS.map((l) => l.id)].map((f) => (
          <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>
            {f === 'all' ? 'All levels' : f}
          </button>
        ))}
      </div>

      {levels.map((lvl) => (
        <section key={lvl.id} aria-labelledby={`lvl-${lvl.id}`} className="lesson-group">
          <h2 id={`lvl-${lvl.id}`}>
            <LevelBadge level={lvl.id} /> {lvl.name.split('·')[1]}
          </h2>
          <p className="muted">{lvl.desc}</p>
          <ol className="lesson-list">
            {lessons
              .filter((l) => l.level === lvl.id)
              .map((l) => {
                const p = progress.lessons[l.id];
                const num = lessons.indexOf(l) + 1;
                return (
                  <li key={l.id}>
                    <a href={`#/lessons/${l.id}`} className={`lesson-item card ${p?.completed ? 'is-done' : ''}`}>
                      <span className="lesson-num" aria-hidden="true">{p?.completed ? '✓' : num}</span>
                      <span className="lesson-info">
                        <span className="lesson-title" lang="de">{l.title}</span>
                        <span className="lesson-sub">{l.subtitle}</span>
                      </span>
                      <span className="lesson-meta">
                        {p ? (
                          <span className={p.completed ? 'status-done' : 'status-try'}>
                            {p.completed ? 'Completed' : 'In progress'} · best {Math.round(p.best * 100)}%
                          </span>
                        ) : (
                          <span className="muted">{l.minutes} min</span>
                        )}
                      </span>
                    </a>
                  </li>
                );
              })}
          </ol>
        </section>
      ))}
    </>
  );
}
