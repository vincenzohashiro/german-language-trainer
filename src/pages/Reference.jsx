import { PageHeader } from '../components.jsx';
import { alphabet } from '../data/alphabet.js';

const TABLES_BASE = [
  {
    id: 'articles',
    title: 'Articles in all cases',
    note: 'Nominative = subject · Accusative = direct object · Dative = indirect object & after dative prepositions.',
    head: ['', 'masculine', 'feminine', 'neuter', 'plural'],
    rows: [
      ['Nominative', 'der / ein', 'die / eine', 'das / ein', 'die / —'],
      ['Accusative', 'den / einen', 'die / eine', 'das / ein', 'die / —'],
      ['Dative', 'dem / einem', 'der / einer', 'dem / einem', 'den (+n) / —'],
    ],
  },
  {
    id: 'pronouns',
    title: 'Personal pronouns',
    head: ['English', 'Nominative', 'Accusative', 'Dative'],
    rows: [
      ['I / me', 'ich', 'mich', 'mir'],
      ['you (informal)', 'du', 'dich', 'dir'],
      ['he / him', 'er', 'ihn', 'ihm'],
      ['she / her', 'sie', 'sie', 'ihr'],
      ['it', 'es', 'es', 'ihm'],
      ['we / us', 'wir', 'uns', 'uns'],
      ['you all', 'ihr', 'euch', 'euch'],
      ['they / them', 'sie', 'sie', 'ihnen'],
      ['you (formal)', 'Sie', 'Sie', 'Ihnen'],
    ],
  },
  {
    id: 'possessive',
    title: 'Possessive articles (my, your…)',
    note: 'They take the same endings as ein: mein Bruder, meine Schwester, meinen Bruder (acc.), meinem Bruder (dat.).',
    head: ['English', 'German'],
    rows: [
      ['my', 'mein'], ['your (du)', 'dein'], ['his / its', 'sein'], ['her', 'ihr'],
      ['our', 'unser'], ['your (ihr)', 'euer'], ['their', 'ihr'], ['your (Sie)', 'Ihr'],
    ],
  },
  {
    id: 'questions',
    title: 'Question words',
    head: ['German', 'English', 'Example'],
    rows: [
      ['wer', 'who', 'Wer ist das?'],
      ['was', 'what', 'Was machst du?'],
      ['wo', 'where', 'Wo wohnst du?'],
      ['woher', 'where from', 'Woher kommst du?'],
      ['wohin', 'where to', 'Wohin fährst du?'],
      ['wann', 'when', 'Wann kommst du?'],
      ['wie', 'how', 'Wie geht’s?'],
      ['warum', 'why', 'Warum lernst du Deutsch?'],
      ['wie viel', 'how much', 'Wie viel kostet das?'],
      ['welche/r/s', 'which', 'Welcher Bus fährt zum Bahnhof?'],
    ],
  },
  {
    id: 'prepositions',
    title: 'Prepositions by case',
    head: ['Case', 'Prepositions'],
    rows: [
      ['Accusative', 'durch, für, gegen, ohne, um'],
      ['Dative', 'aus, bei, mit, nach, seit, von, zu, gegenüber'],
      ['Two-way (wo? → Dat. / wohin? → Acc.)', 'in, an, auf, über, unter, vor, hinter, neben, zwischen'],
    ],
  },
  {
    id: 'word-order',
    title: 'Where does the verb go?',
    head: ['Sentence type', 'Verb position', 'Example'],
    rows: [
      ['Statement', '2nd position', 'Morgen fahre ich nach Berlin.'],
      ['W-question', '2nd position', 'Wann fährst du nach Berlin?'],
      ['Yes/no question', '1st position', 'Fährst du morgen nach Berlin?'],
      ['Command (Sie)', '1st position', 'Fahren Sie bitte langsam!'],
      ['Modal / Perfekt', '2nd + infinitive/participle at end', 'Ich muss morgen fahren. / Ich bin gefahren.'],
      ['After weil, dass, wenn, ob', 'at the end', '…, weil ich morgen nach Berlin fahre.'],
    ],
  },
  {
    id: 'alphabet-ref',
    title: 'The alphabet (letter names)',
    note: 'Tap through the interactive version with audio in Lesson 1.',
    head: ['Letter', 'Name', 'Example'],
    rows: alphabet.map(([l, name, , ex, en]) => [l, name, `${ex} (${en})`]),
  },
  {
    id: 'sein-haben-ref',
    title: 'sein & haben: present and past',
    head: ['', 'sein', 'war', 'haben', 'hatte'],
    rows: [
      ['ich', 'bin', 'war', 'habe', 'hatte'],
      ['du', 'bist', 'warst', 'hast', 'hattest'],
      ['er/sie/es', 'ist', 'war', 'hat', 'hatte'],
      ['wir', 'sind', 'waren', 'haben', 'hatten'],
      ['ihr', 'seid', 'wart', 'habt', 'hattet'],
      ['sie/Sie', 'sind', 'waren', 'haben', 'hatten'],
    ],
  },
  {
    id: 'endings-ref',
    title: 'Present tense endings',
    note: 'Stem-changing verbs (e→i, e→ie, a→ä) change only for du and er/sie/es.',
    head: ['Person', 'Ending', 'lernen', 'arbeiten', 'sprechen'],
    rows: [
      ['ich', '-e', 'lerne', 'arbeite', 'spreche'],
      ['du', '-st', 'lernst', 'arbeitest', 'sprichst'],
      ['er/sie/es', '-t', 'lernt', 'arbeitet', 'spricht'],
      ['wir', '-en', 'lernen', 'arbeiten', 'sprechen'],
      ['ihr', '-t', 'lernt', 'arbeitet', 'sprecht'],
      ['sie/Sie', '-en', 'lernen', 'arbeiten', 'sprechen'],
    ],
  },
  {
    id: 'reflexive-ref',
    title: 'Reflexive pronouns',
    head: ['Person', 'Accusative', 'Dative'],
    rows: [
      ['ich', 'mich', 'mir'], ['du', 'dich', 'dir'], ['er/sie/es', 'sich', 'sich'],
      ['wir', 'uns', 'uns'], ['ihr', 'euch', 'euch'], ['sie/Sie', 'sich', 'sich'],
    ],
  },
  {
    id: 'imperative-ref',
    title: 'Imperative',
    head: ['Verb', 'du', 'ihr', 'Sie'],
    rows: [
      ['kommen', 'Komm!', 'Kommt!', 'Kommen Sie!'],
      ['nehmen', 'Nimm!', 'Nehmt!', 'Nehmen Sie!'],
      ['fahren', 'Fahr!', 'Fahrt!', 'Fahren Sie!'],
      ['aufstehen', 'Steh auf!', 'Steht auf!', 'Stehen Sie auf!'],
      ['sein', 'Sei!', 'Seid!', 'Seien Sie!'],
    ],
  },
  {
    id: 'adj-def-ref',
    title: 'Adjective endings after der/die/das',
    note: '-e in the five shaded nominative/accusative spots, -en everywhere else.',
    head: ['', 'masculine', 'feminine', 'neuter', 'plural'],
    rows: [
      ['Nominative', 'der neue', 'die neue', 'das neue', 'die neuen'],
      ['Accusative', 'den neuen', 'die neue', 'das neue', 'die neuen'],
      ['Dative', 'dem neuen', 'der neuen', 'dem neuen', 'den neuen'],
    ],
  },
  {
    id: 'adj-indef-ref',
    title: 'Adjective endings after ein/kein/mein',
    head: ['', 'masculine', 'feminine', 'neuter', 'plural (mein)'],
    rows: [
      ['Nominative', 'ein neuer', 'eine neue', 'ein neues', 'meine neuen'],
      ['Accusative', 'einen neuen', 'eine neue', 'ein neues', 'meine neuen'],
      ['Dative', 'einem neuen', 'einer neuen', 'einem neuen', 'meinen neuen'],
    ],
  },
  {
    id: 'time-prep-ref',
    title: 'Time prepositions',
    head: ['Preposition', 'Use', 'Example'],
    rows: [
      ['um', 'clock time', 'um 8 Uhr'],
      ['am', 'day, date, part of day', 'am Montag, am 3. Mai, am Abend'],
      ['im', 'month, season', 'im Juli, im Winter'],
      ['seit', 'since / for (+ present)', 'seit zwei Jahren'],
      ['vor', 'ago', 'vor einer Woche'],
      ['in', 'in (future)', 'in zwei Tagen'],
      ['von … bis', 'from … to', 'von 9 bis 17 Uhr'],
    ],
  },
  {
    id: 'ordinals-ref',
    title: 'Ordinal numbers',
    note: 'Up to 19: + te. From 20: + ste. After am: -en (am dritten Mai).',
    head: ['#', 'German', '#', 'German'],
    rows: [
      ['1.', 'erste', '7.', 'siebte'], ['2.', 'zweite', '8.', 'achte'], ['3.', 'dritte', '19.', 'neunzehnte'],
      ['4.', 'vierte', '20.', 'zwanzigste'], ['5.', 'fünfte', '31.', 'einunddreißigste'],
    ],
  },
  {
    id: 'konj-ref',
    title: 'Polite forms (Konjunktiv II)',
    head: ['', 'hätte', 'wäre', 'könnte', 'würde'],
    rows: [
      ['ich', 'hätte', 'wäre', 'könnte', 'würde'],
      ['du', 'hättest', 'wärst', 'könntest', 'würdest'],
      ['er/sie/es', 'hätte', 'wäre', 'könnte', 'würde'],
      ['wir', 'hätten', 'wären', 'könnten', 'würden'],
      ['ihr', 'hättet', 'wärt', 'könntet', 'würdet'],
      ['sie/Sie', 'hätten', 'wären', 'könnten', 'würden'],
    ],
  },
  {
    id: 'participles-ref',
    title: 'Common past participles (Perfekt)',
    note: 'sein-verbs: movement from A to B or change of state.',
    head: ['Infinitive', 'Perfekt'],
    rows: [
      ['machen', 'hat gemacht'], ['essen', 'hat gegessen'], ['trinken', 'hat getrunken'], ['sehen', 'hat gesehen'],
      ['schreiben', 'hat geschrieben'], ['einkaufen', 'hat eingekauft'], ['studieren', 'hat studiert'],
      ['gehen', 'ist gegangen'], ['fahren', 'ist gefahren'], ['kommen', 'ist gekommen'], ['bleiben', 'ist geblieben'],
      ['aufstehen', 'ist aufgestanden'], ['sein', 'ist gewesen'],
    ],
  },
];

const TABLES = [TABLES_BASE.find((t) => t.id === 'alphabet-ref'), ...TABLES_BASE.filter((t) => t.id !== 'alphabet-ref')];

const PHRASES = [
  ['Können Sie das bitte wiederholen?', 'Could you repeat that, please?'],
  ['Können Sie bitte langsamer sprechen?', 'Could you speak more slowly, please?'],
  ['Was bedeutet …?', 'What does … mean?'],
  ['Wie sagt man … auf Deutsch?', 'How do you say … in German?'],
  ['Wie schreibt man das?', 'How do you spell that?'],
  ['Ich habe eine Frage.', 'I have a question.'],
  ['Ich weiß es nicht.', 'I don’t know.'],
  ['Wie bitte?', 'Pardon? / Sorry?'],
  ['Ist das richtig?', 'Is that correct?'],
  ['Auf welcher Seite?', 'On which page?'],
];

export default function Reference() {
  return (
    <>
      <PageHeader
        eyebrow="Grammatik"
        title="Grammar tables"
        lead="The key tables from A0 to A2 on one page. Bookmark it and look things up while you practise."
      />
      <nav aria-label="On this page" className="toc card">
        <h2 className="eyebrow">On this page</h2>
        <ul>
          {TABLES.map((t) => <li key={t.id}><a href={`#/reference`} onClick={(e) => { e.preventDefault(); document.getElementById(t.id)?.scrollIntoView(); document.getElementById(t.id)?.focus(); }}>{t.title}</a></li>)}
          <li><a href="#/reference" onClick={(e) => { e.preventDefault(); document.getElementById('phrases')?.scrollIntoView(); document.getElementById('phrases')?.focus(); }}>Classroom phrases</a></li>
        </ul>
      </nav>
      <div className="ref-grid">
        {TABLES.map((t) => (
          <section key={t.id} className="card ref-card" aria-labelledby={t.id}>
            <h2 id={t.id} tabIndex={-1}>{t.title}</h2>
            <div className="table-wrap" tabIndex={0} role="region" aria-label={t.title}>
              <table>
                <thead><tr>{t.head.map((h, i) => <th key={i} scope="col">{h}</th>)}</tr></thead>
                <tbody>
                  {t.rows.map((row, r) => (
                    <tr key={r}>
                      {row.map((cell, c) => (c === 0 ? <th key={c} scope="row">{cell}</th> : <td key={c} lang="de">{cell}</td>))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {t.note && <p className="small muted">{t.note}</p>}
          </section>
        ))}
        <section className="card ref-card" aria-labelledby="phrases">
          <h2 id="phrases" tabIndex={-1}>Classroom phrases</h2>
          <ul className="examples">
            {PHRASES.map(([de, en]) => (
              <li key={de}>
                <span className="ex-text"><span lang="de" className="ex-de">{de}</span><span className="ex-en">{en}</span></span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
