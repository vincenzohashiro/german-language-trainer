import { moreLessons } from './lessonsMore.js';
import { lessonExtras } from './lessonExtras.js';

// Lesson content. Each lesson: explanation sections + a short quiz.
// Section: { heading, body?, table?: { head, rows }, examples?: [[de, en]], tip? }
// Quiz item: multiple choice { q, choices, answer, explain } or typed { type: 'type', q, answers, explain }

export const LEVELS = [
  { id: 'A0', name: 'A0 · First steps', desc: 'Sounds, greetings, numbers and introducing yourself.' },
  { id: 'A1', name: 'A1 · Beginner', desc: 'Articles, verbs, word order, cases, negation and telling the time.' },
  { id: 'A2', name: 'A2 · Elementary', desc: 'Past tenses, the dative, prepositions and longer sentences.' },
];

const baseLessons = [
  // ───────────────────────────── A0 ─────────────────────────────
  {
    id: 'alphabet',
    level: 'A0',
    title: 'Das Alphabet',
    subtitle: 'Alphabet & pronunciation',
    minutes: 10,
    intro:
      'German is spelled almost exactly how it sounds. Learn a handful of special letters and letter combinations and you can read nearly any word aloud — even ones you don’t know yet.',
    sections: [
      {
        heading: 'The complete alphabet (A–Z + Ä Ö Ü ß)',
        body: 'German has 30 letters: the 26 you know, plus **ä, ö, ü** and **ß**. Tap any letter to hear its name and an example word. You need the letter names to spell your name on the phone or at an office.',
        alphabet: true,
        tip: 'The most confusing pairs for English speakers: E (eh) vs. I (ih), and J (jott) vs. G (geh). V is “fau” and W is “weh”.',
      },
      {
        heading: 'The four special letters',
        body: 'German uses the same 26 letters as English, plus three **umlauts** (ä, ö, ü) and the **Eszett** (ß).',
        table: {
          head: ['Letter', 'Sounds like…', 'Example'],
          rows: [
            ['ä', 'the “e” in “bed”', 'Käse — cheese'],
            ['ö', 'say “e”, but round your lips', 'schön — beautiful'],
            ['ü', 'say “ee”, but round your lips', 'Tür — door'],
            ['ß', 'a sharp “ss”', 'Straße — street'],
          ],
        },
        tip: 'No umlaut key? You may write ae, oe, ue and ss instead (Kaese, schoen). This trainer accepts both.',
      },
      {
        heading: 'Letter combinations',
        table: {
          head: ['Spelling', 'Sound', 'Example'],
          rows: [
            ['ei', '“eye”', 'drei — three'],
            ['ie', '“ee”', 'vier — four'],
            ['eu / äu', '“oy”', 'neun — nine, Häuser — houses'],
            ['sch', '“sh”', 'Schule — school'],
            ['ch (after a, o, u)', 'throaty, like Scottish “loch”', 'Buch — book'],
            ['ch (after e, i, ä, ö, ü)', 'soft hiss, like “h” in “huge”', 'ich — I'],
            ['sp / st (start of word)', '“shp” / “sht”', 'sprechen, Stadt'],
          ],
        },
        tip: 'Trick for ei vs. ie: say the SECOND letter. “ei” → i (eye), “ie” → e (ee).',
      },
      {
        heading: 'Consonants that surprise English speakers',
        examples: [
          ['Wasser', 'water — w sounds like English “v”'],
          ['Vater', 'father — v usually sounds like “f”'],
          ['Zeit', 'time — z sounds like “ts”'],
          ['ja', 'yes — j sounds like “y”'],
          ['Sonne', 'sun — s before a vowel sounds like “z”'],
        ],
      },
      {
        heading: 'Every noun has a capital letter',
        body: 'In German, **all nouns are capitalized**, not just names. This helps you spot nouns instantly when reading.',
        examples: [
          ['der Hund und die Katze', 'the dog and the cat'],
          ['Ich trinke Wasser.', 'I drink water.'],
        ],
      },
    ],
    quiz: [
      { q: 'How is the “W” in “Wasser” pronounced?', choices: ['Like English “w”', 'Like English “v”', 'Like English “f”'], answer: 1, explain: 'German w = English v. “Wasser” sounds like “vasser”.' },
      { q: 'Which word contains the “ee” sound?', choices: ['mein', 'vier', 'neun'], answer: 1, explain: '“ie” sounds like “ee”: vier = “feer”.' },
      { q: '“ei” in “drei” sounds like…', choices: ['ee', 'eye', 'ay'], answer: 1, explain: '“ei” always sounds like “eye”: drei = “dry”.' },
      { q: 'The letter ß is pronounced like…', choices: ['b', 'ss', 'z'], answer: 1, explain: 'ß is a sharp “ss” sound: Straße.' },
      { q: 'Which is written correctly?', choices: ['das haus', 'das Haus', 'Das haus'], answer: 1, explain: 'Nouns are always capitalized: das Haus.' },
      { q: 'What is the German name of the letter J?', choices: ['jay', 'jott', 'geh'], answer: 1, explain: 'J = jott. (G = geh.)' },
      { q: 'The letter V is called…', choices: ['fau', 'weh', 'veh'], answer: 0, explain: 'V = fau, W = weh.' },
    ],
  },
  {
    id: 'greetings',
    level: 'A0',
    title: 'Begrüßungen',
    subtitle: 'Greetings & polite words',
    minutes: 8,
    intro: 'Your first German conversation starts here: saying hello, goodbye, asking how someone is, and knowing when to be formal.',
    sections: [
      {
        heading: 'Hello & goodbye',
        examples: [
          ['Hallo!', 'Hello! (informal, any time)'],
          ['Guten Morgen!', 'Good morning! (until about 11 a.m.)'],
          ['Guten Tag!', 'Good day! (neutral, daytime)'],
          ['Guten Abend!', 'Good evening!'],
          ['Gute Nacht!', 'Good night! (when going to bed)'],
          ['Tschüss!', 'Bye! (informal)'],
          ['Auf Wiedersehen!', 'Goodbye! (formal)'],
          ['Bis später!', 'See you later!'],
        ],
      },
      {
        heading: 'How are you?',
        examples: [
          ['Wie geht’s?', 'How’s it going? (informal)'],
          ['Wie geht es Ihnen?', 'How are you? (formal)'],
          ['Gut, danke! Und dir?', 'Good, thanks! And you? (informal)'],
          ['Sehr gut, danke. Und Ihnen?', 'Very good, thanks. And you? (formal)'],
          ['Es geht.', 'So-so.'],
          ['Nicht so gut.', 'Not so good.'],
        ],
      },
      {
        heading: 'du or Sie?',
        body: 'German has two words for “you”. Choosing the right one matters.',
        table: {
          head: ['', 'du (informal)', 'Sie (formal)'],
          rows: [
            ['Use with', 'friends, family, children, students', 'strangers, officials, colleagues, older people'],
            ['Example', 'Wie heißt du?', 'Wie heißen Sie?'],
          ],
        },
        tip: 'When in doubt, use Sie. Germans will tell you if you can switch to du (“Wir können uns duzen”).',
      },
      {
        heading: 'Polite essentials',
        examples: [
          ['Bitte.', 'Please. / You’re welcome.'],
          ['Danke! / Danke schön!', 'Thanks! / Thank you very much!'],
          ['Entschuldigung!', 'Excuse me! / Sorry!'],
          ['Ja. / Nein.', 'Yes. / No.'],
        ],
      },
    ],
    quiz: [
      { q: 'It’s 8 a.m. Which greeting fits best?', choices: ['Guten Abend!', 'Guten Morgen!', 'Gute Nacht!'], answer: 1, explain: '“Guten Morgen” is used in the morning.' },
      { q: 'Which is the formal “How are you?”', choices: ['Wie geht’s?', 'Wie geht es dir?', 'Wie geht es Ihnen?'], answer: 2, explain: '“Ihnen” is the formal form that goes with Sie.' },
      { q: 'You would normally say “du” to…', choices: ['a good friend', 'a bank clerk', 'a police officer'], answer: 0, explain: 'du is for friends, family and children.' },
      { type: 'type', q: 'Type “Thank you” in German.', answers: ['Danke', 'Danke schön', 'Danke sehr', 'Vielen Dank'], explain: '“Danke” — or more polite: “Danke schön”.' },
      { q: '“Tschüss!” means…', choices: ['Hello!', 'Bye!', 'Please!'], answer: 1, explain: 'Tschüss is an informal goodbye.' },
    ],
  },
  {
    id: 'numbers',
    level: 'A0',
    title: 'Zahlen',
    subtitle: 'Numbers 0–100',
    minutes: 10,
    intro: 'Numbers are everywhere: prices, phone numbers, times, ages. German builds numbers above 20 “backwards” — once you know the trick, it’s easy.',
    sections: [
      {
        heading: '0–12: learn these by heart',
        table: {
          head: ['#', 'German', '#', 'German'],
          rows: [
            ['0', 'null', '7', 'sieben'],
            ['1', 'eins', '8', 'acht'],
            ['2', 'zwei', '9', 'neun'],
            ['3', 'drei', '10', 'zehn'],
            ['4', 'vier', '11', 'elf'],
            ['5', 'fünf', '12', 'zwölf'],
            ['6', 'sechs', '', ''],
          ],
        },
      },
      {
        heading: '13–19: number + zehn',
        examples: [
          ['dreizehn', '13'],
          ['vierzehn', '14'],
          ['sechzehn', '16 — note: sechs loses its “s”'],
          ['siebzehn', '17 — note: sieben loses “en”'],
          ['neunzehn', '19'],
        ],
      },
      {
        heading: 'Tens',
        table: {
          head: ['#', 'German', '#', 'German'],
          rows: [
            ['20', 'zwanzig', '60', 'sechzig'],
            ['30', 'dreißig (with ß!)', '70', 'siebzig'],
            ['40', 'vierzig', '80', 'achtzig'],
            ['50', 'fünfzig', '90', 'neunzig'],
            ['', '', '100', 'hundert'],
          ],
        },
      },
      {
        heading: '21–99: “one-and-twenty”',
        body: 'Say the **ones first**, then **und**, then the tens — all in one word. Like the old English nursery rhyme “four-and-twenty blackbirds”.',
        examples: [
          ['einundzwanzig', '21 (one-and-twenty)'],
          ['zweiunddreißig', '32'],
          ['fünfundvierzig', '45'],
          ['achtundneunzig', '98'],
        ],
        tip: 'When reading a phone number aloud, Germans often say “zwo” instead of “zwei” so it isn’t confused with “drei”.',
      },
    ],
    quiz: [
      { q: 'What is 7 in German?', choices: ['sieben', 'sechs', 'siebzig'], answer: 0, explain: '7 = sieben, 70 = siebzig.' },
      { q: 'What is 21?', choices: ['zwanzigeins', 'einundzwanzig', 'zweiundeins'], answer: 1, explain: 'Ones first, then und, then tens: einundzwanzig.' },
      { type: 'type', q: 'Type the number 12 in German.', answers: ['zwölf'], explain: '12 = zwölf.' },
      { q: '“fünfundvierzig” is…', choices: ['54', '45', '405'], answer: 1, explain: 'fünf (5) + und + vierzig (40) = 45.' },
      { q: 'What is 60?', choices: ['sechszig', 'sechzig', 'sechzehn'], answer: 1, explain: 'sechs drops its s: sechzig. (sechzehn = 16)' },
    ],
  },
  {
    id: 'introduce',
    level: 'A0',
    title: 'Sich vorstellen',
    subtitle: 'Introducing yourself',
    minutes: 10,
    intro: 'Name, origin, home, age, job and languages — six sentences that cover almost every first conversation.',
    sections: [
      {
        heading: 'Talking about yourself',
        examples: [
          ['Ich heiße Anna.', 'My name is Anna. (literally: I am called Anna)'],
          ['Mein Name ist Anna Schmidt.', 'My name is Anna Schmidt.'],
          ['Ich komme aus Spanien.', 'I come from Spain.'],
          ['Ich wohne in Berlin.', 'I live in Berlin.'],
          ['Ich bin 25 Jahre alt.', 'I am 25 years old.'],
          ['Ich bin Lehrerin von Beruf.', 'I am a teacher by profession.'],
          ['Ich spreche Englisch und ein bisschen Deutsch.', 'I speak English and a little German.'],
          ['Freut mich!', 'Nice to meet you!'],
        ],
      },
      {
        heading: 'Asking the questions',
        table: {
          head: ['Informal (du)', 'Formal (Sie)', 'Meaning'],
          rows: [
            ['Wie heißt du?', 'Wie heißen Sie?', 'What’s your name?'],
            ['Woher kommst du?', 'Woher kommen Sie?', 'Where are you from?'],
            ['Wo wohnst du?', 'Wo wohnen Sie?', 'Where do you live?'],
            ['Wie alt bist du?', 'Wie alt sind Sie?', 'How old are you?'],
            ['Was bist du von Beruf?', 'Was sind Sie von Beruf?', 'What’s your job?'],
          ],
        },
        tip: 'Wo = where (location). Woher = where from. Wohin = where to.',
      },
      {
        heading: 'Jobs have a male and a female form',
        body: 'Most jobs add **-in** for women: Lehrer → Lehrer**in**, Student → Student**in**, Arzt → Ärzt**in**. No article is needed: “Ich bin Student.” (not “ein Student”).',
      },
    ],
    quiz: [
      { q: '“Woher kommst du?” asks about…', choices: ['where you live', 'where you come from', 'where you are going'], answer: 1, explain: 'Woher = from where.' },
      { q: 'Complete: Ich ___ Tom.', choices: ['heiße', 'heißt', 'heißen'], answer: 0, explain: 'With ich the verb ends in -e: ich heiße.' },
      { type: 'type', q: 'Translate: “I live in Vienna.” (Vienna = Wien)', answers: ['Ich wohne in Wien'], explain: 'Ich wohne in Wien.' },
      { q: '“Freut mich!” means…', choices: ['Thank you!', 'Nice to meet you!', 'I’m happy!'], answer: 1, explain: 'Short for “Es freut mich, dich kennenzulernen.”' },
      { q: 'Which question asks about age?', choices: ['Wie heißt du?', 'Wie alt bist du?', 'Wo wohnst du?'], answer: 1, explain: 'alt = old. Wie alt bist du? = How old are you?' },
    ],
  },

  // ───────────────────────────── A1 ─────────────────────────────
  {
    id: 'articles',
    level: 'A1',
    title: 'Nomen & Artikel',
    subtitle: 'Nouns, gender & articles',
    minutes: 12,
    intro: 'Every German noun has a grammatical gender: masculine, feminine or neuter. The gender decides which word you use for “the” and “a”.',
    sections: [
      {
        heading: 'The article table',
        table: {
          head: ['', 'masculine', 'feminine', 'neuter', 'plural'],
          rows: [
            ['the', 'der', 'die', 'das', 'die'],
            ['a / an', 'ein', 'eine', 'ein', '—'],
            ['no / not a', 'kein', 'keine', 'kein', 'keine'],
            ['example', 'der Tisch', 'die Lampe', 'das Buch', 'die Bücher'],
          ],
        },
        tip: 'Learn every noun WITH its article: not “Tisch” but “der Tisch”. In this trainer der is blue, die is red and das is green.',
      },
      {
        heading: 'Patterns that predict gender',
        table: {
          head: ['Ending / group', 'Gender', 'Examples'],
          rows: [
            ['-ung, -heit, -keit, -schaft, -ion, -tät', 'die (always)', 'die Zeitung, die Freiheit, die Nation'],
            ['most nouns ending in -e', 'die (usually)', 'die Lampe, die Straße'],
            ['-chen, -lein (small things)', 'das (always)', 'das Mädchen, das Brötchen'],
            ['-um, -ment', 'das (usually)', 'das Zentrum, das Dokument'],
            ['days, months, seasons', 'der', 'der Montag, der Mai, der Winter'],
            ['male people, -er tools/agents', 'der (usually)', 'der Lehrer, der Computer'],
          ],
        },
      },
      {
        heading: 'Compound nouns',
        body: 'German loves gluing nouns together. The **last** word decides the gender.',
        examples: [
          ['das Haus + die Tür = die Haustür', 'house + door = front door'],
          ['die Hand + der Schuh = der Handschuh', 'hand + shoe = glove'],
        ],
      },
      {
        heading: 'Plurals',
        body: 'The plural article is always **die**, but plural endings vary — learn them with the word.',
        examples: [
          ['der Tisch → die Tische', 'table → tables (+e)'],
          ['die Lampe → die Lampen', 'lamp → lamps (+n)'],
          ['das Kind → die Kinder', 'child → children (+er)'],
          ['der Apfel → die Äpfel', 'apple → apples (umlaut)'],
          ['das Auto → die Autos', 'car → cars (+s, mostly foreign words)'],
        ],
      },
    ],
    quiz: [
      { q: '___ Zeitung (newspaper)', choices: ['der', 'die', 'das'], answer: 1, explain: 'Nouns ending in -ung are always feminine: die Zeitung.' },
      { q: '___ Mädchen (girl)', choices: ['der', 'die', 'das'], answer: 2, explain: '-chen nouns are always neuter, even “girl”: das Mädchen.' },
      { q: '___ Montag', choices: ['der', 'die', 'das'], answer: 0, explain: 'Days of the week are masculine.' },
      { q: 'What is the article for ALL plural nouns?', choices: ['der', 'die', 'das'], answer: 1, explain: 'Plural is always die: die Tische, die Kinder.' },
      { q: 'Why is it “die Haustür”?', choices: ['Haus is feminine', 'The last word (Tür) is feminine', 'Compound nouns are always die'], answer: 1, explain: 'In compounds the last part decides: die Tür → die Haustür.' },
      { type: 'type', q: 'Type “a lamp” in German (Lampe is feminine).', answers: ['eine Lampe'], explain: 'Feminine → eine: eine Lampe.' },
    ],
  },
  {
    id: 'sein-haben',
    level: 'A1',
    title: 'sein & haben',
    subtitle: 'Pronouns, “to be” & “to have”',
    minutes: 10,
    intro: 'The two most important verbs in German are irregular. Learn them early — you will use them in almost every sentence, and later to form the past tense.',
    sections: [
      {
        heading: 'Personal pronouns + sein & haben',
        table: {
          head: ['Pronoun', 'English', 'sein (to be)', 'haben (to have)'],
          rows: [
            ['ich', 'I', 'bin', 'habe'],
            ['du', 'you (informal)', 'bist', 'hast'],
            ['er / sie / es', 'he / she / it', 'ist', 'hat'],
            ['wir', 'we', 'sind', 'haben'],
            ['ihr', 'you all (informal)', 'seid', 'habt'],
            ['sie / Sie', 'they / you (formal)', 'sind', 'haben'],
          ],
        },
      },
      {
        heading: 'In action',
        examples: [
          ['Ich bin müde.', 'I am tired.'],
          ['Du bist sehr nett.', 'You are very nice.'],
          ['Er hat einen Hund.', 'He has a dog.'],
          ['Wir haben heute Zeit.', 'We have time today.'],
          ['Seid ihr fertig?', 'Are you (all) done?'],
          ['Sind Sie Frau Müller?', 'Are you Ms Müller?'],
        ],
      },
      {
        heading: 'sie, sie or Sie?',
        body: 'The verb tells you which one is meant: **sie ist** = she is · **sie sind** = they are · **Sie sind** (capital S) = you are (formal).',
        tip: '“es” is used for neuter nouns, not just “it”: das Kind → es. And the weather: Es ist kalt.',
      },
    ],
    quiz: [
      { q: 'Wir ___ müde.', choices: ['seid', 'sind', 'ist'], answer: 1, explain: 'wir sind = we are.' },
      { q: 'Du ___ einen Bruder.', choices: ['hast', 'hat', 'habt'], answer: 0, explain: 'du hast = you have.' },
      { type: 'type', q: 'Er ___ Lehrer. (sein)', answers: ['ist'], explain: 'er ist = he is.' },
      { q: '“sie sind” means…', choices: ['she is', 'they are', 'you are (formal)'], answer: 1, explain: 'Lowercase sie + sind = they are.' },
      { q: 'Ihr ___ Zeit. (haben)', choices: ['habt', 'haben', 'hat'], answer: 0, explain: 'ihr habt = you (all) have.' },
    ],
  },
  {
    id: 'present',
    level: 'A1',
    title: 'Das Präsens',
    subtitle: 'Regular verbs in the present tense',
    minutes: 12,
    intro: 'German present tense covers both “I learn” and “I am learning”. Take the stem of the verb and add an ending that matches the person.',
    sections: [
      {
        heading: 'Stem + ending',
        body: 'Remove **-en** from the infinitive to get the stem: lern**en** → **lern-**. Then add the endings:',
        table: {
          head: ['Person', 'Ending', 'lernen', 'wohnen'],
          rows: [
            ['ich', '-e', 'lerne', 'wohne'],
            ['du', '-st', 'lernst', 'wohnst'],
            ['er / sie / es', '-t', 'lernt', 'wohnt'],
            ['wir', '-en', 'lernen', 'wohnen'],
            ['ihr', '-t', 'lernt', 'wohnt'],
            ['sie / Sie', '-en', 'lernen', 'wohnen'],
          ],
        },
        tip: 'wir, sie and Sie always look like the infinitive. Easy!',
      },
      {
        heading: 'Stems ending in -t or -d add an extra e',
        body: 'Otherwise you couldn’t pronounce it: arbeit**e**st, arbeit**e**t, find**e**t.',
        examples: [
          ['Du arbeitest viel.', 'You work a lot.'],
          ['Er findet das gut.', 'He thinks that’s good.'],
        ],
      },
      {
        heading: 'Stem-changing verbs (only du and er/sie/es!)',
        table: {
          head: ['Change', 'Infinitive', 'du', 'er / sie / es'],
          rows: [
            ['e → i', 'sprechen', 'sprichst', 'spricht'],
            ['e → i', 'essen', 'isst', 'isst'],
            ['e → i', 'nehmen', 'nimmst', 'nimmt'],
            ['e → ie', 'lesen', 'liest', 'liest'],
            ['e → ie', 'sehen', 'siehst', 'sieht'],
            ['a → ä', 'fahren', 'fährst', 'fährt'],
            ['a → ä', 'schlafen', 'schläfst', 'schläft'],
          ],
        },
        tip: 'Practice all of these in the Verb Drill game.',
      },
    ],
    quiz: [
      { q: 'ich ___ (wohnen)', choices: ['wohne', 'wohnst', 'wohnt'], answer: 0, explain: 'ich → -e: ich wohne.' },
      { type: 'type', q: 'du ___ (spielen)', answers: ['spielst'], explain: 'du → -st: du spielst.' },
      { q: 'er ___ (arbeiten)', choices: ['arbeitt', 'arbeitet', 'arbeitest'], answer: 1, explain: 'Stem ends in -t, so add -et: er arbeitet.' },
      { q: 'sie (she) ___ Deutsch. (sprechen)', choices: ['sprecht', 'sprechet', 'spricht'], answer: 2, explain: 'e → i for er/sie/es: sie spricht.' },
      { type: 'type', q: 'er ___ nach Berlin. (fahren)', answers: ['fährt'], explain: 'a → ä for er/sie/es: er fährt.' },
    ],
  },
  {
    id: 'word-order',
    level: 'A1',
    title: 'Satzbau & Fragen',
    subtitle: 'Word order & questions',
    minutes: 12,
    intro: 'The golden rule of German sentences: the conjugated verb is always the SECOND element in a statement. Everything else can move around it.',
    sections: [
      {
        heading: 'The verb is in position 2',
        body: 'Position 1 can be the subject, a time, a place — anything. If something else comes first, the **subject jumps behind the verb**.',
        table: {
          head: ['Position 1', 'Position 2 (verb)', 'Rest'],
          rows: [
            ['Ich', 'lerne', 'heute Deutsch.'],
            ['Heute', 'lerne', 'ich Deutsch.'],
            ['Deutsch', 'lerne', 'ich heute.'],
          ],
        },
      },
      {
        heading: 'W-questions: W-word + verb + subject',
        examples: [
          ['Was machst du?', 'What are you doing?'],
          ['Wo wohnst du?', 'Where do you live?'],
          ['Wann beginnt der Kurs?', 'When does the course start?'],
          ['Wer ist das?', 'Who is that?'],
          ['Wie heißt du?', 'What’s your name? (How are you called?)'],
          ['Warum lernst du Deutsch?', 'Why are you learning German?'],
          ['Wie viel kostet das?', 'How much does that cost?'],
        ],
      },
      {
        heading: 'Yes/no questions: verb first',
        examples: [
          ['Kommst du morgen?', 'Are you coming tomorrow?'],
          ['Hast du Zeit?', 'Do you have time?'],
          ['Sprechen Sie Englisch?', 'Do you speak English?'],
        ],
        tip: 'German has no “do” for questions. Just flip the verb to the front: Du trinkst Kaffee. → Trinkst du Kaffee?',
      },
    ],
    quiz: [
      { q: 'Which sentence is correct?', choices: ['Heute ich gehe ins Kino.', 'Heute gehe ich ins Kino.', 'Heute gehe ins Kino ich.'], answer: 1, explain: 'Verb in position 2, subject right after it.' },
      { q: 'Which is a yes/no question?', choices: ['Du trinkst Kaffee.', 'Trinkst du Kaffee?', 'Was trinkst du?'], answer: 1, explain: 'Yes/no questions start with the verb.' },
      { q: '___ wohnst du? — In Hamburg.', choices: ['Wann', 'Wo', 'Wer'], answer: 1, explain: 'Wo = where.' },
      { q: '___ kommst du? — Um 8 Uhr.', choices: ['Wann', 'Was', 'Woher'], answer: 0, explain: 'Wann = when.' },
      { type: 'type', q: 'Translate: “Who is that?”', answers: ['Wer ist das'], explain: 'Wer ist das?' },
    ],
  },
  {
    id: 'accusative',
    level: 'A1',
    title: 'Der Akkusativ',
    subtitle: 'The accusative case (direct objects)',
    minutes: 12,
    intro: 'The thing you have, see, buy or want is the direct object — and it goes into the accusative case. Good news: only the masculine changes!',
    sections: [
      {
        heading: 'Only masculine changes',
        table: {
          head: ['', 'masculine', 'feminine', 'neuter', 'plural'],
          rows: [
            ['Nominative (subject)', 'der / ein / kein', 'die / eine', 'das / ein', 'die / keine'],
            ['Accusative (object)', 'den / einen / keinen', 'die / eine', 'das / ein', 'die / keine'],
          ],
        },
      },
      {
        heading: 'Examples',
        examples: [
          ['Ich habe einen Bruder.', 'I have a brother.'],
          ['Ich sehe den Mann.', 'I see the man.'],
          ['Sie kauft die Tasche.', 'She buys the bag.'],
          ['Wir brauchen ein Auto.', 'We need a car.'],
          ['Er trinkt keinen Kaffee.', 'He doesn’t drink coffee.'],
          ['Es gibt einen Park hier.', 'There is a park here.'],
        ],
        tip: 'Common accusative verbs: haben, brauchen, kaufen, sehen, essen, trinken, möchten, suchen, and “es gibt” (there is).',
      },
      {
        heading: 'Accusative pronouns',
        table: {
          head: ['Nominative', 'ich', 'du', 'er', 'sie', 'es', 'wir', 'ihr', 'sie/Sie'],
          rows: [['Accusative', 'mich', 'dich', 'ihn', 'sie', 'es', 'uns', 'euch', 'sie/Sie']],
        },
        examples: [
          ['Ich liebe dich.', 'I love you.'],
          ['Kennst du ihn?', 'Do you know him?'],
        ],
      },
    ],
    quiz: [
      { q: 'Ich kaufe ___ Tisch. (a)', choices: ['ein', 'einen', 'eine'], answer: 1, explain: 'Tisch is masculine → einen in the accusative.' },
      { q: 'Wir sehen ___ Frau.', choices: ['den', 'die', 'der'], answer: 1, explain: 'Feminine doesn’t change: die Frau.' },
      { q: 'Hast du ___ Hund? (a)', choices: ['einen', 'ein', 'einem'], answer: 0, explain: 'der Hund → einen Hund.' },
      { q: 'Ich liebe ___. (him)', choices: ['er', 'ihn', 'ihm'], answer: 1, explain: 'Accusative of er is ihn.' },
      { type: 'type', q: 'Er trinkt ___ Saft. (the — der Saft)', answers: ['den'], explain: 'der → den in the accusative.' },
    ],
  },
  {
    id: 'negation',
    level: 'A1',
    title: 'nicht & kein',
    subtitle: 'Saying no',
    minutes: 10,
    intro: 'German has two words for “not”. Which one you need depends on what you are negating.',
    sections: [
      {
        heading: 'kein = “no / not a” (for nouns)',
        body: 'Use **kein** for nouns that would have **ein** or **no article**. It takes the same endings as ein.',
        examples: [
          ['Ich habe ein Auto. → Ich habe kein Auto.', 'I have a car. → I have no car.'],
          ['Ich trinke Milch. → Ich trinke keine Milch.', 'I drink milk. → I don’t drink milk.'],
          ['Er hat keinen Hund.', 'He has no dog. (masculine accusative)'],
        ],
      },
      {
        heading: 'nicht = “not” (for everything else)',
        body: 'Use **nicht** with verbs, adjectives, adverbs, names and nouns with **der/die/das**.',
        examples: [
          ['Ich komme nicht.', 'I’m not coming.'],
          ['Das ist nicht teuer.', 'That isn’t expensive.'],
          ['Ich sehe den Film nicht.', 'I’m not watching the film.'],
          ['Ich wohne nicht in Berlin.', 'I don’t live in Berlin.'],
        ],
        tip: 'nicht usually goes at the end of a simple sentence — but before adjectives and places.',
      },
      {
        heading: 'doch — the “yes” to a negative question',
        examples: [
          ['Kommst du nicht? — Doch!', 'Aren’t you coming? — Yes, I am!'],
          ['Hast du keinen Hunger? — Doch, ich habe Hunger.', 'Aren’t you hungry? — Yes, I am hungry.'],
        ],
      },
    ],
    quiz: [
      { q: 'Ich habe ___ Zeit.', choices: ['nicht', 'keine', 'kein'], answer: 1, explain: 'Zeit is a feminine noun with no article → keine Zeit.' },
      { q: 'Das Essen ist ___ gut.', choices: ['kein', 'nicht', 'keine'], answer: 1, explain: 'gut is an adjective → nicht.' },
      { q: 'Ich habe ___ Bruder. (no brother)', choices: ['kein', 'keinen', 'nicht'], answer: 1, explain: 'der Bruder, accusative → keinen.' },
      { q: '“Hast du keinen Hunger?” — “___, ich habe Hunger!”', choices: ['Ja', 'Nein', 'Doch'], answer: 2, explain: 'Doch contradicts a negative question.' },
      { q: 'Er schläft ___.', choices: ['nicht', 'kein', 'keinen'], answer: 0, explain: 'Negating a verb → nicht.' },
    ],
  },
  {
    id: 'modals',
    level: 'A1',
    title: 'Modalverben',
    subtitle: 'can, must, want, may',
    minutes: 12,
    intro: 'Modal verbs express ability, obligation, wishes and permission. They create the famous German “sentence bracket”.',
    sections: [
      {
        heading: 'The six modal verbs',
        table: {
          head: ['', 'können (can)', 'müssen (must)', 'wollen (want)', 'dürfen (may)', 'möchten (would like)'],
          rows: [
            ['ich', 'kann', 'muss', 'will', 'darf', 'möchte'],
            ['du', 'kannst', 'musst', 'willst', 'darfst', 'möchtest'],
            ['er/sie/es', 'kann', 'muss', 'will', 'darf', 'möchte'],
            ['wir', 'können', 'müssen', 'wollen', 'dürfen', 'möchten'],
            ['ihr', 'könnt', 'müsst', 'wollt', 'dürft', 'möchtet'],
            ['sie/Sie', 'können', 'müssen', 'wollen', 'dürfen', 'möchten'],
          ],
        },
        tip: 'ich and er/sie/es have the SAME form, with no ending: ich kann, er kann. Also: sollen (should) → ich soll.',
      },
      {
        heading: 'The sentence bracket',
        body: 'The modal verb takes **position 2**; the main verb goes to the **very end** in the infinitive.',
        examples: [
          ['Ich kann gut schwimmen.', 'I can swim well.'],
          ['Wir müssen heute arbeiten.', 'We have to work today.'],
          ['Möchtest du einen Kaffee trinken?', 'Would you like to drink a coffee?'],
          ['Hier darf man nicht rauchen.', 'You may not smoke here.'],
        ],
      },
      {
        heading: 'False friend alert',
        body: '**Ich will** means “I want”, not “I will”! And **ich muss nicht** means “I don’t have to” — not “I must not” (that is **ich darf nicht**).',
      },
    ],
    quiz: [
      { q: 'Ich ___ Deutsch sprechen. (can)', choices: ['kann', 'kannst', 'können'], answer: 0, explain: 'ich kann — no ending.' },
      { q: 'With a modal verb, where does the second verb go?', choices: ['Position 1', 'Right after the modal', 'At the end of the sentence'], answer: 2, explain: 'Ich kann gut SCHWIMMEN.' },
      { q: 'Er ___ heute arbeiten. (must)', choices: ['müsst', 'muss', 'musst'], answer: 1, explain: 'er muss.' },
      { type: 'type', q: 'du ___ (wollen)', answers: ['willst'], explain: 'du willst.' },
      { q: 'Hier ___ man nicht rauchen. (may not)', choices: ['muss', 'darf', 'will'], answer: 1, explain: 'nicht dürfen = not allowed.' },
    ],
  },
  {
    id: 'time',
    level: 'A1',
    title: 'Uhrzeit & Tage',
    subtitle: 'Time, days & months',
    minutes: 12,
    intro: 'Making appointments, catching trains, opening hours: time expressions are essential. Watch out for “halb” — it’s the classic trap!',
    sections: [
      {
        heading: 'Days, months, seasons',
        body: 'All are **masculine**. Use **am** with days and **im** with months and seasons.',
        examples: [
          ['Montag, Dienstag, Mittwoch, Donnerstag, Freitag, Samstag, Sonntag', 'Monday … Sunday'],
          ['am Montag', 'on Monday'],
          ['am Wochenende', 'at the weekend'],
          ['im Januar', 'in January'],
          ['im Sommer', 'in summer'],
        ],
      },
      {
        heading: 'What time is it?',
        examples: [
          ['Wie spät ist es? / Wie viel Uhr ist es?', 'What time is it?'],
          ['Es ist drei Uhr.', 'It’s three o’clock.'],
          ['Es ist vierzehn Uhr dreißig.', 'It’s 14:30. (official, 24-hour)'],
          ['Um wie viel Uhr?', 'At what time?'],
          ['Um acht Uhr.', 'At eight o’clock.'],
        ],
      },
      {
        heading: 'Informal time',
        table: {
          head: ['Clock', 'German', 'Literally'],
          rows: [
            ['3:15', 'Viertel nach drei', 'quarter after three'],
            ['3:30', 'halb vier', '“half four” — half way TO four!'],
            ['3:45', 'Viertel vor vier', 'quarter to four'],
            ['3:10', 'zehn nach drei', 'ten after three'],
            ['3:50', 'zehn vor vier', 'ten to four'],
          ],
        },
        tip: '“halb vier” is 3:30, not 4:30! Germans count half-way to the NEXT hour.',
      },
      {
        heading: 'Times of day',
        examples: [
          ['morgens · mittags · nachmittags · abends · nachts', 'in the morning · at noon · in the afternoon · in the evening · at night'],
        ],
      },
    ],
    quiz: [
      { q: 'How do you say 3:30 informally?', choices: ['halb drei', 'halb vier', 'drei halb'], answer: 1, explain: 'halb vier = half way to four = 3:30.' },
      { q: '___ Montag habe ich Zeit.', choices: ['Im', 'Am', 'Um'], answer: 1, explain: 'am + day.' },
      { q: '___ Juli fahre ich nach Italien.', choices: ['Im', 'Am', 'Um'], answer: 0, explain: 'im + month.' },
      { q: '7:15 is…', choices: ['Viertel vor sieben', 'Viertel nach sieben', 'halb sieben'], answer: 1, explain: 'Viertel nach = quarter past.' },
      { q: 'Der Kurs beginnt ___ 9 Uhr.', choices: ['am', 'im', 'um'], answer: 2, explain: 'um + clock time.' },
    ],
  },

  // ───────────────────────────── A2 ─────────────────────────────
  {
    id: 'separable',
    level: 'A2',
    title: 'Trennbare Verben',
    subtitle: 'Separable verbs',
    minutes: 12,
    intro: 'Many German verbs have a prefix that breaks off and jumps to the end of the sentence. They are extremely common in daily routines.',
    sections: [
      {
        heading: 'The prefix goes to the end',
        examples: [
          ['aufstehen → Ich stehe um 7 Uhr auf.', 'to get up → I get up at 7.'],
          ['einkaufen → Wir kaufen heute ein.', 'to shop → We are shopping today.'],
          ['anrufen → Ich rufe dich morgen an.', 'to call → I’ll call you tomorrow.'],
          ['fernsehen → Er sieht abends fern.', 'to watch TV → He watches TV in the evening.'],
          ['mitkommen → Kommst du mit?', 'to come along → Are you coming along?'],
        ],
        tip: 'Common separable prefixes: ab, an, auf, aus, ein, mit, vor, zu, zurück, fern. The stress is on the prefix: AUFstehen.',
      },
      {
        heading: 'With a modal verb they stay together',
        body: 'When the verb is in the infinitive at the end, it’s one word again.',
        examples: [
          ['Ich muss früh aufstehen.', 'I have to get up early.'],
          ['Möchtest du mitkommen?', 'Would you like to come along?'],
        ],
      },
      {
        heading: 'Inseparable prefixes never split',
        body: 'Verbs with **be-, ver-, er-, ent-, emp-, ge-, zer-, miss-** stay together, and the stress is on the stem.',
        examples: [
          ['Ich verstehe das nicht.', 'I don’t understand that.'],
          ['Ich bekomme ein Geschenk.', 'I receive a present. (bekommen ≠ become!)'],
          ['Wir besuchen unsere Oma.', 'We visit our grandma.'],
        ],
      },
    ],
    quiz: [
      { q: 'Ich ___ um 6 Uhr ___. (aufstehen)', choices: ['aufstehe … —', 'stehe … auf', 'auf … stehe'], answer: 1, explain: 'Ich stehe um 6 Uhr auf.' },
      { q: 'Which sentence is correct?', choices: ['Er anruft seine Mutter.', 'Er ruft seine Mutter an.', 'Er ruft an seine Mutter.'], answer: 1, explain: 'The prefix goes to the very end.' },
      { q: 'Which verb is NOT separable?', choices: ['einkaufen', 'verstehen', 'mitkommen'], answer: 1, explain: 'ver- is an inseparable prefix.' },
      { q: 'Ich möchte heute ___.', choices: ['fernsehen', 'sehe fern', 'fern sehen'], answer: 0, explain: 'After a modal, the infinitive stays together: fernsehen.' },
      { type: 'type', q: 'Translate: “Are you coming along?” (du, mitkommen)', answers: ['Kommst du mit'], explain: 'Kommst du mit?' },
    ],
  },
  {
    id: 'perfekt',
    level: 'A2',
    title: 'Das Perfekt',
    subtitle: 'Talking about the past',
    minutes: 15,
    intro: 'In spoken German, the Perfekt is THE past tense. It works like English “I have done”, but Germans use it for everything that happened.',
    sections: [
      {
        heading: 'haben/sein + past participle',
        body: '**haben** or **sein** goes in position 2; the **past participle** (Partizip II) goes to the end.',
        examples: [
          ['Ich habe Pizza gegessen.', 'I ate pizza. / I have eaten pizza.'],
          ['Hast du den Film gesehen?', 'Did you see the film?'],
          ['Wir sind nach Italien gefahren.', 'We went (drove) to Italy.'],
          ['Sie ist um 7 Uhr aufgestanden.', 'She got up at 7.'],
        ],
      },
      {
        heading: 'Building the participle',
        table: {
          head: ['Verb type', 'Pattern', 'Examples'],
          rows: [
            ['regular', 'ge- + stem + -t', 'machen → gemacht, kaufen → gekauft, arbeiten → gearbeitet'],
            ['irregular', 'ge- + (changed) stem + -en', 'sehen → gesehen, trinken → getrunken, schreiben → geschrieben'],
            ['separable', 'prefix + ge + …', 'einkaufen → eingekauft, anrufen → angerufen'],
            ['-ieren & inseparable', 'no ge-', 'studieren → studiert, besuchen → besucht, verstehen → verstanden'],
          ],
        },
      },
      {
        heading: 'sein or haben?',
        body: 'Most verbs use **haben**. Use **sein** for verbs of **movement from A to B** or **change of state**, plus sein and bleiben themselves.',
        examples: [
          ['gehen → ich bin gegangen', 'go → I went'],
          ['fahren → ich bin gefahren', 'drive/travel → I travelled'],
          ['kommen → ich bin gekommen', 'come → I came'],
          ['aufstehen → ich bin aufgestanden', 'get up → I got up'],
          ['bleiben → ich bin geblieben', 'stay → I stayed'],
          ['sein → ich bin gewesen', 'be → I was / have been'],
        ],
      },
    ],
    quiz: [
      { q: 'Ich ___ gestern Fußball gespielt.', choices: ['bin', 'habe', 'hat'], answer: 1, explain: 'spielen is not movement → haben.' },
      { q: 'Wir ___ nach Berlin gefahren.', choices: ['haben', 'sind', 'seid'], answer: 1, explain: 'Movement from A to B → sein.' },
      { q: 'Past participle of “kaufen”?', choices: ['gekauft', 'gekaufen', 'kauft'], answer: 0, explain: 'Regular: ge- + kauf + -t.' },
      { q: 'Past participle of “einkaufen”?', choices: ['geeinkauft', 'eingekauft', 'einkauft'], answer: 1, explain: 'Separable: ge goes between prefix and stem.' },
      { type: 'type', q: 'Type the past participle of “trinken”.', answers: ['getrunken'], explain: 'Irregular: getrunken.' },
      { q: 'Past participle of “besuchen”?', choices: ['gebesucht', 'besucht', 'besuchen'], answer: 1, explain: 'Inseparable prefix be- → no ge-.' },
    ],
  },
  {
    id: 'praeteritum',
    level: 'A2',
    title: 'war & hatte',
    subtitle: 'Simple past of sein, haben & modals',
    minutes: 8,
    intro: 'Germans use the Perfekt for most verbs in speech — but for sein, haben and modal verbs they prefer the short simple past (Präteritum).',
    sections: [
      {
        heading: 'The forms',
        table: {
          head: ['', 'sein', 'haben', 'können', 'müssen'],
          rows: [
            ['ich', 'war', 'hatte', 'konnte', 'musste'],
            ['du', 'warst', 'hattest', 'konntest', 'musstest'],
            ['er/sie/es', 'war', 'hatte', 'konnte', 'musste'],
            ['wir', 'waren', 'hatten', 'konnten', 'mussten'],
            ['ihr', 'wart', 'hattet', 'konntet', 'musstet'],
            ['sie/Sie', 'waren', 'hatten', 'konnten', 'mussten'],
          ],
        },
        tip: 'Modals in the past lose their umlaut: können → konnte, müssen → musste, dürfen → durfte. wollen → wollte.',
      },
      {
        heading: 'Examples',
        examples: [
          ['Gestern war ich krank.', 'Yesterday I was sick.'],
          ['Wir hatten keine Zeit.', 'We had no time.'],
          ['Ich musste lange arbeiten.', 'I had to work late.'],
          ['Warst du schon in Wien?', 'Have you been to Vienna?'],
          ['Er konnte nicht kommen.', 'He couldn’t come.'],
        ],
      },
    ],
    quiz: [
      { q: 'Gestern ___ ich müde.', choices: ['bin', 'war', 'hatte'], answer: 1, explain: 'Past of ich bin → ich war.' },
      { q: 'Wir ___ viel Spaß.', choices: ['hatten', 'waren', 'hattet'], answer: 0, explain: 'wir hatten = we had.' },
      { q: 'Er ___ nicht kommen. (could not)', choices: ['kann', 'konnte', 'könnte'], answer: 1, explain: 'können → konnte (no umlaut in the past).' },
      { type: 'type', q: 'du ___ (sein, past)', answers: ['warst'], explain: 'du warst.' },
      { q: '“Ich musste arbeiten” means…', choices: ['I must work', 'I had to work', 'I want to work'], answer: 1, explain: 'musste = had to.' },
    ],
  },
  {
    id: 'dative',
    level: 'A2',
    title: 'Der Dativ',
    subtitle: 'The dative case',
    minutes: 15,
    intro: 'The dative marks the person receiving something (the indirect object), and it follows certain prepositions and verbs. It’s the case of “to/for whom”.',
    sections: [
      {
        heading: 'All three cases side by side',
        table: {
          head: ['', 'masculine', 'feminine', 'neuter', 'plural'],
          rows: [
            ['Nominative', 'der / ein', 'die / eine', 'das / ein', 'die / —'],
            ['Accusative', 'den / einen', 'die / eine', 'das / ein', 'die / —'],
            ['Dative', 'dem / einem', 'der / einer', 'dem / einem', 'den (+n) / —'],
          ],
        },
        tip: 'Dative plural adds -n to the noun if possible: die Kinder → mit den Kindern.',
      },
      {
        heading: 'Dative pronouns',
        table: {
          head: ['Nominative', 'ich', 'du', 'er', 'sie', 'es', 'wir', 'ihr', 'sie/Sie'],
          rows: [['Dative', 'mir', 'dir', 'ihm', 'ihr', 'ihm', 'uns', 'euch', 'ihnen/Ihnen']],
        },
      },
      {
        heading: 'Always-dative prepositions',
        body: '**aus, bei, mit, nach, seit, von, zu** (+ gegenüber). Contractions: zu dem → **zum**, zu der → **zur**, bei dem → **beim**, von dem → **vom**.',
        examples: [
          ['Ich fahre mit dem Bus.', 'I go by bus.'],
          ['Sie wohnt bei ihrer Mutter.', 'She lives at her mother’s.'],
          ['Ich gehe zum Arzt.', 'I’m going to the doctor.'],
          ['Wir kommen aus der Schweiz.', 'We come from Switzerland.'],
          ['Ich gebe dem Kind einen Apfel.', 'I give the child an apple. (Kind = dative, Apfel = accusative)'],
        ],
      },
      {
        heading: 'Dative verbs',
        body: 'Some verbs always take a dative object: **helfen, danken, gefallen, gehören, schmecken, passen**.',
        examples: [
          ['Kann ich dir helfen?', 'Can I help you?'],
          ['Das gefällt mir.', 'I like that. (literally: That pleases me.)'],
          ['Das Buch gehört meinem Bruder.', 'The book belongs to my brother.'],
          ['Wie geht es dir?', 'How are you?'],
        ],
      },
    ],
    quiz: [
      { q: 'Ich fahre mit ___ Zug. (der Zug)', choices: ['den', 'dem', 'der'], answer: 1, explain: 'mit + dative; masculine → dem.' },
      { q: 'Ich helfe ___. (you, du)', choices: ['dich', 'dir', 'du'], answer: 1, explain: 'helfen takes the dative → dir.' },
      { q: 'Wir gehen ___ Bäckerei. (zu + die Bäckerei)', choices: ['zum', 'zur', 'zu die'], answer: 1, explain: 'Feminine dative der → zu der → zur.' },
      { q: 'Das Fahrrad gehört ___ Frau.', choices: ['die', 'der', 'den'], answer: 1, explain: 'gehören + dative; feminine → der.' },
      { type: 'type', q: 'Es gefällt ___. (me)', answers: ['mir'], explain: 'gefallen + dative: Es gefällt mir.' },
    ],
  },
  {
    id: 'two-way',
    level: 'A2',
    title: 'Wechselpräpositionen',
    subtitle: 'Two-way prepositions: wo? or wohin?',
    minutes: 12,
    intro: 'Nine prepositions can take either the accusative or the dative. The question to ask: is something MOVING to a place, or already THERE?',
    sections: [
      {
        heading: 'The nine prepositions',
        body: '**in, an, auf, über, unter, vor, hinter, neben, zwischen**',
        table: {
          head: ['Question', 'Meaning', 'Case', 'Example'],
          rows: [
            ['Wohin?', 'where to (movement)', 'Accusative', 'Ich gehe in den Park.'],
            ['Wo?', 'where (location)', 'Dative', 'Ich bin im Park.'],
          ],
        },
      },
      {
        heading: 'Pairs of verbs',
        examples: [
          ['Ich lege das Buch auf den Tisch.', 'I lay the book on the table. (wohin → acc.)'],
          ['Das Buch liegt auf dem Tisch.', 'The book is lying on the table. (wo → dat.)'],
          ['Ich stelle die Flasche in den Kühlschrank.', 'I put the bottle in the fridge.'],
          ['Die Flasche steht im Kühlschrank.', 'The bottle is in the fridge.'],
          ['Ich hänge das Bild an die Wand.', 'I hang the picture on the wall.'],
          ['Das Bild hängt an der Wand.', 'The picture hangs on the wall.'],
        ],
        tip: 'Action verbs (legen, stellen, setzen, hängen) → accusative. Position verbs (liegen, stehen, sitzen, hängen) → dative.',
      },
      {
        heading: 'Contractions',
        body: 'in dem → **im** · in das → **ins** · an dem → **am** · an das → **ans**',
      },
    ],
    quiz: [
      { q: 'Ich gehe ___ Kino. (movement, das Kino)', choices: ['im', 'ins', 'in dem'], answer: 1, explain: 'Wohin? → accusative: in das → ins.' },
      { q: 'Die Katze schläft ___ Sofa. (das Sofa)', choices: ['auf das', 'auf dem', 'auf den'], answer: 1, explain: 'Wo? → dative: auf dem Sofa.' },
      { q: '“Wo?” (location) uses which case?', choices: ['Accusative', 'Dative', 'Nominative'], answer: 1, explain: 'Wo → dative; Wohin → accusative.' },
      { q: 'Ich stelle die Flasche ___ Tisch. (der Tisch)', choices: ['auf den', 'auf dem', 'auf der'], answer: 0, explain: 'stellen = movement → accusative: auf den Tisch.' },
      { q: 'Wir sind ___ Supermarkt.', choices: ['in den', 'ins', 'im'], answer: 2, explain: 'Location → dative: in dem → im.' },
    ],
  },
  {
    id: 'subordinate',
    level: 'A2',
    title: 'weil, dass, wenn',
    subtitle: 'Subordinate clauses',
    minutes: 15,
    intro: 'Want to give reasons, opinions and conditions? Words like weil, dass and wenn start a subordinate clause — and send the verb all the way to the end.',
    sections: [
      {
        heading: 'Verb to the end',
        body: 'After **weil** (because), **dass** (that), **wenn** (if/when), **ob** (whether) and **als** (when, past), the conjugated verb goes to the **end** of the clause. Always use a comma.',
        examples: [
          ['Ich lerne Deutsch, weil ich in Berlin arbeite.', 'I’m learning German because I work in Berlin.'],
          ['Ich glaube, dass das Wetter morgen gut ist.', 'I think (that) the weather will be good tomorrow.'],
          ['Ich weiß nicht, ob er kommt.', 'I don’t know whether he’s coming.'],
        ],
      },
      {
        heading: 'With modals, separable verbs and Perfekt',
        body: 'The conjugated verb is always the very last word.',
        examples: [
          ['…, weil ich arbeiten muss.', '…because I have to work.'],
          ['…, weil ich früh aufstehe.', '…because I get up early. (separable verb joins back together)'],
          ['…, weil ich viel gelernt habe.', '…because I studied a lot.'],
        ],
      },
      {
        heading: 'Subordinate clause first: verb, verb',
        body: 'The whole subordinate clause counts as position 1, so the main-clause verb comes straight after the comma.',
        examples: [
          ['Wenn ich Zeit habe, gehe ich ins Kino.', 'When I have time, I go to the cinema.'],
          ['Weil es regnet, bleiben wir zu Hause.', 'Because it’s raining, we’re staying home.'],
        ],
      },
      {
        heading: 'denn — “because” with normal word order',
        body: '**denn**, **und**, **aber**, **oder** and **sondern** do NOT move the verb.',
        examples: [['Ich bleibe zu Hause, denn ich bin krank.', 'I’m staying home, because I am sick.']],
      },
    ],
    quiz: [
      { q: 'Ich bleibe zu Hause, ___', choices: ['weil ich bin krank.', 'weil ich krank bin.', 'weil bin ich krank.'], answer: 1, explain: 'After weil the verb goes to the end.' },
      { q: 'Wenn es regnet, ___', choices: ['ich nehme einen Schirm.', 'nehme ich einen Schirm.', 'einen Schirm ich nehme.'], answer: 1, explain: 'The wenn-clause is position 1, so the verb comes next.' },
      { q: 'Which word does NOT send the verb to the end?', choices: ['weil', 'dass', 'denn'], answer: 2, explain: 'denn keeps normal word order.' },
      { q: 'Ich hoffe, ___ du kommst.', choices: ['dass', 'ob', 'denn'], answer: 0, explain: 'hoffen, dass … = hope that …' },
      { q: '…, weil ich morgen früh ___', choices: ['aufstehen muss.', 'muss aufstehen.', 'stehe auf muss.'], answer: 0, explain: 'The conjugated modal (muss) comes last.' },
    ],
  },
  {
    id: 'comparison',
    level: 'A2',
    title: 'Komparativ & Superlativ',
    subtitle: 'Comparing things',
    minutes: 10,
    intro: 'Bigger, faster, the best: comparing in German is very close to English — add -er and -sten.',
    sections: [
      {
        heading: 'The pattern',
        table: {
          head: ['Base', 'Comparative (+er)', 'Superlative (am …sten)'],
          rows: [
            ['klein', 'kleiner', 'am kleinsten'],
            ['schnell', 'schneller', 'am schnellsten'],
            ['alt', 'älter', 'am ältesten'],
            ['groß', 'größer', 'am größten'],
            ['jung', 'jünger', 'am jüngsten'],
          ],
        },
        tip: 'Many short adjectives add an umlaut: alt → älter, jung → jünger, warm → wärmer.',
      },
      {
        heading: 'Irregular — learn these!',
        table: {
          head: ['Base', 'Comparative', 'Superlative'],
          rows: [
            ['gut (good)', 'besser', 'am besten'],
            ['viel (much)', 'mehr', 'am meisten'],
            ['gern (gladly)', 'lieber', 'am liebsten'],
            ['hoch (high)', 'höher', 'am höchsten'],
          ],
        },
      },
      {
        heading: 'als & so … wie',
        examples: [
          ['Berlin ist größer als München.', 'Berlin is bigger than Munich.'],
          ['Tim ist so groß wie Paul.', 'Tim is as tall as Paul.'],
          ['Ich trinke lieber Tee als Kaffee.', 'I prefer tea to coffee.'],
          ['Im Sommer ist es am schönsten.', 'It’s nicest in summer.'],
        ],
      },
    ],
    quiz: [
      { q: 'Comparative of “gut”?', choices: ['guter', 'besser', 'güter'], answer: 1, explain: 'gut → besser → am besten.' },
      { q: 'Mein Bruder ist älter ___ ich.', choices: ['wie', 'als', 'dann'], answer: 1, explain: 'Comparative + als.' },
      { q: 'Ich trinke ___ Tee als Kaffee. (gern)', choices: ['gerner', 'lieber', 'mehr'], answer: 1, explain: 'gern → lieber → am liebsten.' },
      { type: 'type', q: 'Superlative of “schnell” (with am).', answers: ['am schnellsten'], explain: 'am schnellsten.' },
      { q: 'Anna ist so alt ___ Lisa.', choices: ['als', 'wie', 'so'], answer: 1, explain: 'so … wie = as … as.' },
    ],
  },
];

// Merge base lessons, extra lessons and per-lesson extras (summary, dialogue, mistakes, culture, more sections).
const ORDER = [
  // A0
  'alphabet', 'greetings', 'numbers', 'introduce', 'countries', 'cafe',
  // A1
  'articles', 'sein-haben', 'present', 'word-order', 'possessive', 'accusative', 'negation', 'modals',
  'imperative', 'time', 'dates', 'prepositions-time',
  // A2
  'separable', 'perfekt', 'praeteritum', 'dative', 'two-way', 'reflexive', 'adjective-endings',
  'subordinate', 'comparison', 'polite', 'future',
];

const all = Object.fromEntries([...baseLessons, ...moreLessons].map((l) => [l.id, l]));

export const lessons = ORDER.map((id) => {
  const base = all[id];
  const extra = lessonExtras[id] || {};
  return { ...base, ...extra, sections: [...base.sections, ...(extra.moreSections || [])] };
});

export const lessonById = Object.fromEntries(lessons.map((l) => [l.id, l]));
