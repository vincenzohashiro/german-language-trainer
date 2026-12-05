import { useApp, computeStreak } from '../state.jsx';
import { lessons, LEVELS } from '../data/lessons.js';
import { allWords } from '../data/vocab.js';
import { dateKey } from '../lib/util.js';
import { LevelBadge, PageHeader, ProgressBar } from '../components.jsx';

const DAY_NAMES = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];

export default function ProgressPage() {
  const { progress, resetProgress, settings } = useApp();
  const streak = computeStreak(progress.activity);
  const completed = lessons.filter((l) => progress.lessons[l.id]?.completed).length;
  const boxes = [0, 0, 0, 0, 0, 0];
  for (const w of allWords) boxes[progress.srs[w.id]?.box || 0]++;
  const learned = boxes[3] + boxes[4] + boxes[5];

  const days = Array.from({ length: 7 }, (_, k) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - k));
    return { label: DAY_NAMES[d.getDay()], xp: progress.activity[dateKey(d)] || 0, date: d.toLocaleDateString() };
  });
  const maxXP = Math.max(settings.dailyGoal, ...days.map((d) => d.xp));

  return (
    <>
      <PageHeader eyebrow="Fortschritt" title="Your progress" lead="Everything is stored in this browser. Small daily sessions beat long weekly ones." />

      <dl className="stat-grid">
        <div className="card stat"><dt>Total XP</dt><dd>⭐ {progress.xp}</dd></div>
        <div className="card stat"><dt>Day streak</dt><dd>🔥 {streak}</dd></div>
        <div className="card stat"><dt>Lessons completed</dt><dd>📘 {completed} / {lessons.length}</dd></div>
        <div className="card stat"><dt>Words learned</dt><dd>🧠 {learned} / {allWords.length}</dd></div>
      </dl>

      <section className="card" aria-labelledby="week-h">
        <h2 id="week-h">Last 7 days</h2>
        <ul className="week-chart">
          {days.map((d) => (
            <li key={d.date}>
              <span className="bar-wrap" aria-hidden="true">
                <span className={`bar ${d.xp >= settings.dailyGoal ? 'bar-goal' : ''}`} style={{ height: `${(d.xp / maxXP) * 100}%` }} />
              </span>
              <span className="bar-label" lang="de">{d.label}</span>
              <span className="sr-only">{d.date}: </span>
              <span className="bar-value">{d.xp} XP</span>
            </li>
          ))}
        </ul>
        <p className="small muted">Bars filled in gold reached your daily goal of {settings.dailyGoal} XP.</p>
      </section>

      <section className="card" aria-labelledby="lessons-h">
        <h2 id="lessons-h">Lessons</h2>
        {LEVELS.map((lvl) => {
          const ls = lessons.filter((l) => l.level === lvl.id);
          const c = ls.filter((l) => progress.lessons[l.id]?.completed).length;
          return (
            <div key={lvl.id} className="level-progress">
              <h3><LevelBadge level={lvl.id} /> {c} / {ls.length} complete</h3>
              <ProgressBar value={c} max={ls.length} label={`${lvl.id} lessons`} />
              <ul className="lesson-chips">
                {ls.map((l) => {
                  const p = progress.lessons[l.id];
                  return (
                    <li key={l.id}>
                      <a href={`#/lessons/${l.id}`} className={`chip ${p?.completed ? 'chip-done' : p ? 'chip-try' : ''}`}>
                        {p?.completed ? '✓ ' : ''}{l.subtitle}
                        {p && <span className="sr-only">, best score {Math.round(p.best * 100)}%</span>}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </section>

      <section className="card" aria-labelledby="srs-h">
        <h2 id="srs-h">Vocabulary memory</h2>
        <p className="muted">Each review moves a word up a box; the higher the box, the longer until you see it again.</p>
        <table className="srs-table">
          <thead><tr><th scope="col">Stage</th><th scope="col">Words</th><th scope="col"><span className="sr-only">Share</span></th></tr></thead>
          <tbody>
            {[
              ['Not started', 0], ['Box 1 · today', 1], ['Box 2 · 1 day', 2], ['Box 3 · 3 days', 3], ['Box 4 · 1 week', 4], ['Box 5 · 2+ weeks', 5],
            ].map(([label, b]) => (
              <tr key={b}>
                <th scope="row">{label}</th>
                <td>{boxes[b]}</td>
                <td className="srs-bar-cell"><ProgressBar value={boxes[b]} max={allWords.length} label={label} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="card danger-zone" aria-labelledby="reset-h">
        <h2 id="reset-h">Start over</h2>
        <p className="muted">Deletes all XP, lesson scores and flashcard history in this browser. Settings are kept.</p>
        <button
          type="button"
          className="btn btn-danger"
          onClick={() => { if (window.confirm('Really delete all progress? This cannot be undone.')) resetProgress(); }}
        >
          Reset progress
        </button>
      </section>
    </>
  );
}
