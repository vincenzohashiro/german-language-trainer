import { useEffect, useRef, useState } from 'react';
import { useApp } from '../state.jsx';
import { sentences } from '../data/practice.js';
import { sample, shuffle } from '../lib/util.js';
import { Feedback, PageHeader, ProgressBar, ResultScreen, SpeakButton } from '../components.jsx';

const ROUNDS = 8;
const LEVEL_OPTIONS = ['all', 'A0', 'A1', 'A2'];

// Split off final punctuation so it isn't a tile.
function prepare(sentence) {
  const m = sentence.de.match(/^(.*?)([.?!])$/);
  const body = m ? m[1] : sentence.de;
  const punct = m ? m[2] : '';
  const words = body.split(' ');
  let tiles = shuffle(words.map((w, id) => ({ id, w })));
  // Avoid presenting the solution already in order.
  if (tiles.every((t, k) => t.id === k) && tiles.length > 1) tiles = [...tiles.slice(1), tiles[0]];
  return { ...sentence, punct, tiles };
}

const norm = (s) => s.replace(/[.?!]$/, '').toLowerCase().trim();

export default function SentenceBuilder() {
  const { addXP } = useApp();
  const [level, setLevel] = useState('all');
  const [items, setItems] = useState(() => sample(sentences, ROUNDS).map(prepare));
  const [i, setI] = useState(0);
  const [placed, setPlaced] = useState([]); // tile ids in chosen order
  const [result, setResult] = useState(null);
  const [score, setScore] = useState(0);
  const nextRef = useRef(null);
  const done = i >= items.length;
  const item = items[i];

  useEffect(() => {
    if (result) nextRef.current?.focus();
  }, [result]);

  const restart = (lvl = level) => {
    const pool = lvl === 'all' ? sentences : sentences.filter((s) => s.level === lvl);
    setItems(sample(pool, ROUNDS).map(prepare));
    setI(0);
    setPlaced([]);
    setResult(null);
    setScore(0);
  };

  const check = () => {
    const built = placed.map((id) => item.tiles.find((t) => t.id === id).w).join(' ');
    const ok = [item.de, ...item.alt].some((s) => norm(s) === norm(built));
    setResult({ ok, built });
    if (ok) {
      setScore((s) => s + 1);
      addXP(10);
    }
  };

  const header = (
    <>
      <nav aria-label="Breadcrumb" className="breadcrumb"><a href="#/practice">Practice</a> <span aria-hidden="true">/</span> <span>Sentence builder</span></nav>
      <PageHeader eyebrow="Satzbau" title="Sentence builder" lead="Tap the words in the right order to build the German sentence. Tap a placed word to remove it." />
      <div className="segmented" role="group" aria-label="Choose level">
        {LEVEL_OPTIONS.map((l) => (
          <button key={l} type="button" aria-pressed={level === l} onClick={() => { setLevel(l); restart(l); }}>
            {l === 'all' ? 'All levels' : l}
          </button>
        ))}
      </div>
    </>
  );

  if (done) {
    return (
      <>
        {header}
        <ResultScreen score={score} total={items.length} xp={score * 10} onRestart={() => restart()} backHref="#/practice" backLabel="All games" />
      </>
    );
  }

  const available = item.tiles.filter((t) => !placed.includes(t.id));

  return (
    <>
      {header}
      <div className="game-status">
        <span>Sentence {i + 1} of {items.length}</span>
        <span>Score: {score}</span>
      </div>
      <ProgressBar value={i + (result ? 1 : 0)} max={items.length} label="Game progress" />

      <section className="card game-stage" aria-labelledby="sb-en">
        <p className="game-prompt">Translate into German:</p>
        <h2 id="sb-en" className="sb-english">“{item.en}”</h2>

        <div className="sb-answer" aria-label="Your sentence" role="group">
          {placed.length === 0 && <span className="sb-placeholder">Your sentence appears here…</span>}
          {placed.map((id, pos) => {
            const t = item.tiles.find((x) => x.id === id);
            return (
              <button
                key={id}
                type="button"
                className="tile tile-placed"
                lang="de"
                disabled={!!result}
                onClick={() => setPlaced(placed.filter((x) => x !== id))}
                aria-label={`${t.w}, position ${pos + 1}. Remove`}
              >
                {t.w}
              </button>
            );
          })}
          {placed.length > 0 && <span className="sb-punct" aria-hidden="true">{item.punct}</span>}
        </div>

        <div className="sb-bank" role="group" aria-label="Available words">
          {available.map((t) => (
            <button key={t.id} type="button" className="tile" lang="de" disabled={!!result} onClick={() => setPlaced([...placed, t.id])}>
              {t.w}
            </button>
          ))}
        </div>

        {!result && (
          <div className="btn-row">
            <button type="button" className="btn btn-primary" onClick={check} disabled={available.length > 0}>
              Check
            </button>
            <button type="button" className="btn" onClick={() => setPlaced([])} disabled={placed.length === 0}>
              Clear
            </button>
          </div>
        )}

        <Feedback result={result}>
          {result && (
            <p>
              {result.ok ? 'Your sentence: ' : 'Correct sentence: '}
              <strong lang="de">{result.ok ? `${result.built}${item.punct}` : item.de}</strong>{' '}
              <SpeakButton text={item.de} size="sm" />
            </p>
          )}
          {result && item.alt.length > 0 && <p className="muted">Also correct: <span lang="de">{item.alt.join(' · ')}</span></p>}
        </Feedback>

        {result && (
          <button type="button" ref={nextRef} className="btn btn-primary" onClick={() => { setI(i + 1); setPlaced([]); setResult(null); }}>
            {i + 1 < items.length ? 'Next sentence →' : 'See results'}
          </button>
        )}
      </section>
    </>
  );
}
