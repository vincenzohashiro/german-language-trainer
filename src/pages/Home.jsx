import { useApp, computeStreak } from '../state.jsx';
import { lessons, LEVELS } from '../data/lessons.js';
import { allWords } from '../data/vocab.js';
import { dailyIndex, dateKey } from '../lib/util.js';
import { GermanWord, LevelBadge, ProgressBar, SpeakButton } from '../components.jsx';

export default function Home() {
  const { progress, settings } = useApp();
  const todayXP = progress.activity[dateKey()] || 0;
  const streak = computeStreak(progress.activity);
  const next = lessons.find((l) => !progress.lessons[l.id]?.completed);
  const done = lessons.filter((l) => progress.lessons[l.id]?.completed).length;
  const wotd = allWords[dailyIndex(allWords.length)];
  const due = Object.values(progress.srs).filter((c) => c.due <= Date.now()).length;
  const hour = new Date().getHours();
  const greeting = hour < 11 ? 'Guten Morgen!' : hour < 18 ? 'Guten Tag!' : 'Guten Abend!';

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-text">
          <p className="eyebrow" lang="de">{greeting}</p>
          <h1 tabIndex={-1}>
            Learn German <span className="hl">step by step.</span>
          </h1>
          <p className="lead">
            Short, clear lessons from your very first words (A0) up to everyday conversations (A2) — with listening,
            flashcards and grammar games to make it stick.
          </p>
          <div className="btn-row">
            {next ? (
              <a className="btn btn-primary btn-lg" href={`#/lessons/${next.id}`}>
                {done === 0 ? 'Start lesson 1' : 'Continue'}: {next.subtitle} →
              </a>
            ) : (
              <a className="btn btn-primary btn-lg" href="#/practice">All lessons done — keep practising →</a>
            )}
            <a className="btn btn-lg" href="#/vocab">Study vocabulary</a>
          </div>
        </div>

        <aside className="card goal-card" aria-labelledby="goal-heading">
          <h2 id="goal-heading">Today</h2>
          <p className="goal-numbers">
            <span className="big">{todayXP}</span> / {settings.dailyGoal} XP
          </p>
          <ProgressBar value={todayXP} max={settings.dailyGoal} label="Daily goal progress" />
          <p className="muted">
            {todayXP >= settings.dailyGoal ? 'Tagesziel erreicht! Daily goal reached. 🎉' : 'Earn XP with lessons, cards and games.'}
          </p>
          <dl className="mini-stats">
            <div><dt>Streak</dt><dd>🔥 {streak} {streak === 1 ? 'day' : 'days'}</dd></div>
            <div><dt>Lessons</dt><dd>{done} / {lessons.length}</dd></div>
            <div><dt>Cards due</dt><dd>{due}</dd></div>
          </dl>
          {due > 0 && <a className="btn btn-small" href="#/vocab/review/study">Review {due} due cards</a>}
        </aside>
      </section>

      <section className="card wotd" aria-labelledby="wotd-heading">
        <h2 id="wotd-heading" className="eyebrow">Wort des Tages · Word of the day</h2>
        <div className="wotd-body">
          <p className="wotd-word">
            <GermanWord word={wotd} />
          </p>
          <SpeakButton text={wotd.article ? `${wotd.article} ${wotd.de}` : wotd.de} size="lg" />
        </div>
        <p className="wotd-en">{wotd.en}{wotd.plural && <span className="muted"> · plural: <span lang="de">{wotd.plural}</span></span>}</p>
      </section>

      <section aria-labelledby="path-heading">
        <h2 id="path-heading">Your path</h2>
        <ol className="level-path">
          {LEVELS.map((lvl) => {
            const ls = lessons.filter((l) => l.level === lvl.id);
            const c = ls.filter((l) => progress.lessons[l.id]?.completed).length;
            return (
              <li key={lvl.id} className="card level-card">
                <div className="level-card-head">
                  <LevelBadge level={lvl.id} />
                  <h3>{lvl.name.split('·')[1]}</h3>
                </div>
                <p className="muted">{lvl.desc}</p>
                <ProgressBar value={c} max={ls.length} label={`${lvl.id} lessons completed`} />
                <p className="small">{c} of {ls.length} lessons complete</p>
                <a href="#/lessons" className="text-link" onClick={() => sessionStorage.setItem('lessonFilter', lvl.id)}>
                  View {lvl.id} lessons →
                </a>
              </li>
            );
          })}
        </ol>
      </section>

      <section aria-labelledby="how-heading" className="how">
        <h2 id="how-heading">How to use this trainer</h2>
        <ol className="how-list">
          <li><strong>Read a lesson.</strong> Each one explains one idea with examples you can listen to.</li>
          <li><strong>Take the mini-quiz.</strong> Score 80% or more to complete the lesson.</li>
          <li><strong>Learn the words.</strong> Flashcards come back just before you’d forget them (spaced repetition).</li>
          <li><strong>Play the games.</strong> der/die/das, verb endings, word order and listening — 10 minutes a day is plenty.</li>
        </ol>
      </section>
    </div>
  );
}
