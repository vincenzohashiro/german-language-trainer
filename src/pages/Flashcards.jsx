import { useEffect, useRef, useState } from 'react';
import { useApp } from '../state.jsx';
import { allWords, deckById } from '../data/vocab.js';
import { shuffle } from '../lib/util.js';
import { GermanWord, PageHeader, ProgressBar, SpeakButton, SpeechWarning } from '../components.jsx';

const NEW_PER_SESSION = 10;

function buildQueue(deckId, srs) {
  const now = Date.now();
  const words = deckId === 'review' ? allWords : deckById[deckId]?.words || [];
  const due = words.filter((w) => srs[w.id] && srs[w.id].due <= now);
  const fresh = deckId === 'review' ? [] : words.filter((w) => !srs[w.id]).slice(0, NEW_PER_SESSION);
  return [...shuffle(due), ...fresh];
}

export default function Flashcards({ deckId }) {
  const { progress, reviewCard, addXP } = useApp();
  const deck = deckById[deckId];
  const [queue, setQueue] = useState(() => buildQueue(deckId, progress.srs));
  const [total] = useState(queue.length);
  const [reviewed, setReviewed] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [direction, setDirection] = useState('de-en');
  const [extra, setExtra] = useState(false);
  const cardRef = useRef(null);
  const card = queue[0];
  const title = deck ? deck.title : 'Daily review';

  const rate = (grade) => {
    reviewCard(card.id, grade);
    addXP(grade === 'again' ? 1 : 5);
    setReviewed((r) => r + 1);
    setQueue(([cur, ...rest]) => (grade === 'again' ? [...rest, cur] : rest));
    setFlipped(false);
    requestAnimationFrame(() => cardRef.current?.focus());
  };

  // Keyboard shortcuts: Space/Enter flip, 1/2/3 rate.
  useEffect(() => {
    const onKey = (e) => {
      if (!card || e.target.closest('input, textarea, select')) return;
      if (!flipped && (e.key === ' ' || e.key === 'Enter') && !e.target.closest('button, a')) {
        e.preventDefault();
        setFlipped(true);
      } else if (flipped && ['1', '2', '3'].includes(e.key)) {
        rate({ 1: 'again', 2: 'good', 3: 'easy' }[e.key]);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const heading = (
    <PageHeader
      eyebrow="Flashcards"
      title={<span lang="de">{title}</span>}
      lead={deck ? deck.en : 'Cards from all decks that are due today.'}
    />
  );

  if (!card) {
    const nothing = total === 0;
    return (
      <>
        {heading}
        <section className="card result">
          <h2>{nothing ? 'Nothing to study right now' : 'Session complete! 🎉'}</h2>
          <p>
            {nothing
              ? 'All cards in this deck are scheduled for later. Come back tomorrow, or try a practice game.'
              : `You reviewed ${reviewed} cards. They’ll come back right before you’re likely to forget them.`}
          </p>
          <div className="btn-row">
            {!nothing && deckId !== 'review' && !extra && (
              <button type="button" className="btn btn-primary" onClick={() => { setQueue(buildQueue(deckId, progress.srs)); setExtra(true); }}>
                Study more new words
              </button>
            )}
            <a className="btn" href="#/vocab">All decks</a>
            <a className="btn" href="#/practice">Practice games</a>
          </div>
        </section>
      </>
    );
  }

  const germanText = card.article ? `${card.article} ${card.de}` : card.de;
  const front =
    direction === 'de-en' ? (
      <p className="fc-main"><GermanWord word={card} /></p>
    ) : (
      <p className="fc-main">{card.en}</p>
    );
  const back =
    direction === 'de-en' ? (
      <p className="fc-answer">{card.en}</p>
    ) : (
      <p className="fc-answer"><GermanWord word={card} /></p>
    );

  return (
    <>
      <nav aria-label="Breadcrumb" className="breadcrumb">
        <a href="#/vocab">Vocabulary</a> <span aria-hidden="true">/</span> <span>Flashcards</span>
      </nav>
      {heading}
      <SpeechWarning />
      <div className="fc-toolbar">
        <div className="segmented" role="group" aria-label="Card direction">
          <button type="button" aria-pressed={direction === 'de-en'} onClick={() => { setDirection('de-en'); setFlipped(false); }}>
            German → English
          </button>
          <button type="button" aria-pressed={direction === 'en-de'} onClick={() => { setDirection('en-de'); setFlipped(false); }}>
            English → German
          </button>
        </div>
        <p className="small muted" aria-live="polite">{queue.length} card{queue.length === 1 ? '' : 's'} left</p>
      </div>
      <ProgressBar value={reviewed} max={Math.max(total, reviewed + queue.length)} label="Session progress" />

      <section
        className={`flashcard card ${flipped ? 'is-flipped' : ''}`}
        ref={cardRef}
        tabIndex={-1}
        aria-label={`Flashcard. ${flipped ? 'Answer shown' : 'Question side'}`}
      >
        <div className="fc-tags">
          <span className="tag">{card.pos}</span>
          {!progress.srs[card.id] && <span className="tag tag-new">new</span>}
        </div>
        {front}
        {(direction === 'de-en' || flipped) && <SpeakButton text={germanText} size="lg" />}
        <div aria-live="polite">
          {flipped && (
            <div className="fc-back">
              {back}
              {card.plural && <p className="muted">Plural: <span lang="de">{card.plural}</span></p>}
            </div>
          )}
        </div>
      </section>

      {!flipped ? (
        <div className="btn-row center">
          <button type="button" className="btn btn-primary btn-lg" onClick={() => setFlipped(true)}>
            Show answer <kbd>Space</kbd>
          </button>
        </div>
      ) : (
        <div className="rate-row" role="group" aria-label="How well did you know it?">
          <button type="button" className="btn rate rate-again" onClick={() => rate('again')}>
            <span>Again</span><small>didn’t know <kbd>1</kbd></small>
          </button>
          <button type="button" className="btn rate rate-good" onClick={() => rate('good')}>
            <span>Good</span><small>knew it <kbd>2</kbd></small>
          </button>
          <button type="button" className="btn rate rate-easy" onClick={() => rate('easy')}>
            <span>Easy</span><small>instantly <kbd>3</kbd></small>
          </button>
        </div>
      )}
    </>
  );
}
