import { PageHeader } from '../components.jsx';

const GAMES = [
  { href: '#/practice/gender', icon: '🎯', title: 'der, die oder das?', desc: 'Guess the gender of nouns. Learn the patterns that give gender away — and the exceptions.', skill: 'Articles · A0–A2' },
  { href: '#/practice/verbs', icon: '🔤', title: 'Verb drill', desc: 'Type the right present-tense form: regular, stem-changing, modal and irregular verbs.', skill: 'Conjugation · A1–A2' },
  { href: '#/practice/sentences', icon: '🧩', title: 'Sentence builder', desc: 'Put the words in the right order. Trains verb position 2, questions and verb-at-the-end.', skill: 'Word order · A0–A2' },
  { href: '#/practice/listening', icon: '🎧', title: 'Listening', desc: 'Hear a word and pick what you heard. Trains your ear for German sounds.', skill: 'Listening · A0–A2' },
];

export default function Practice() {
  return (
    <>
      <PageHeader eyebrow="Üben" title="Practice" lead="Short games, about 10 rounds each. Every correct answer earns XP." />
      <ul className="game-grid">
        {GAMES.map((g) => (
          <li key={g.href}>
            <a href={g.href} className="card game-card">
              <span className="game-icon" aria-hidden="true">{g.icon}</span>
              <span className="game-title" lang={g.title.includes('der') ? 'de' : undefined}>{g.title}</span>
              <span className="game-skill">{g.skill}</span>
              <span className="game-desc">{g.desc}</span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
