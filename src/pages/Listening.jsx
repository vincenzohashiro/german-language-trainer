import { useEffect, useRef, useState } from 'react';
import { useApp } from '../state.jsx';
import { allWords, displayWord } from '../data/vocab.js';
import { sample, shuffle } from '../lib/util.js';
import { canSpeak, speak as speakRaw } from '../lib/speech.js';
import { Feedback, PageHeader, ProgressBar, ResultScreen, SpeakerIcon } from '../components.jsx';

const ROUNDS = 10;
const LEVEL_OPTIONS = ['all', 'A0', 'A1', 'A2'];

function makeRounds(level) {
  const pool = (level === 'all' ? allWords : allWords.filter((w) => w.level === level)).filter((w) => !w.de.includes(' ') || w.article);
  return sample(pool, ROUNDS).map((answer) => {
    // Distractors from the same deck where possible (more similar = more useful).
    const sameDeck = pool.filter((w) => w.deck === answer.deck && w.id !== answer.id);
    const others = sample(sameDeck.length >= 3 ? sameDeck : pool.filter((w) => w.id !== answer.id), 3);
    return { answer, options: shuffle([answer, ...others]) };
  });
}

export default function Listening() {
  const { addXP, speak, settings } = useApp();
  const [level, setLevel] = useState('all');
  const [rounds, setRounds] = useState(() => makeRounds('all'));
  const [i, setI] = useState(0);
  const [result, setResult] = useState(null);
  const [score, setScore] = useState(0);
  const nextRef = useRef(null);
  const done = i >= rounds.length;
  const r = rounds[i];

  const play = (slow = false) => {
    if (!r) return;
    if (slow) {
      speakRaw(displayWord(r.answer), { rate: 0.55, voiceURI: settings.voiceURI });
    } else speak(displayWord(r.answer));
  };

  // Auto-play each new word.
  useEffect(() => {
    if (!done && canSpeak) {
      const t = setTimeout(() => play(), 350);
      return () => clearTimeout(t);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i, rounds]);

  useEffect(() => {
    if (result) nextRef.current?.focus();
  }, [result]);

  const restart = (lvl = level) => {
    setRounds(makeRounds(lvl));
    setI(0);
    setResult(null);
    setScore(0);
  };

  const choose = (w) => {
    const ok = w.id === r.answer.id;
    setResult({ ok, chosen: w.id });
    if (ok) {
      setScore((s) => s + 1);
      addXP(5);
    }
  };

  const header = (
    <>
      <nav aria-label="Breadcrumb" className="breadcrumb"><a href="#/practice">Practice</a> <span aria-hidden="true">/</span> <span>Listening</span></nav>
      <PageHeader eyebrow="Hören" title="Listening" lead="Listen to the word and choose what you heard. Replay as often as you like — or slow it down." />
      <div className="segmented" role="group" aria-label="Choose level">
        {LEVEL_OPTIONS.map((l) => (
          <button key={l} type="button" aria-pressed={level === l} onClick={() => { setLevel(l); restart(l); }}>
            {l === 'all' ? 'All levels' : l}
          </button>
        ))}
      </div>
    </>
  );

  if (!canSpeak) {
    return (
      <>
        {header}
        <p className="notice" role="note">
          Listening practice needs speech output, which your browser doesn’t support. Please try Chrome, Edge or Safari.
        </p>
      </>
    );
  }

  if (done) {
    return (
      <>
        {header}
        <ResultScreen score={score} total={rounds.length} xp={score * 5} onRestart={() => restart()} backHref="#/practice" backLabel="All games" />
      </>
    );
  }

  return (
    <>
      {header}
      <div className="game-status">
        <span>Word {i + 1} of {rounds.length}</span>
        <span>Score: {score}</span>
      </div>
      <ProgressBar value={i + (result ? 1 : 0)} max={rounds.length} label="Game progress" />

      <section className="card game-stage" aria-labelledby="listen-h">
        <h2 id="listen-h" className="game-prompt">What do you hear?</h2>
        <div className="listen-controls">
          <button type="button" className="play-btn" onClick={() => play()} aria-label="Play the word">
            <SpeakerIcon />
          </button>
          <button type="button" className="btn btn-small" onClick={() => play(true)}>🐢 Slower</button>
        </div>

        <div className="choices" role="group" aria-label="Choose the word you heard">
          {r.options.map((w, k) => {
            const state = result ? (w.id === r.answer.id ? 'correct' : w.id === result.chosen ? 'wrong' : '') : '';
            return (
              <button key={w.id} type="button" lang="de" className={`choice ${state}`} disabled={!!result} onClick={() => choose(w)}>
                <span className="choice-key" aria-hidden="true">{String.fromCharCode(65 + k)}</span>
                <span>{displayWord(w)}</span>
                {state === 'correct' && <span className="choice-mark"> ✓<span className="sr-only"> correct answer</span></span>}
                {state === 'wrong' && <span className="choice-mark"> ✗<span className="sr-only"> your answer</span></span>}
              </button>
            );
          })}
        </div>

        <Feedback result={result}>
          {result && <p><strong lang="de">{displayWord(r.answer)}</strong> — {r.answer.en}</p>}
        </Feedback>
        {result && (
          <button type="button" ref={nextRef} className="btn btn-primary" onClick={() => { setI(i + 1); setResult(null); }}>
            {i + 1 < rounds.length ? 'Next word →' : 'See results'}
          </button>
        )}
      </section>
    </>
  );
}
