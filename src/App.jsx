import { useEffect, useRef, useState } from 'react';
import { useApp, computeStreak } from './state.jsx';
import Home from './pages/Home.jsx';
import Lessons from './pages/Lessons.jsx';
import Lesson from './pages/Lesson.jsx';
import Vocabulary from './pages/Vocabulary.jsx';
import Deck from './pages/Deck.jsx';
import Flashcards from './pages/Flashcards.jsx';
import Practice from './pages/Practice.jsx';
import GenderGame from './pages/GenderGame.jsx';
import VerbDrill from './pages/VerbDrill.jsx';
import SentenceBuilder from './pages/SentenceBuilder.jsx';
import Listening from './pages/Listening.jsx';
import Reference from './pages/Reference.jsx';
import ProgressPage from './pages/ProgressPage.jsx';
import Settings from './pages/Settings.jsx';

const NAV = [
  { href: '#/', label: 'Home', match: (p) => p === '/' },
  { href: '#/lessons', label: 'Lessons', match: (p) => p.startsWith('/lessons') },
  { href: '#/vocab', label: 'Vocabulary', match: (p) => p.startsWith('/vocab') },
  { href: '#/practice', label: 'Practice', match: (p) => p.startsWith('/practice') },
  { href: '#/reference', label: 'Grammar tables', match: (p) => p.startsWith('/reference') },
  { href: '#/progress', label: 'Progress', match: (p) => p.startsWith('/progress') },
  { href: '#/settings', label: 'Settings', match: (p) => p.startsWith('/settings') },
];

function useHashPath() {
  const read = () => decodeURIComponent(window.location.hash.slice(1)) || '/';
  const [path, setPath] = useState(read);
  useEffect(() => {
    const onChange = () => setPath(read());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return path;
}

function route(path) {
  const parts = path.split('/').filter(Boolean);
  const [a, b, c] = parts;
  switch (a) {
    case undefined:
      return <Home />;
    case 'lessons':
      return b ? <Lesson id={b} key={b} /> : <Lessons />;
    case 'vocab':
      if (b && c === 'study') return <Flashcards deckId={b} key={b} />;
      return b ? <Deck id={b} key={b} /> : <Vocabulary />;
    case 'practice':
      if (b === 'gender') return <GenderGame />;
      if (b === 'verbs') return <VerbDrill />;
      if (b === 'sentences') return <SentenceBuilder />;
      if (b === 'listening') return <Listening />;
      return <Practice />;
    case 'reference':
      return <Reference />;
    case 'progress':
      return <ProgressPage />;
    case 'settings':
      return <Settings />;
    default:
      return (
        <section className="page-header">
          <h1 tabIndex={-1}>Seite nicht gefunden</h1>
          <p className="lead">Page not found. <a href="#/">Go home</a></p>
        </section>
      );
  }
}

export default function App() {
  const path = useHashPath();
  const mainRef = useRef(null);
  const first = useRef(true);
  const { progress } = useApp();
  const streak = computeStreak(progress.activity);

  // Move focus to the new page heading on navigation (helps screen reader & keyboard users).
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    window.scrollTo(0, 0);
    const h1 = mainRef.current?.querySelector('h1');
    h1?.focus({ preventScroll: true });
    if (h1) document.title = `${h1.textContent} · Deutsch Trainer`;
  }, [path]);

  return (
    <>
      <a className="skip-link" href="#main" onClick={(e) => { e.preventDefault(); mainRef.current?.focus(); }}>
        Skip to content
      </a>
      <header className="site-header">
        <div className="header-inner">
          <a href="#/" className="brand" aria-label="Deutsch Trainer, home">
            <span className="brand-flag" aria-hidden="true"><i /><i /><i /></span>
            <span className="brand-text">
              Deutsch<span className="brand-dot">·</span>Trainer
              <small>A0 – A2</small>
            </span>
          </a>
          <div className="header-stats" role="group" aria-label="Your stats">
            <span className="stat-chip" title="Day streak">
              <span aria-hidden="true">🔥</span> {streak} <span className="sr-only">day streak</span>
            </span>
            <span className="stat-chip" title="Total XP">
              <span aria-hidden="true">⭐</span> {progress.xp} <span className="sr-only">XP</span>
            </span>
          </div>
        </div>
        <nav className="main-nav" aria-label="Main">
          <ul>
            {NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href} aria-current={item.match(path) ? 'page' : undefined}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      <main id="main" ref={mainRef} tabIndex={-1}>
        {route(path)}
      </main>
      <footer className="site-footer">
        <p>
          Viel Erfolg! · Your progress is saved in this browser only. ·{' '}
          <a href="#/settings">Accessibility settings</a>
        </p>
      </footer>
    </>
  );
}
