import { useApp } from '../state.jsx';
import { deckById } from '../data/vocab.js';
import { GermanWord, PageHeader, SpeakButton, SpeechWarning } from '../components.jsx';

const STATUS = (box) => (!box ? ['New', 'new'] : box >= 3 ? ['Learned', 'learned'] : ['Learning', 'learning']);

export default function Deck({ id }) {
  const deck = deckById[id];
  const { progress } = useApp();
  if (!deck) return <PageHeader title="Deck not found" lead={<a href="#/vocab">Back to vocabulary</a>} />;

  return (
    <>
      <nav aria-label="Breadcrumb" className="breadcrumb">
        <a href="#/vocab">Vocabulary</a> <span aria-hidden="true">/</span> <span>{deck.en}</span>
      </nav>
      <PageHeader eyebrow={`${deck.level} · ${deck.words.length} words`} title={<><span aria-hidden="true">{deck.icon} </span><span lang="de">{deck.title}</span> <span className="h1-sub">{deck.en}</span></>}>
        <div className="btn-row">
          <a className="btn btn-primary" href={`#/vocab/${deck.id}/study`}>Study with flashcards</a>
        </div>
      </PageHeader>
      <SpeechWarning />
      {deck.words.some((w) => w.article) && (
        <p className="legend">
          Gender colours: <span className="article article-der">der</span> masculine ·{' '}
          <span className="article article-die">die</span> feminine · <span className="article article-das">das</span> neuter
        </p>
      )}
      <div className="table-wrap" tabIndex={0} role="region" aria-label={`${deck.en} word list`}>
        <table className="word-table">
          <thead>
            <tr>
              <th scope="col">German</th>
              <th scope="col">English</th>
              <th scope="col">Plural</th>
              <th scope="col">Status</th>
              <th scope="col"><span className="sr-only">Listen</span></th>
            </tr>
          </thead>
          <tbody>
            {deck.words.map((w) => {
              const [label, cls] = STATUS(progress.srs[w.id]?.box);
              return (
                <tr key={w.id}>
                  <th scope="row"><GermanWord word={w} /></th>
                  <td>{w.en}</td>
                  <td lang="de">{w.plural || <span className="muted" aria-label="none">—</span>}</td>
                  <td><span className={`status status-${cls}`}>{label}</span></td>
                  <td><SpeakButton text={w.article ? `${w.article} ${w.de}` : w.de} size="sm" /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
