import { useEffect, useRef, useState } from 'react';
import { useApp } from '../state.jsx';
import { lessonById, lessons } from '../data/lessons.js';
import { checkAnswer } from '../lib/util.js';
import { canSpeak } from '../lib/speech.js';
import { alphabet } from '../data/alphabet.js';
import { Feedback, LevelBadge, ProgressBar, RichText, SpeakButton, TypeAnswer, SpeechWarning } from '../components.jsx';

export default function Lesson({ id }) {
  const lesson = lessonById[id];
  const { settings } = useApp();
  if (!lesson) {
    return (
      <div className="page-header">
        <h1 tabIndex={-1}>Lesson not found</h1>
        <p><a href="#/lessons">Back to lessons</a></p>
      </div>
    );
  }
  const idx = lessons.indexOf(lesson);
  const prev = lessons[idx - 1];
  const next = lessons[idx + 1];

  return (
    <article className="lesson">
      <nav aria-label="Breadcrumb" className="breadcrumb">
        <a href="#/lessons">Lessons</a> <span aria-hidden="true">/</span> <span>Lesson {idx + 1}</span>
      </nav>
      <header className="page-header">
        <p className="eyebrow">
          <LevelBadge level={lesson.level} /> Lesson {idx + 1} · about {lesson.minutes} min
        </p>
        <h1 tabIndex={-1}>
          <span lang="de">{lesson.title}</span>
          <span className="h1-sub">{lesson.subtitle}</span>
        </h1>
        <p className="lead">{lesson.intro}</p>
      </header>
      <SpeechWarning />

      {lesson.summary && (
        <section className="card summary-card" aria-labelledby="summary-h">
          <h2 id="summary-h"><span aria-hidden="true">📌 </span>Das Wichtigste <span className="h2-sub">Key points</span></h2>
          <ul>{lesson.summary.map((s) => <li key={s}>{s}</li>)}</ul>
        </section>
      )}

      <nav className="lesson-toc" aria-label="In this lesson">
        <h2 className="eyebrow">In this lesson</h2>
        <ol>
          {lesson.sections.map((sec, i) => (
            <li key={i}><a href={`#/lessons/${lesson.id}`} onClick={(e) => jumpTo(e, `sec-${i}`)}>{sec.heading}</a></li>
          ))}
          {lesson.dialogue && <li><a href={`#/lessons/${lesson.id}`} onClick={(e) => jumpTo(e, 'dialogue-h')}>Dialogue</a></li>}
          {lesson.mistakes && <li><a href={`#/lessons/${lesson.id}`} onClick={(e) => jumpTo(e, 'mistakes-h')}>Common mistakes</a></li>}
          {lesson.culture && <li><a href={`#/lessons/${lesson.id}`} onClick={(e) => jumpTo(e, 'culture-h')}>Culture note</a></li>}
          <li><a href={`#/lessons/${lesson.id}`} onClick={(e) => jumpTo(e, 'quiz')}>Quiz</a></li>
        </ol>
      </nav>

      {lesson.sections.map((sec, i) => (
        <section key={i} className="lesson-section card" aria-labelledby={`sec-${i}`}>
          <h2 id={`sec-${i}`}>{sec.heading}</h2>
          <RichText text={sec.body} />
          {sec.alphabet && <AlphabetGrid />}
          {sec.table && <LessonTable table={sec.table} />}
          {sec.examples && (
            <ul className="examples">
              {sec.examples.map(([de, en]) => (
                <li key={de}>
                  <SpeakButton text={de.split('→').pop()} label={`Listen: ${de}`} />
                  <span className="ex-text">
                    <span lang="de" className="ex-de">{de}</span>
                    {settings.showTranslations && <span className="ex-en">{en}</span>}
                  </span>
                </li>
              ))}
            </ul>
          )}
          {sec.tip && (
            <aside className="tip" aria-label="Tip">
              <span className="tip-icon" aria-hidden="true">💡</span>
              <p>{sec.tip}</p>
            </aside>
          )}
        </section>
      ))}

      {lesson.dialogue && <Dialogue dialogue={lesson.dialogue} showTranslations={settings.showTranslations} />}

      {lesson.mistakes && (
        <section className="card mistakes-card" aria-labelledby="mistakes-h">
          <h2 id="mistakes-h" tabIndex={-1}><span aria-hidden="true">⚠️ </span>Common mistakes</h2>
          <ul className="mistakes">
            {lesson.mistakes.map(([wrong, right, why]) => (
              <li key={wrong}>
                <p className="mk-wrong"><span className="mk-icon" aria-hidden="true">✗</span><span className="sr-only">Wrong: </span><s lang="de">{wrong}</s></p>
                <p className="mk-right"><span className="mk-icon" aria-hidden="true">✓</span><span className="sr-only">Right: </span><span lang="de">{right}</span></p>
                <p className="mk-why">{why}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {lesson.culture && (
        <aside className="card culture-card" aria-labelledby="culture-h">
          <h2 id="culture-h" tabIndex={-1}><span aria-hidden="true">🇩🇪 </span>Culture note</h2>
          <p>{lesson.culture}</p>
        </aside>
      )}

      <div id="quiz" className="quiz-anchor">
        <Quiz lesson={lesson} key={lesson.id} />
      </div>

      <nav className="lesson-nav" aria-label="Lesson navigation">
        {prev ? <a className="btn" href={`#/lessons/${prev.id}`}>← {prev.subtitle}</a> : <span />}
        {next && <a className="btn btn-primary" href={`#/lessons/${next.id}`}>Next: {next.subtitle} →</a>}
      </nav>
    </article>
  );
}

function jumpTo(e, id) {
  e.preventDefault();
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ block: 'start' });
  if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
  el.focus({ preventScroll: true });
}

function AlphabetGrid() {
  const { speak } = useApp();
  const [active, setActive] = useState(null);
  const play = (entry) => {
    setActive(entry[0]);
    speak(`${entry[0]}. ${entry[0]} wie ${entry[3]}.`);
  };
  return (
    <div className="alphabet">
      {canSpeak && (
        <div className="btn-row alphabet-actions">
          <button type="button" className="btn btn-small" onClick={() => speak(alphabet.map((a) => a[0]).join(', '))}>
            ▶ Play the whole alphabet
          </button>
        </div>
      )}
      <ul className="alphabet-grid">
        {alphabet.map((entry) => {
          const [letter, name, sound, ex, exEn] = entry;
          return (
            <li key={letter}>
              <button
                type="button"
                className={`letter-card ${active === letter ? 'is-active' : ''}`}
                onClick={() => play(entry)}
                aria-label={`${letter}, said “${name}”. Sounds ${sound}. Example: ${ex}, ${exEn}.${canSpeak ? ' Play.' : ''}`}
              >
                <span className="lc-letter" lang="de">{letter}{letter !== 'ß' && <small>{letter.toLowerCase()}</small>}</span>
                <span className="lc-name" lang="de">„{name}“</span>
                <span className="lc-example"><span lang="de">{ex}</span> · {exEn}</span>
                <span className="lc-sound">{sound}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Dialogue({ dialogue, showTranslations }) {
  const { speak } = useApp();
  const speakers = [...new Set(dialogue.lines.map((l) => l[0]))];
  return (
    <section className="card dialogue-card" aria-labelledby="dialogue-h">
      <div className="dialogue-head">
        <h2 id="dialogue-h" tabIndex={-1}><span aria-hidden="true">💬 </span>Dialog: {dialogue.title}</h2>
        {canSpeak && (
          <button type="button" className="btn btn-small" onClick={() => speak(dialogue.lines.map((l) => l[1]).join(' '))}>
            ▶ Play all
          </button>
        )}
      </div>
      <ol className="dialogue">
        {dialogue.lines.map(([who, de, en], i) => (
          <li key={i} className={`dl-line ${speakers.indexOf(who) % 2 ? 'dl-right' : 'dl-left'}`}>
            <span className="dl-who">{who}</span>
            <div className="dl-bubble">
              <span className="dl-text">
                <span lang="de" className="ex-de">{de}</span>
                {showTranslations && <span className="ex-en">{en}</span>}
              </span>
              <SpeakButton text={de} size="sm" label={`Listen: ${who}: ${de}`} />
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function LessonTable({ table }) {
  return (
    <div className="table-wrap" tabIndex={0} role="region" aria-label="Table (scrollable)">
      <table>
        <thead>
          <tr>{table.head.map((h, i) => <th key={i} scope="col">{h}</th>)}</tr>
        </thead>
        <tbody>
          {table.rows.map((row, r) => (
            <tr key={r}>
              {row.map((cell, c) =>
                c === 0 ? <th key={c} scope="row">{cell}</th> : <td key={c} lang="de">{cell}</td>,
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Quiz({ lesson }) {
  const { recordLesson, addXP, progress } = useApp();
  const [started, setStarted] = useState(false);
  const [qi, setQi] = useState(0);
  const [result, setResult] = useState(null); // { ok, chosen?, note? }
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const nextRef = useRef(null);
  const headingRef = useRef(null);
  const q = lesson.quiz[qi];
  const best = progress.lessons[lesson.id]?.best;

  useEffect(() => {
    if (result) nextRef.current?.focus();
  }, [result]);

  const answer = (res) => {
    setResult(res);
    if (res.ok) {
      setScore((s) => s + 1);
      addXP(10);
    }
  };

  const advance = () => {
    if (qi + 1 < lesson.quiz.length) {
      setQi(qi + 1);
      setResult(null);
      requestAnimationFrame(() => headingRef.current?.focus());
    } else {
      setFinished(true);
      recordLesson(lesson.id, score / lesson.quiz.length);
      if (score / lesson.quiz.length >= 0.8) addXP(20);
    }
  };

  const restart = () => {
    setQi(0);
    setResult(null);
    setScore(0);
    setFinished(false);
  };

  if (!started) {
    return (
      <section className="quiz card quiz-intro" aria-labelledby="quiz-heading">
        <h2 id="quiz-heading">✏️ Test yourself</h2>
        <p>{lesson.quiz.length} quick questions. Score 80% or more to complete this lesson.</p>
        {best != null && <p className="muted">Your best so far: {Math.round(best * 100)}%</p>}
        <button type="button" className="btn btn-primary" onClick={() => { setStarted(true); requestAnimationFrame(() => headingRef.current?.focus()); }}>
          Start quiz
        </button>
      </section>
    );
  }

  if (finished) {
    const pct = score / lesson.quiz.length;
    const idx = lessons.indexOf(lesson);
    const next = lessons[idx + 1];
    return (
      <section className="quiz card result" aria-labelledby="quiz-result">
        <h2 id="quiz-result" tabIndex={-1} ref={(el) => el?.focus()}>
          {pct >= 0.8 ? 'Lesson complete! 🎉' : 'Almost there!'}
        </h2>
        <p className="result-score"><span className="big">{score}</span> / {lesson.quiz.length} correct</p>
        <p>{pct >= 0.8 ? 'Great work — you earned a 20 XP bonus.' : 'Re-read the tips above and try again. You need 80% to complete the lesson.'}</p>
        <div className="btn-row">
          <button type="button" className="btn" onClick={restart}>Retry quiz</button>
          {pct >= 0.8 && next && <a className="btn btn-primary" href={`#/lessons/${next.id}`}>Next lesson →</a>}
        </div>
      </section>
    );
  }

  return (
    <section className="quiz card" aria-labelledby="quiz-q">
      <div className="quiz-top">
        <p className="eyebrow">Question {qi + 1} of {lesson.quiz.length}</p>
        <ProgressBar value={qi + (result ? 1 : 0)} max={lesson.quiz.length} label="Quiz progress" />
      </div>
      <h2 id="quiz-q" className="quiz-question" tabIndex={-1} ref={headingRef}>{q.q}</h2>

      {q.type === 'type' ? (
        <TypeAnswer
          key={qi}
          label={q.q}
          disabled={!!result}
          autoFocus={false}
          onSubmit={(v) => answer(checkAnswer(v, q.answers))}
        />
      ) : (
        <div className="choices" role="group" aria-labelledby="quiz-q">
          {q.choices.map((c, i) => {
            const state = result ? (i === q.answer ? 'correct' : i === result.chosen ? 'wrong' : '') : '';
            return (
              <button
                key={i}
                type="button"
                lang="de"
                className={`choice ${state}`}
                disabled={!!result}
                onClick={() => answer({ ok: i === q.answer, chosen: i })}
              >
                <span className="choice-key" aria-hidden="true">{String.fromCharCode(65 + i)}</span>
                <span>{c}</span>
                {state === 'correct' && <span className="choice-mark"> ✓<span className="sr-only"> correct answer</span></span>}
                {state === 'wrong' && <span className="choice-mark"> ✗<span className="sr-only"> your answer</span></span>}
              </button>
            );
          })}
        </div>
      )}

      <Feedback result={result}>
        {result?.note && <p>{result.note}</p>}
        {!result?.ok && q.type === 'type' && <p>Answer: <strong lang="de">{q.answers[0]}</strong></p>}
        <p>{q.explain}</p>
      </Feedback>

      {result && (
        <button type="button" ref={nextRef} className="btn btn-primary" onClick={advance}>
          {qi + 1 < lesson.quiz.length ? 'Next question →' : 'See results'}
        </button>
      )}
    </section>
  );
}
