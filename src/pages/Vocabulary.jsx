import { useApp } from '../state.jsx';
import { decks, allWords } from '../data/vocab.js';
import { LevelBadge, PageHeader, ProgressBar } from '../components.jsx';

export default function Vocabulary() {
  const { progress } = useApp();
  const now = Date.now();
  const dueAll = allWords.filter((w) => progress.srs[w.id] && progress.srs[w.id].due <= now).length;

  return (
    <>
      <PageHeader
        eyebrow="Wortschatz"
        title="Vocabulary"
        lead="Themed word decks with spaced-repetition flashcards. Rate each card honestly — words you find hard come back sooner."
      />

      <section className="card review-banner" aria-labelledby="review-h">
        <div>
          <h2 id="review-h">Daily review</h2>
          <p className="muted">
            {dueAll > 0 ? `${dueAll} card${dueAll === 1 ? '' : 's'} due for review across all decks.` : 'Nothing due right now. Start a new deck below!'}
          </p>
        </div>
        {dueAll > 0 && <a className="btn btn-primary" href="#/vocab/review/study">Review now</a>}
      </section>

      <ul className="deck-grid">
        {decks.map((d) => {
          const learned = d.words.filter((w) => (progress.srs[w.id]?.box || 0) >= 3).length;
          const seen = d.words.filter((w) => progress.srs[w.id]).length;
          const due = d.words.filter((w) => progress.srs[w.id] && progress.srs[w.id].due <= now).length;
          return (
            <li key={d.id} className="card deck-card">
              <div className="deck-head">
                <span className="deck-icon" aria-hidden="true">{d.icon}</span>
                <LevelBadge level={d.level} />
              </div>
              <h2 className="deck-title">
                <a href={`#/vocab/${d.id}`}><span lang="de">{d.title}</span></a>
              </h2>
              <p className="muted">{d.en} · {d.words.length} words</p>
              <ProgressBar value={learned} max={d.words.length} label={`${d.title}: words learned`} />
              <p className="small">
                {learned} learned · {seen} seen{due > 0 && <strong> · {due} due</strong>}
              </p>
              <div className="btn-row">
                <a className="btn btn-primary btn-small" href={`#/vocab/${d.id}/study`} aria-label={`Study ${d.en}`}>Study</a>
                <a className="btn btn-small" href={`#/vocab/${d.id}`} aria-label={`Browse ${d.en} word list`}>Word list</a>
              </div>
            </li>
          );
        })}
      </ul>
    </>
  );
}
