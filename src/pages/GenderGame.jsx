import { useEffect, useRef, useState } from 'react';
import { useApp } from '../state.jsx';
import { nouns, genderHint } from '../data/vocab.js';
import { sample } from '../lib/util.js';
import { Feedback, PageHeader, ProgressBar, ResultScreen, SpeakButton } from '../components.jsx';

const ROUNDS = 12;
const ARTICLES = [
  { a: 'der', label: 'masculine' },
  { a: 'die', label: 'feminine' },
  { a: 'das', label: 'neuter' },
];
const LEVEL_OPTIONS = ['all', 'A0', 'A1', 'A2'];

export default function GenderGame() {
  const { addXP } = useApp();
  const [level, setLevel] = useState('all');
  const [words, setWords] = useState(() => sample(nouns, ROUNDS));
  const [i, setI] = useState(0);
  const [result, setResult] = useState(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const nextRef = useRef(null);
  const word = words[i];
  const done = i >= words.length;

  const restart = (lvl = level) => {
    const pool = lvl === 'all' ? nouns : nouns.filter((n) => n.level === lvl);
    setWords(sample(pool, ROUNDS));
    setI(0);
    setResult(null);
    setScore(0);
    setStreak(0);
  };

  const choose = (a) => {
    if (result) return;
    const ok = a === word.article;
    setResult({ ok, chosen: a });
    if (ok) {
      setScore((s) => s + 1);
      setStreak((s) => s + 1);
      addXP(5);
    } else setStreak(0);
  };

  const next = () => {
    setI((x) => x + 1);
    setResult(null);
  };

  useEffect(() => {
    if (result) nextRef.current?.focus();
  }, [result]);

  useEffect(() => {
    const onKey = (e) => {
      if (done || e.target.closest('input, select')) return;
      const map = { 1: 'der', 2: 'die', 3: 'das' };
      if (!result && map[e.key]) choose(map[e.key]);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const header = (
    <>
      <nav aria-label="Breadcrumb" className="breadcrumb"><a href="#/practice">Practice</a> <span aria-hidden="true">/</span> <span>Articles</span></nav>
      <PageHeader eyebrow="Artikel-Spiel" title={<span lang="de">der, die oder das?</span>} lead="Pick the right article. After each answer you’ll see a pattern that helps you guess next time." />
      <div className="segmented" role="group" aria-label="Choose level">
        {LEVEL_OPTIONS.map((l) => (
          <button key={l} type="button" aria-pressed={level === l} onClick={() => { setLevel(l); restart(l); }}>
            {l === 'all' ? 'All words' : l}
          </button>
        ))}
      </div>
    </>
  );

  if (done) {
    return (
      <>
        {header}
        <ResultScreen score={score} total={words.length} xp={score * 5} onRestart={() => restart()} backHref="#/practice" backLabel="All games" />
      </>
    );
  }

  const hint = result ? genderHint(word) : null;

  return (
    <>
      {header}
      <div className="game-status">
        <span>Word {i + 1} of {words.length}</span>
        <span>Score: {score}</span>
        {streak >= 3 && <span className="streak-pop">🔥 {streak} in a row!</span>}
      </div>
      <ProgressBar value={i + (result ? 1 : 0)} max={words.length} label="Game progress" />

      <section className="card game-stage" aria-labelledby="gender-word">
        <p className="game-prompt">Which article?</p>
        <h2 id="gender-word" className="game-word" lang="de">
          {result ? <span className={`article article-${word.article}`}>{word.article} </span> : <span className="blank" aria-label="blank">___ </span>}
          {word.de}
        </h2>
        <p className="muted">{word.en}</p>
        {result && <SpeakButton text={`${word.article} ${word.de}`} />}

        <div className="article-buttons" role="group" aria-label="Choose an article">
          {ARTICLES.map(({ a, label }, idx) => {
            const state = result ? (a === word.article ? 'correct' : a === result.chosen ? 'wrong' : '') : '';
            return (
              <button key={a} type="button" className={`article-btn article-btn-${a} ${state}`} onClick={() => choose(a)} disabled={!!result} lang="de">
                <span className="article-btn-word">{a}</span>
                <span className="article-btn-label">{label} · key {idx + 1}</span>
              </button>
            );
          })}
        </div>

        <Feedback result={result}>
          {result && <p lang="de"><strong>{word.article} {word.de}</strong>{word.plural && <> · plural: {word.plural}</>}</p>}
          {hint && <p className={hint.kind === 'exception' ? 'hint-exception' : 'hint-rule'}>💡 {hint.text}</p>}
        </Feedback>
        {result && (
          <button type="button" ref={nextRef} className="btn btn-primary" onClick={next}>
            {i + 1 < words.length ? 'Next word →' : 'See results'}
          </button>
        )}
      </section>
    </>
  );
}
