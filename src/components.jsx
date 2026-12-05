import { Fragment, useEffect, useId, useMemo, useRef, useState } from 'react';
import { useApp } from './state.jsx';
import { canSpeak } from './lib/speech.js';

/** Renders **bold** markers and blank-line paragraphs. */
export function RichText({ text }) {
  if (!text) return null;
  return text.split(/\n\n+/).map((para, i) => (
    <p key={i}>
      {para.split(/(\*\*[^*]+\*\*)/g).map((part, j) =>
        part.startsWith('**') ? <strong key={j}>{part.slice(2, -2)}</strong> : <Fragment key={j}>{part}</Fragment>,
      )}
    </p>
  ));
}

export function SpeakerIcon() {
  return (
    <svg viewBox="0 0 24 24" width="1.1em" height="1.1em" aria-hidden="true" focusable="false">
      <path fill="currentColor" d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z" />
    </svg>
  );
}

export function SpeakButton({ text, label, className = '', size = 'md' }) {
  const { speak } = useApp();
  if (!canSpeak) return null;
  return (
    <button
      type="button"
      className={`speak-btn speak-${size} ${className}`}
      onClick={() => speak(text)}
      aria-label={label || `Listen: ${text}`}
      title="Listen"
    >
      <SpeakerIcon />
    </button>
  );
}

/** A German word with its gender colour and a text marker (never colour alone). */
export function GermanWord({ word, showArticle = true }) {
  return (
    <span lang="de" className="german-word">
      {word.article && showArticle && <span className={`article article-${word.article}`}>{word.article} </span>}
      {word.de}
    </span>
  );
}

export function LevelBadge({ level }) {
  return (
    <span className={`level-badge level-${level}`} aria-label={`Level ${level}`}>
      {level}
    </span>
  );
}

export function ProgressBar({ value, max, label }) {
  const pct = max ? Math.round((value / max) * 100) : 0;
  return (
    <div className="progress" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={max} aria-label={label}>
      <div className="progress-fill" style={{ width: `${Math.min(100, pct)}%` }} />
    </div>
  );
}

const SPECIALS = ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'];

/** Text input with an on-screen umlaut keyboard. */
export function TypeAnswer({ label, onSubmit, disabled = false, autoFocus = true, placeholder = 'Type your answer…' }) {
  const [value, setValue] = useState('');
  const ref = useRef(null);
  const id = useId();

  useEffect(() => {
    if (autoFocus && !disabled) ref.current?.focus();
  }, [autoFocus, disabled]);

  const insert = (ch) => {
    const el = ref.current;
    const start = el.selectionStart ?? value.length;
    const end = el.selectionEnd ?? value.length;
    setValue(value.slice(0, start) + ch + value.slice(end));
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + ch.length, start + ch.length);
    });
  };

  return (
    <form
      className="type-answer"
      onSubmit={(e) => {
        e.preventDefault();
        if (value.trim() && !disabled) onSubmit(value);
      }}
    >
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <div className="type-row">
        <input
          id={id}
          ref={ref}
          lang="de"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          disabled={disabled}
          placeholder={placeholder}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
        />
        <button type="submit" className="btn btn-primary" disabled={disabled || !value.trim()}>
          Check
        </button>
      </div>
      <div className="umlauts" role="group" aria-label="Insert German special characters">
        {SPECIALS.map((c) => (
          <button key={c} type="button" className="key" onClick={() => insert(c)} disabled={disabled} aria-label={`Insert ${c}`}>
            {c}
          </button>
        ))}
      </div>
    </form>
  );
}

/** Always-mounted live region so screen readers announce results. */
export function Feedback({ result, children }) {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const praise = useMemo(() => PRAISE[Math.floor(Math.random() * PRAISE.length)], [result]);
  return (
    <div role="status" aria-live="polite" className={`feedback ${result ? (result.ok ? 'is-correct' : 'is-wrong') : ''}`}>
      {result && (
        <>
          <p className="feedback-title">
            <span aria-hidden="true">{result.ok ? '✓ ' : '✗ '}</span>
            {result.ok ? praise : 'Not quite.'}
          </p>
          {children}
        </>
      )}
    </div>
  );
}

const PRAISE = ['Richtig!', 'Super!', 'Sehr gut!', 'Genau!', 'Toll!', 'Prima!'];

export function ResultScreen({ score, total, xp, onRestart, backHref, backLabel, children }) {
  const pct = total ? score / total : 0;
  const headingRef = useRef(null);
  useEffect(() => headingRef.current?.focus(), []);
  const msg = pct === 1 ? 'Perfekt! 🎉' : pct >= 0.8 ? 'Sehr gut! 👏' : pct >= 0.5 ? 'Gut gemacht! 💪' : 'Weiter üben! 📚';
  return (
    <section className="result card" aria-labelledby="result-heading">
      <h2 id="result-heading" ref={headingRef} tabIndex={-1}>
        {msg}
      </h2>
      <p className="result-score">
        <span className="big">{score}</span> / {total} correct
      </p>
      {xp > 0 && <p className="xp-pill">+{xp} XP</p>}
      {children}
      <div className="btn-row">
        <button type="button" className="btn btn-primary" onClick={onRestart}>
          Play again
        </button>
        {backHref && (
          <a className="btn" href={backHref}>
            {backLabel || 'Back'}
          </a>
        )}
      </div>
    </section>
  );
}

export function PageHeader({ eyebrow, title, lead, children }) {
  return (
    <header className="page-header">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h1 tabIndex={-1}>{title}</h1>
      {lead && <p className="lead">{lead}</p>}
      {children}
    </header>
  );
}

export function SpeechWarning() {
  if (canSpeak) return null;
  return (
    <p className="notice" role="note">
      Your browser doesn’t support speech output, so audio buttons are hidden. Try Chrome, Edge or Safari for listening practice.
    </p>
  );
}
