import { useEffect, useRef, useState } from 'react';
import { useApp } from '../state.jsx';
import { PRONOUNS, VERB_GROUPS, verbs } from '../data/practice.js';
import { checkAnswer, pick } from '../lib/util.js';
import { Feedback, PageHeader, ProgressBar, ResultScreen, SpeakButton, TypeAnswer } from '../components.jsx';

const ROUNDS = 10;

function makeRounds(group) {
  const pool = group === 'all' ? verbs : verbs.filter((v) => v.group === group);
  return Array.from({ length: ROUNDS }, () => {
    const verb = pick(pool);
    const p = Math.floor(Math.random() * 6);
    // For the er/sie/es and sie/Sie rows, show one concrete pronoun.
    const shown = p === 2 ? pick(['er', 'sie', 'es']) : p === 5 ? pick(['sie (they)', 'Sie']) : PRONOUNS[p];
    return { verb, p, shown };
  });
}

export default function VerbDrill() {
  const { addXP } = useApp();
  const [group, setGroup] = useState('all');
  const [rounds, setRounds] = useState(() => makeRounds('all'));
  const [i, setI] = useState(0);
  const [result, setResult] = useState(null);
  const [score, setScore] = useState(0);
  const nextRef = useRef(null);
  const done = i >= rounds.length;
  const r = rounds[i];

  useEffect(() => {
    if (result) nextRef.current?.focus();
  }, [result]);

  const restart = (g = group) => {
    setRounds(makeRounds(g));
    setI(0);
    setResult(null);
    setScore(0);
  };

  const submit = (value) => {
    const answer = r.verb.forms[r.p];
    const res = checkAnswer(value.replace(/^(ich|du|er|sie|es|wir|ihr|Sie)\s+/i, ''), [answer]);
    setResult(res);
    if (res.ok) {
      setScore((s) => s + 1);
      addXP(5);
    }
  };

  const header = (
    <>
      <nav aria-label="Breadcrumb" className="breadcrumb"><a href="#/practice">Practice</a> <span aria-hidden="true">/</span> <span>Verb drill</span></nav>
      <PageHeader eyebrow="Konjugation" title="Verb drill" lead="Type the present-tense form that matches the pronoun. The full table appears after each answer." />
      <div className="segmented" role="group" aria-label="Choose verb group">
        {VERB_GROUPS.map((g) => (
          <button key={g.id} type="button" aria-pressed={group === g.id} onClick={() => { setGroup(g.id); restart(g.id); }}>
            {g.label}
          </button>
        ))}
      </div>
    </>
  );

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
        <span>Round {i + 1} of {rounds.length}</span>
        <span>Score: {score}</span>
      </div>
      <ProgressBar value={i + (result ? 1 : 0)} max={rounds.length} label="Drill progress" />

      <section className="card game-stage" aria-labelledby="verb-prompt">
        <p className="game-prompt">
          <span lang="de" className="verb-inf">{r.verb.inf}</span> — {r.verb.en}
        </p>
        <h2 id="verb-prompt" className="game-word" lang="de">
          {r.shown} <span className="blank" aria-label="blank">{result ? r.verb.forms[r.p] : '_____'}</span>
        </h2>
        <TypeAnswer key={i} label={`Conjugate ${r.verb.inf} for ${r.shown}`} disabled={!!result} onSubmit={submit} placeholder="e.g. lerne" />

        <Feedback result={result}>
          {result?.note && <p>{result.note}</p>}
          {result && !result.ok && <p>Correct form: <strong lang="de">{r.shown} {r.verb.forms[r.p]}</strong></p>}
        </Feedback>

        {result && (
          <>
            <div className="table-wrap conj-table" tabIndex={0} role="region" aria-label={`Conjugation of ${r.verb.inf}`}>
              <table>
                <caption>
                  <span lang="de">{r.verb.inf}</span> — present tense <SpeakButton text={r.verb.forms.map((f, k) => `${PRONOUNS[k].split('/')[0]} ${f}`).join(', ')} size="sm" label={`Listen to all forms of ${r.verb.inf}`} />
                </caption>
                <tbody>
                  {PRONOUNS.map((p, k) => (
                    <tr key={p} className={k === r.p ? 'row-hl' : ''}>
                      <th scope="row" lang="de">{p}</th>
                      <td lang="de">{r.verb.forms[k]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <button type="button" ref={nextRef} className="btn btn-primary" onClick={() => { setI(i + 1); setResult(null); }}>
              {i + 1 < rounds.length ? 'Next verb →' : 'See results'}
            </button>
          </>
        )}
      </section>
    </>
  );
}
