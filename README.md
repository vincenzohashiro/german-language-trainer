# Deutsch Trainer (A0–A2)

**▶ Live site: https://vincenzohashiro.github.io/german-language-trainer/**

An interactive, accessible German trainer built with React + Vite.

## Run it

```bash
npm install      # first time only
npm run dev      # start at http://localhost:5173
npm run build    # production build in dist/ (static files, host anywhere)
npm run preview  # serve the production build locally
```

## What's inside

| Area | What it does |
| --- | --- |
| **Lessons** (29) | A0: full interactive alphabet (A–Z + Ä Ö Ü ß), greetings, numbers, introductions, countries & languages, ordering in a café · A1: articles, sein/haben, present tense, word order, possessives, accusative, negation, modals, imperative, time, dates, prepositions · A2: separable verbs, Perfekt, war/hatte, dative, two-way prepositions, reflexive verbs, adjective endings, weil/dass/wenn, comparison, polite forms (würde/könnte/hätte), future. Each has key points, explanations, tables, listenable examples, a dialogue, common mistakes, tips/culture notes and a quiz (80% to complete). |
| **Vocabulary** (19 decks, ~340 words) | Word lists with gender colours and plurals, plus flashcards with spaced repetition (Leitner boxes: today → 1 → 3 → 7 → 16 days). |
| **Practice** | der/die/das game with gender-pattern hints, verb conjugation drill (42 verbs), sentence builder (42 sentences), listening quiz. |
| **Grammar tables** (18) | One-page reference: alphabet, cases, pronouns, possessives, verb endings, sein/haben, imperative, reflexive pronouns, adjective endings, prepositions, ordinals, Konjunktiv II, participles, verb position. |
| **Progress** | XP, daily goal, streak, 7-day chart, lesson and vocabulary stats. Stored in `localStorage`. |

## Accessibility

- Keyboard-first: skip link, visible focus rings, focus moves to the new page heading and to the next action after each answer; shortcuts (Space, 1/2/3).
- Screen readers: semantic landmarks, `lang="de"` on German text (correct pronunciation), live regions announce right/wrong, progress bars have ARIA values.
- Never colour alone: right/wrong use ✓/✗ + text; genders always show the article word.
- Settings: light / dark / high-contrast themes, text size up to 150%, extra letter/line spacing, reduced motion, hide translations, voice and speech speed.
- Atkinson Hyperlegible font, 44px+ touch targets, umlaut keyboard (ä ö ü ß), and typed answers accept `ae/oe/ue/ss`.

Audio uses the browser's built-in speech synthesis (best in Chrome, Edge, Safari). On Windows, install a German voice under *Settings → Time & language → Speech* for the best sound.

## Adding content

- Lessons: `src/data/lessons.js` (order), `src/data/lessonsMore.js`, `src/data/lessonExtras.js`
- Alphabet: `src/data/alphabet.js`
- Vocabulary: `src/data/vocab.js`
- Verbs & sentences: `src/data/practice.js`
