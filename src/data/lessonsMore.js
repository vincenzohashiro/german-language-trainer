// Additional lessons. Same format as lessons.js, plus optional:
// summary: string[], dialogue: { title, lines: [[speaker, de, en]] }, mistakes: [[wrong, right, why]], culture: string

export const moreLessons = [
  // ───────────────────────────── A0 ─────────────────────────────
  {
    id: 'countries',
    level: 'A0',
    title: 'Länder & Sprachen',
    subtitle: 'Countries, nationalities & languages',
    minutes: 10,
    intro: 'Where are you from, and which languages do you speak? These are among the very first questions you will be asked in German.',
    summary: [
      'Most countries have no article: Ich komme aus Spanien.',
      'A few use one: die Schweiz, die Türkei, die USA → aus der Schweiz, aus den USA.',
      'Languages are capitalised nouns without an article: Ich spreche Deutsch.',
      'Nationalities have a male and a female form: Spanier / Spanierin.',
    ],
    sections: [
      {
        heading: 'Countries, languages, people',
        table: {
          head: ['Country', 'Language', 'Person (m / f)'],
          rows: [
            ['Deutschland', 'Deutsch', 'Deutscher / Deutsche'],
            ['Österreich', 'Deutsch', 'Österreicher / Österreicherin'],
            ['die Schweiz', 'Deutsch, Französisch, Italienisch', 'Schweizer / Schweizerin'],
            ['England', 'Englisch', 'Engländer / Engländerin'],
            ['Spanien', 'Spanisch', 'Spanier / Spanierin'],
            ['Frankreich', 'Französisch', 'Franzose / Französin'],
            ['Italien', 'Italienisch', 'Italiener / Italienerin'],
            ['die Türkei', 'Türkisch', 'Türke / Türkin'],
            ['Polen', 'Polnisch', 'Pole / Polin'],
            ['China', 'Chinesisch', 'Chinese / Chinesin'],
          ],
        },
        tip: 'The most common pattern: country + -er (m) / -erin (f): Spanien → Spanier, Spanierin.',
      },
      {
        heading: 'Countries with an article',
        body: 'Most countries are neuter and used **without** an article. A few feminine or plural ones always keep it, and the article changes after **aus** (dative) and **in** (location):',
        examples: [
          ['Ich komme aus der Schweiz.', 'I come from Switzerland.'],
          ['Sie wohnt in der Türkei.', 'She lives in Turkey.'],
          ['Wir kommen aus den USA.', 'We come from the USA.'],
          ['Ich fahre in die Schweiz.', 'I’m going to Switzerland. (movement → accusative)'],
        ],
      },
      {
        heading: 'Talking about languages',
        examples: [
          ['Welche Sprachen sprichst du?', 'Which languages do you speak?'],
          ['Ich spreche Englisch und ein bisschen Deutsch.', 'I speak English and a little German.'],
          ['Meine Muttersprache ist Spanisch.', 'My native language is Spanish.'],
          ['Er spricht fließend Französisch.', 'He speaks French fluently.'],
          ['Wie sagt man „cat“ auf Deutsch?', 'How do you say “cat” in German?'],
        ],
        tip: '“auf Deutsch” = in German: Wie heißt das auf Deutsch?',
      },
    ],
    dialogue: {
      title: 'At an international party',
      lines: [
        ['Tom', 'Hallo! Woher kommst du?', 'Hi! Where are you from?'],
        ['Lucía', 'Ich komme aus Spanien, aus Madrid. Und du?', 'I’m from Spain, from Madrid. And you?'],
        ['Tom', 'Ich komme aus England. Sprichst du Englisch?', 'I’m from England. Do you speak English?'],
        ['Lucía', 'Ja, und ein bisschen Deutsch. Ich lerne es seit einem Jahr.', 'Yes, and a little German. I’ve been learning it for a year.'],
        ['Tom', 'Dein Deutsch ist sehr gut!', 'Your German is very good!'],
      ],
    },
    mistakes: [
      ['Ich komme aus Schweiz.', 'Ich komme aus der Schweiz.', 'die Schweiz keeps its article (dative after aus: der).'],
      ['Ich spreche deutsch.', 'Ich spreche Deutsch.', 'Language names are nouns, so they are capitalised.'],
      ['Ich bin ein Spanier.', 'Ich bin Spanier.', 'No article before nationality, just like jobs.'],
    ],
    culture:
      'German is an official language in Germany, Austria, Switzerland, Liechtenstein, Luxembourg and Belgium — around 100 million native speakers, the largest mother tongue in the EU.',
    quiz: [
      { q: 'Ich komme aus ___ Schweiz.', choices: ['—', 'die', 'der'], answer: 2, explain: 'die Schweiz → aus der Schweiz (dative).' },
      { q: 'What language do people speak in Spain?', choices: ['Spanier', 'Spanisch', 'Spanien'], answer: 1, explain: 'Spanien = country, Spanisch = language, Spanier = person.' },
      { q: 'A woman from Italy is an…', choices: ['Italiener', 'Italienisch', 'Italienerin'], answer: 2, explain: 'Female form: -in → Italienerin.' },
      { q: 'Wir kommen aus ___ USA.', choices: ['den', 'der', 'die'], answer: 0, explain: 'die USA is plural → aus den USA.' },
      { type: 'type', q: 'Translate: “I speak German.”', answers: ['Ich spreche Deutsch'], explain: 'Ich spreche Deutsch.' },
    ],
  },
  {
    id: 'cafe',
    level: 'A0',
    title: 'Im Café',
    subtitle: 'Ordering food & paying',
    minutes: 10,
    intro: 'Coffee and cake (Kaffee und Kuchen) is a German institution. Here you learn to order politely, ask for the price and pay.',
    summary: [
      'Order with: Ich hätte gern … / Ich nehme … / … , bitte.',
      'Pay with: Die Rechnung, bitte! or Zahlen, bitte!',
      'Prices use a comma: 3,50 € = drei Euro fünfzig.',
      'Tipping: round up about 5–10% and say the total when you pay.',
    ],
    sections: [
      {
        heading: 'What the waiter says',
        examples: [
          ['Was darf es sein?', 'What can I get you?'],
          ['Was möchten Sie trinken?', 'What would you like to drink?'],
          ['Sonst noch etwas?', 'Anything else?'],
          ['Zum Hier-Essen oder zum Mitnehmen?', 'For here or to take away?'],
          ['Zusammen oder getrennt?', 'Together or separately? (paying)'],
        ],
      },
      {
        heading: 'Ordering',
        examples: [
          ['Ich hätte gern einen Kaffee.', 'I would like a coffee. (very polite)'],
          ['Ich nehme ein Stück Apfelkuchen.', 'I’ll have a piece of apple cake.'],
          ['Einen Tee, bitte.', 'A tea, please.'],
          ['Für mich ein Wasser, bitte.', 'A water for me, please.'],
          ['Haben Sie auch Hafermilch?', 'Do you also have oat milk?'],
        ],
        tip: 'Masculine drinks become “einen” when you order: der Kaffee → einen Kaffee (accusative — see lesson “Der Akkusativ”).',
      },
      {
        heading: 'Prices & paying',
        examples: [
          ['Was kostet das?', 'How much is that?'],
          ['Das macht sieben Euro fünfzig.', 'That comes to €7.50.'],
          ['Die Rechnung, bitte!', 'The bill, please!'],
          ['Kann ich mit Karte zahlen?', 'Can I pay by card?'],
          ['Machen Sie acht Euro.', 'Make it eight euros. (includes the tip)'],
          ['Stimmt so.', 'Keep the change.'],
        ],
      },
    ],
    dialogue: {
      title: 'In a café',
      lines: [
        ['Kellnerin', 'Guten Tag! Was darf es sein?', 'Hello! What can I get you?'],
        ['Gast', 'Ich hätte gern einen Cappuccino und ein Stück Käsekuchen.', 'I’d like a cappuccino and a piece of cheesecake.'],
        ['Kellnerin', 'Gern. Sonst noch etwas?', 'Sure. Anything else?'],
        ['Gast', 'Nein, danke. Das ist alles.', 'No, thanks. That’s all.'],
        ['Gast', 'Die Rechnung, bitte!', 'The bill, please!'],
        ['Kellnerin', 'Das macht acht Euro zwanzig.', 'That’s €8.20.'],
        ['Gast', 'Neun Euro, bitte. Stimmt so.', 'Nine euros, please. Keep the change.'],
      ],
    },
    mistakes: [
      ['Ich will einen Kaffee.', 'Ich hätte gern / Ich möchte einen Kaffee.', '“Ich will” sounds demanding when ordering.'],
      ['Ein Kaffee, bitte.', 'Einen Kaffee, bitte.', 'What you order is the object → einen for masculine nouns.'],
      ['3.50 €', '3,50 €', 'German uses a comma for decimals and a point for thousands: 1.000,00 €.'],
    ],
    culture:
      'Tap water is not served automatically in restaurants — you order (and pay for) a bottle. Some smaller cafés and bakeries still take only cash (“Nur Barzahlung”), so it’s wise to carry some euros.',
    quiz: [
      { q: 'Which is the most polite way to order?', choices: ['Ich will einen Tee.', 'Ich hätte gern einen Tee.', 'Gib mir einen Tee.'], answer: 1, explain: '“Ich hätte gern …” is the polite standard.' },
      { q: '“Zusammen oder getrennt?” asks whether you…', choices: ['want to sit together', 'pay together or separately', 'want it to go'], answer: 1, explain: 'It’s about splitting the bill.' },
      { q: 'How do you say 4,20 €?', choices: ['vier Euro zwanzig', 'vierzig Euro zwei', 'vier Komma zwanzig Euro'], answer: 0, explain: 'Euros, then cents: vier Euro zwanzig.' },
      { q: '“Stimmt so.” means…', choices: ['That’s right.', 'Keep the change.', 'It’s correct, thanks.'], answer: 1, explain: 'You say it to leave the change as a tip.' },
      { type: 'type', q: 'Ask for the bill: “The bill, please.”', answers: ['Die Rechnung, bitte', 'Die Rechnung bitte', 'Zahlen, bitte', 'Zahlen bitte'], explain: 'Die Rechnung, bitte!' },
    ],
  },

  // ───────────────────────────── A1 ─────────────────────────────
  {
    id: 'possessive',
    level: 'A1',
    title: 'Possessivartikel',
    subtitle: 'my, your, his, her…',
    minutes: 12,
    intro: 'mein, dein, sein, ihr… Possessive articles show who something belongs to. They take exactly the same endings as ein / kein.',
    summary: [
      'mein, dein, sein, ihr, unser, euer, ihr, Ihr.',
      'Endings like ein: mein Vater, meine Mutter, mein Kind, meine Eltern.',
      'Accusative masculine: meinen Vater.',
      'ihr = her / their; Ihr (capital) = your (formal).',
    ],
    sections: [
      {
        heading: 'Who owns it?',
        table: {
          head: ['Pronoun', 'Possessive', 'English', 'Example'],
          rows: [
            ['ich', 'mein', 'my', 'mein Buch'],
            ['du', 'dein', 'your', 'dein Buch'],
            ['er / es', 'sein', 'his / its', 'sein Buch'],
            ['sie', 'ihr', 'her', 'ihr Buch'],
            ['wir', 'unser', 'our', 'unser Buch'],
            ['ihr', 'euer', 'your (all)', 'euer Buch'],
            ['sie', 'ihr', 'their', 'ihr Buch'],
            ['Sie', 'Ihr', 'your (formal)', 'Ihr Buch'],
          ],
        },
      },
      {
        heading: 'Endings: just like ein',
        table: {
          head: ['', 'masculine', 'feminine', 'neuter', 'plural'],
          rows: [
            ['Nominative', 'mein Vater', 'meine Mutter', 'mein Kind', 'meine Eltern'],
            ['Accusative', 'meinen Vater', 'meine Mutter', 'mein Kind', 'meine Eltern'],
            ['Dative', 'meinem Vater', 'meiner Mutter', 'meinem Kind', 'meinen Eltern'],
          ],
        },
        tip: 'euer loses its second e when it gets an ending: euer Hund, but eure Katze, euren Hund.',
      },
      {
        heading: 'In action',
        examples: [
          ['Das ist meine Schwester.', 'This is my sister.'],
          ['Wo ist dein Handy?', 'Where is your phone?'],
          ['Er besucht seinen Vater.', 'He visits his father.'],
          ['Sie liebt ihren Hund.', 'She loves her dog.'],
          ['Unser Haus ist klein.', 'Our house is small.'],
          ['Ist das Ihr Koffer?', 'Is this your suitcase? (formal)'],
        ],
      },
    ],
    dialogue: {
      title: 'Looking at photos',
      lines: [
        ['Anna', 'Wer ist das auf dem Foto?', 'Who is that in the photo?'],
        ['Ben', 'Das ist meine Familie. Das sind meine Eltern und mein Bruder.', 'That’s my family. Those are my parents and my brother.'],
        ['Anna', 'Und der Hund?', 'And the dog?'],
        ['Ben', 'Das ist unser Hund Bello. Und das ist das Auto von meinem Bruder — sein Auto ist ganz neu.', 'That’s our dog Bello. And that’s my brother’s car — his car is brand new.'],
      ],
    },
    mistakes: [
      ['Das ist mein Schwester.', 'Das ist meine Schwester.', 'Feminine nouns need -e: meine.'],
      ['Ich besuche mein Vater.', 'Ich besuche meinen Vater.', 'Masculine accusative → meinen.'],
      ['Anna und sein Bruder', 'Anna und ihr Bruder', 'The owner decides: Anna is female → ihr.'],
    ],
    quiz: [
      { q: 'Das ist ___ Schwester. (my)', choices: ['mein', 'meine', 'meinen'], answer: 1, explain: 'die Schwester → meine.' },
      { q: 'Wo ist ___ Auto? (your, du)', choices: ['dein', 'deine', 'deinen'], answer: 0, explain: 'das Auto → dein (no ending).' },
      { q: 'Er besucht ___ Vater. (his)', choices: ['sein', 'seinen', 'seine'], answer: 1, explain: 'Masculine accusative → seinen.' },
      { q: '___ Haus ist groß. (our)', choices: ['Unser', 'Unsere', 'Euer'], answer: 0, explain: 'das Haus → unser.' },
      { type: 'type', q: 'Lisa’s brother → “___ Bruder” (her)', answers: ['ihr Bruder', 'ihr'], explain: 'ihr Bruder — Lisa is female, so ihr.' },
    ],
  },
  {
    id: 'imperative',
    level: 'A1',
    title: 'Der Imperativ',
    subtitle: 'Giving instructions',
    minutes: 10,
    intro: 'Come here! Sit down! Please wait! The imperative is used for instructions, requests and advice — and it has three forms: du, ihr and Sie.',
    summary: [
      'du: du-form without du and -st: du kommst → Komm!',
      'ihr: ihr-form without ihr: ihr kommt → Kommt!',
      'Sie: verb + Sie: Kommen Sie!',
      'Soften it with bitte, mal or doch.',
    ],
    sections: [
      {
        heading: 'The three forms',
        table: {
          head: ['Verb', 'du', 'ihr', 'Sie'],
          rows: [
            ['kommen', 'Komm!', 'Kommt!', 'Kommen Sie!'],
            ['machen', 'Mach!', 'Macht!', 'Machen Sie!'],
            ['warten', 'Warte!', 'Wartet!', 'Warten Sie!'],
            ['nehmen (e→i)', 'Nimm!', 'Nehmt!', 'Nehmen Sie!'],
            ['lesen (e→ie)', 'Lies!', 'Lest!', 'Lesen Sie!'],
            ['fahren (a→ä)', 'Fahr!', 'Fahrt!', 'Fahren Sie!'],
            ['sein', 'Sei!', 'Seid!', 'Seien Sie!'],
          ],
        },
        tip: 'e→i / e→ie changes stay in the du-imperative (Nimm! Lies!), but a→ä does not (Fahr!, not Fähr!).',
      },
      {
        heading: 'Separable verbs',
        examples: [
          ['Steh auf!', 'Get up!'],
          ['Ruf mich an!', 'Call me!'],
          ['Machen Sie bitte das Fenster zu!', 'Please close the window.'],
        ],
      },
      {
        heading: 'Making it friendly',
        body: 'A bare imperative can sound bossy. Germans add little words to soften it: **bitte** (please), **mal** (just), **doch** (why don’t you).',
        examples: [
          ['Komm doch mal vorbei!', 'Why don’t you drop by sometime!'],
          ['Warten Sie bitte einen Moment.', 'Please wait a moment.'],
          ['Sag mal, …', 'Tell me, … / Say, …'],
        ],
      },
    ],
    dialogue: {
      title: 'A language class',
      lines: [
        ['Lehrerin', 'Guten Morgen! Öffnen Sie bitte Ihre Bücher auf Seite zehn.', 'Good morning! Please open your books at page ten.'],
        ['Lehrerin', 'Lesen Sie den Text und unterstreichen Sie die Verben.', 'Read the text and underline the verbs.'],
        ['Max', 'Entschuldigung, können Sie das wiederholen?', 'Sorry, can you repeat that?'],
        ['Lehrerin', 'Natürlich. Seite zehn. Lies den Text, Max!', 'Of course. Page ten. Read the text, Max!'],
      ],
    },
    mistakes: [
      ['Kommst!', 'Komm!', 'Drop the -st in the du-imperative.'],
      ['Fähr langsam!', 'Fahr langsam!', 'a→ä does not happen in the imperative.'],
      ['Sie warten!', 'Warten Sie!', 'In the Sie-imperative the verb comes first.'],
    ],
    culture:
      'Signs often use the infinitive as an impersonal command: “Bitte nicht rauchen”, “Einsteigen bitte!”, “Rasen nicht betreten” (keep off the grass).',
    quiz: [
      { q: 'du-imperative of “kommen”', choices: ['Kommst!', 'Komm!', 'Kommen!'], answer: 1, explain: 'du kommst → Komm!' },
      { q: 'Sie-imperative of “warten”', choices: ['Warten Sie!', 'Sie warten!', 'Wartet Sie!'], answer: 0, explain: 'Verb + Sie.' },
      { q: 'du-imperative of “lesen”', choices: ['Les!', 'Lies!', 'Liest!'], answer: 1, explain: 'e→ie stays: Lies!' },
      { q: 'du-imperative of “fahren”', choices: ['Fahr!', 'Fähr!', 'Fährst!'], answer: 0, explain: 'No umlaut: Fahr!' },
      { q: 'du-imperative of “aufstehen”', choices: ['Aufsteh!', 'Steh auf!', 'Stehst auf!'], answer: 1, explain: 'Prefix goes to the end: Steh auf!' },
      { type: 'type', q: 'ihr-imperative of “kommen”', answers: ['Kommt'], explain: 'ihr kommt → Kommt!' },
    ],
  },
  {
    id: 'dates',
    level: 'A1',
    title: 'Datum & Ordinalzahlen',
    subtitle: 'Dates, birthdays & years',
    minutes: 12,
    intro: 'First, second, third… Ordinal numbers are needed for dates and birthdays. German writes them with a full stop: der 3. Mai.',
    summary: [
      '1–19: number + -te (zweite, vierte); 20+: number + -ste (zwanzigste).',
      'Irregular: erste, dritte, siebte, achte.',
      'Der Wievielte ist heute? — Heute ist der dritte Mai.',
      'On a date = am + -en: am dritten Mai.',
    ],
    sections: [
      {
        heading: 'Ordinal numbers',
        table: {
          head: ['#', 'German', '#', 'German'],
          rows: [
            ['1.', 'erste', '8.', 'achte'],
            ['2.', 'zweite', '10.', 'zehnte'],
            ['3.', 'dritte', '19.', 'neunzehnte'],
            ['4.', 'vierte', '20.', 'zwanzigste'],
            ['5.', 'fünfte', '21.', 'einundzwanzigste'],
            ['7.', 'siebte', '31.', 'einunddreißigste'],
          ],
        },
        tip: 'Rule of thumb: up to 19 add -te, from 20 add -ste. Only erste, dritte, siebte and achte are irregular.',
      },
      {
        heading: 'Saying the date',
        examples: [
          ['Der Wievielte ist heute?', 'What’s the date today?'],
          ['Heute ist der dritte Mai.', 'Today is the 3rd of May.'],
          ['Ich habe am zwölften Juni Geburtstag.', 'My birthday is on the 12th of June.'],
          ['Wann hast du Geburtstag?', 'When is your birthday?'],
          ['vom ersten bis zum fünften August', 'from the 1st to the 5th of August'],
        ],
        tip: 'Dates are written day.month.year: 24.12.2026. Say: der vierundzwanzigste Zwölfte (or Dezember).',
      },
      {
        heading: 'Months & years',
        body: 'Januar, Februar, März, April, Mai, Juni, Juli, August, September, Oktober, November, Dezember.\n\nYears before 2000 are said in hundreds: **1999 = neunzehnhundertneunundneunzig**. From 2000: **2026 = zweitausendsechsundzwanzig**.',
        examples: [
          ['Ich bin 1995 geboren.', 'I was born in 1995. (no “in”!)'],
          ['im Jahr 2020', 'in the year 2020'],
        ],
      },
    ],
    dialogue: {
      title: 'Planning a party',
      lines: [
        ['Jonas', 'Wann hast du Geburtstag?', 'When is your birthday?'],
        ['Mia', 'Am vierzehnten März. Ich mache eine Party am Samstag, den fünfzehnten.', 'On the 14th of March. I’m having a party on Saturday the 15th.'],
        ['Jonas', 'Super! Ich komme gern. Wie alt wirst du?', 'Great! I’d love to come. How old will you be?'],
        ['Mia', 'Ich werde dreißig!', 'I’m turning thirty!'],
      ],
    },
    mistakes: [
      ['der dreite Mai', 'der dritte Mai', 'dritte is irregular.'],
      ['Ich bin in 1995 geboren.', 'Ich bin 1995 geboren.', 'No “in” before a year (or use im Jahr 1995).'],
      ['am drei Mai', 'am dritten Mai', 'After am, use the ordinal with -en.'],
    ],
    culture:
      'In Germany it’s considered bad luck to congratulate someone before their birthday — wait until the day itself! And the person celebrating usually brings the cake to work.',
    quiz: [
      { q: '1st = der ___', choices: ['einste', 'erste', 'eins'], answer: 1, explain: 'erste is irregular.' },
      { q: 'Heute ist der ___ Oktober. (3rd)', choices: ['dreite', 'dritte', 'dreißigste'], answer: 1, explain: 'dritte.' },
      { q: 'Ich habe am ___ Juli Geburtstag. (20th)', choices: ['zwanzigste', 'zwanzigsten', 'zwanzigten'], answer: 1, explain: 'am + -en; 20+ uses -st: zwanzigsten.' },
      { q: 'Which is correct?', choices: ['Ich bin in 1990 geboren.', 'Ich bin 1990 geboren.', 'Ich bin am 1990 geboren.'], answer: 1, explain: 'No preposition before a year.' },
      { type: 'type', q: 'Write the ordinal for the 7th: “der ___”', answers: ['siebte'], explain: 'siebte (not siebente in everyday use).' },
    ],
  },
  {
    id: 'prepositions-time',
    level: 'A1',
    title: 'Präpositionen',
    subtitle: 'Accusative & time prepositions',
    minutes: 12,
    intro: 'Five prepositions always take the accusative — and a handful of small words tell you exactly when things happen.',
    summary: [
      'Accusative: durch, für, gegen, ohne, um.',
      'Time: am (days, dates), um (clock), im (months, seasons).',
      'seit + present tense = “for/since”: Ich wohne seit 2 Jahren hier.',
      'vor = ago: vor zwei Wochen.',
    ],
    sections: [
      {
        heading: 'Always accusative: durch, für, gegen, ohne, um',
        examples: [
          ['Wir gehen durch den Park.', 'We walk through the park.'],
          ['Das Geschenk ist für dich.', 'The present is for you.'],
          ['Er ist gegen den Plan.', 'He is against the plan.'],
          ['Ich trinke Kaffee ohne Milch.', 'I drink coffee without milk.'],
          ['Wir sitzen um den Tisch.', 'We sit around the table.'],
        ],
        tip: 'Memory trick: “DOGFU” — durch, ohne, gegen, für, um.',
      },
      {
        heading: 'When? Time prepositions',
        table: {
          head: ['Preposition', 'Used for', 'Example'],
          rows: [
            ['um', 'clock times', 'um 8 Uhr'],
            ['am', 'days, dates, parts of day', 'am Montag, am 3. Mai, am Abend'],
            ['im', 'months, seasons', 'im Juli, im Winter'],
            ['von … bis', 'from … to', 'von 9 bis 17 Uhr'],
            ['seit', 'since / for (still true now)', 'seit drei Jahren'],
            ['vor', 'ago / before', 'vor zwei Tagen, vor dem Essen'],
            ['nach', 'after', 'nach der Arbeit'],
            ['in', 'in (future)', 'in einer Woche'],
          ],
        },
        tip: 'Exception: in der Nacht (at night) — not am Nacht.',
      },
      {
        heading: 'seit + present tense',
        body: 'English says “I **have been** living here for 3 years”. German uses the **present**: “Ich **wohne** seit drei Jahren hier.” seit, vor and nach take the **dative**.',
        examples: [
          ['Ich lerne seit einem Monat Deutsch.', 'I have been learning German for a month.'],
          ['Ich war vor einer Woche in Rom.', 'I was in Rome a week ago.'],
          ['Der Laden ist von 9 bis 18 Uhr geöffnet.', 'The shop is open from 9 a.m. to 6 p.m.'],
        ],
      },
    ],
    dialogue: {
      title: 'Making plans',
      lines: [
        ['Lea', 'Hast du am Freitag Zeit?', 'Are you free on Friday?'],
        ['Paul', 'Am Vormittag nicht, aber nach der Arbeit schon. Um sechs?', 'Not in the morning, but after work, yes. At six?'],
        ['Lea', 'Perfekt. Ich habe ein Geschenk für dich!', 'Perfect. I have a present for you!'],
        ['Paul', 'Für mich? Warum?', 'For me? Why?'],
        ['Lea', 'Wir kennen uns seit genau einem Jahr!', 'We’ve known each other for exactly one year!'],
      ],
    },
    mistakes: [
      ['für mir', 'für mich', 'für takes the accusative.'],
      ['Ich wohne hier seit 3 Jahre.', 'Ich wohne hier seit 3 Jahren.', 'seit takes the dative (plural + n).'],
      ['Ich habe hier seit 3 Jahren gewohnt.', 'Ich wohne hier seit 3 Jahren.', 'If it’s still true, use the present.'],
      ['im Montag', 'am Montag', 'am with days.'],
    ],
    quiz: [
      { q: 'Das ist für ___. (you, du)', choices: ['dir', 'dich', 'du'], answer: 1, explain: 'für + accusative → dich.' },
      { q: 'Ich gehe ohne ___ Freund. (my, der Freund)', choices: ['mein', 'meinem', 'meinen'], answer: 2, explain: 'ohne + accusative → meinen.' },
      { q: 'Ich wohne ___ drei Jahren in Berlin.', choices: ['vor', 'seit', 'für'], answer: 1, explain: 'Still true now → seit + present.' },
      { q: 'Ich war ___ zwei Wochen in Rom. (ago)', choices: ['vor', 'seit', 'nach'], answer: 0, explain: 'vor = ago.' },
      { q: 'Der Laden ist ___ 9 ___ 18 Uhr geöffnet.', choices: ['um … um', 'von … bis', 'seit … bis'], answer: 1, explain: 'von … bis = from … to.' },
    ],
  },

  // ───────────────────────────── A2 ─────────────────────────────
  {
    id: 'reflexive',
    level: 'A2',
    title: 'Reflexive Verben',
    subtitle: 'sich freuen, sich treffen…',
    minutes: 12,
    intro: 'Many everyday German verbs come with “sich” (oneself) — even when English doesn’t use “myself”. Learn them as a unit: sich freuen, sich beeilen, sich treffen.',
    summary: [
      'Reflexive pronouns: mich, dich, sich, uns, euch, sich.',
      'Learn the verb with sich: sich freuen, sich anziehen, sich ausruhen.',
      'If there’s another object, use the dative: Ich wasche mir die Hände.',
      'sich freuen auf (future) vs. sich freuen über (now/past).',
    ],
    sections: [
      {
        heading: 'Reflexive pronouns',
        table: {
          head: ['Person', 'Accusative', 'Dative', 'Example'],
          rows: [
            ['ich', 'mich', 'mir', 'Ich freue mich.'],
            ['du', 'dich', 'dir', 'Beeil dich!'],
            ['er / sie / es', 'sich', 'sich', 'Er wäscht sich.'],
            ['wir', 'uns', 'uns', 'Wir treffen uns um 8.'],
            ['ihr', 'euch', 'euch', 'Setzt euch!'],
            ['sie / Sie', 'sich', 'sich', 'Fühlen Sie sich wohl?'],
          ],
        },
      },
      {
        heading: 'Common reflexive verbs',
        examples: [
          ['sich freuen', 'to be happy / glad'],
          ['sich beeilen', 'to hurry'],
          ['sich anziehen / sich ausziehen', 'to get dressed / undressed'],
          ['sich treffen', 'to meet (each other)'],
          ['sich ausruhen', 'to rest'],
          ['sich fühlen', 'to feel'],
          ['sich interessieren für', 'to be interested in'],
          ['sich erinnern an', 'to remember'],
        ],
      },
      {
        heading: 'Dative reflexive: body parts & clothes',
        body: 'When the sentence has **another** object (usually a body part or clothing), the reflexive pronoun switches to the **dative** (only ich and du look different).',
        examples: [
          ['Ich wasche mich. → Ich wasche mir die Hände.', 'I wash (myself). → I wash my hands.'],
          ['Ich putze mir die Zähne.', 'I brush my teeth.'],
          ['Zieh dir eine Jacke an!', 'Put on a jacket!'],
        ],
      },
      {
        heading: 'sich freuen auf vs. über',
        examples: [
          ['Ich freue mich auf das Wochenende.', 'I’m looking forward to the weekend. (future)'],
          ['Ich freue mich über das Geschenk.', 'I’m happy about the present. (now/past)'],
        ],
      },
    ],
    dialogue: {
      title: 'Running late',
      lines: [
        ['Sara', 'Beeil dich! Wir treffen uns um acht mit Tim.', 'Hurry up! We’re meeting Tim at eight.'],
        ['Jan', 'Ich ziehe mich gerade an. Ich muss mir noch die Zähne putzen.', 'I’m just getting dressed. I still need to brush my teeth.'],
        ['Sara', 'Tim freut sich schon so auf den Abend!', 'Tim is really looking forward to the evening!'],
        ['Jan', 'Ich mich auch. Fünf Minuten!', 'Me too. Five minutes!'],
      ],
    },
    mistakes: [
      ['Ich freue.', 'Ich freue mich.', 'The reflexive pronoun is part of the verb.'],
      ['Ich putze mich die Zähne.', 'Ich putze mir die Zähne.', 'Another object present → dative mir.'],
      ['Wir treffen um 8.', 'Wir treffen uns um 8.', 'Meeting each other → sich treffen.'],
    ],
    quiz: [
      { q: 'Ich freue ___ auf den Urlaub.', choices: ['mir', 'mich', 'sich'], answer: 1, explain: 'Accusative reflexive: mich.' },
      { q: 'Wir treffen ___ morgen.', choices: ['uns', 'sich', 'euch'], answer: 0, explain: 'wir → uns.' },
      { q: 'Er interessiert ___ für Fußball.', choices: ['ihn', 'sich', 'ihm'], answer: 1, explain: 'er → sich.' },
      { q: 'Ich putze ___ die Zähne.', choices: ['mich', 'mir', 'mein'], answer: 1, explain: 'Second object (die Zähne) → dative: mir.' },
      { type: 'type', q: 'Beeil ___! (du)', answers: ['dich'], explain: 'Beeil dich!' },
    ],
  },
  {
    id: 'adjective-endings',
    level: 'A2',
    title: 'Adjektivendungen',
    subtitle: 'Adjective endings (the basics)',
    minutes: 15,
    intro: 'When an adjective stands BEFORE a noun, it needs an ending. It looks scary, but two simple patterns cover most everyday sentences.',
    summary: [
      'After the verb: no ending — Das Auto ist neu.',
      'After der/die/das: -e or -en (das neue Auto, den neuen Tisch).',
      'After ein: the adjective shows the gender — ein neuer Tisch, ein neues Buch.',
      'Dative and plural (with article) are always -en.',
    ],
    sections: [
      {
        heading: 'No ending after the verb',
        examples: [
          ['Das Auto ist neu.', 'The car is new.'],
          ['Die Suppe ist heiß.', 'The soup is hot.'],
        ],
      },
      {
        heading: 'After der / die / das',
        table: {
          head: ['', 'masculine', 'feminine', 'neuter', 'plural'],
          rows: [
            ['Nominative', 'der neue Tisch', 'die neue Lampe', 'das neue Buch', 'die neuen Bücher'],
            ['Accusative', 'den neuen Tisch', 'die neue Lampe', 'das neue Buch', 'die neuen Bücher'],
            ['Dative', 'dem neuen Tisch', 'der neuen Lampe', 'dem neuen Buch', 'den neuen Büchern'],
          ],
        },
        tip: 'Only five spots get -e (nominative singular + accusative feminine/neuter). Everything else is -en.',
      },
      {
        heading: 'After ein / kein / mein',
        table: {
          head: ['', 'masculine', 'feminine', 'neuter', 'plural'],
          rows: [
            ['Nominative', 'ein neuer Tisch', 'eine neue Lampe', 'ein neues Buch', 'meine neuen Bücher'],
            ['Accusative', 'einen neuen Tisch', 'eine neue Lampe', 'ein neues Buch', 'meine neuen Bücher'],
            ['Dative', 'einem neuen Tisch', 'einer neuen Lampe', 'einem neuen Buch', 'meinen neuen Büchern'],
          ],
        },
        tip: '“ein” doesn’t show whether a noun is der or das — so the adjective does it: ein neuER Tisch (der), ein neuES Buch (das).',
      },
      {
        heading: 'Everyday examples',
        examples: [
          ['Ich trinke einen heißen Tee.', 'I’m drinking a hot tea.'],
          ['Das ist eine gute Idee!', 'That’s a good idea!'],
          ['Wir wohnen in einem kleinen Dorf.', 'We live in a small village.'],
          ['Der rote Pullover ist schön.', 'The red jumper is nice.'],
          ['Ich mag frisches Brot.', 'I like fresh bread. (no article → strong ending)'],
        ],
      },
    ],
    dialogue: {
      title: 'Clothes shopping',
      lines: [
        ['Verkäufer', 'Kann ich Ihnen helfen?', 'Can I help you?'],
        ['Kundin', 'Ja, ich suche einen warmen Pullover.', 'Yes, I’m looking for a warm jumper.'],
        ['Verkäufer', 'Wie gefällt Ihnen der blaue Pullover hier?', 'How do you like this blue jumper?'],
        ['Kundin', 'Schön! Haben Sie ihn auch in einer kleinen Größe?', 'Nice! Do you have it in a small size too?'],
      ],
    },
    mistakes: [
      ['Das Auto ist neues.', 'Das Auto ist neu.', 'No ending after the verb.'],
      ['ein neue Tisch', 'ein neuer Tisch', 'After ein, the adjective shows masculine: -er.'],
      ['mit dem neue Auto', 'mit dem neuen Auto', 'Dative → always -en.'],
    ],
    culture:
      'Don’t panic about adjective endings: Germans will understand you even with the wrong ending. Learn a few common phrases by heart (einen schönen Tag noch! = have a nice day) and the patterns will grow naturally.',
    quiz: [
      { q: 'Das ist ein ___ Auto. (neu)', choices: ['neue', 'neuer', 'neues'], answer: 2, explain: 'das Auto + ein → neues.' },
      { q: 'Ich kaufe den ___ Tisch. (groß)', choices: ['große', 'großen', 'großer'], answer: 1, explain: 'Masculine accusative → -en.' },
      { q: 'Die ___ Frau ist nett. (jung)', choices: ['junge', 'jungen', 'junger'], answer: 0, explain: 'Nominative after die → -e.' },
      { q: 'Er hat einen ___ Hund. (klein)', choices: ['kleiner', 'kleinen', 'kleine'], answer: 1, explain: 'einen + adjective → -en.' },
      { q: 'Mein Handy ist ___. (alt)', choices: ['alt', 'altes', 'alte'], answer: 0, explain: 'After the verb: no ending.' },
    ],
  },
  {
    id: 'polite',
    level: 'A2',
    title: 'würde, könnte, hätte',
    subtitle: 'Polite requests, wishes & advice',
    minutes: 12,
    intro: 'The Konjunktiv II makes German polite and lets you talk about wishes and dreams. At A2 you need just four forms: hätte, wäre, könnte, würde.',
    summary: [
      'Polite requests: Könnten Sie …? Würden Sie bitte …?',
      'Wishes: Ich hätte gern … / Ich würde gern …',
      'Unreal: Wenn ich Zeit hätte, würde ich reisen.',
      'Advice: Du solltest … / An deiner Stelle würde ich …',
    ],
    sections: [
      {
        heading: 'The four key forms',
        table: {
          head: ['', 'haben → hätte', 'sein → wäre', 'können → könnte', 'werden → würde'],
          rows: [
            ['ich', 'hätte', 'wäre', 'könnte', 'würde'],
            ['du', 'hättest', 'wärst', 'könntest', 'würdest'],
            ['er/sie/es', 'hätte', 'wäre', 'könnte', 'würde'],
            ['wir', 'hätten', 'wären', 'könnten', 'würden'],
            ['ihr', 'hättet', 'wärt', 'könntet', 'würdet'],
            ['sie/Sie', 'hätten', 'wären', 'könnten', 'würden'],
          ],
        },
      },
      {
        heading: 'Polite requests',
        examples: [
          ['Könnten Sie mir bitte helfen?', 'Could you help me, please?'],
          ['Würden Sie bitte das Fenster schließen?', 'Would you close the window, please?'],
          ['Hätten Sie kurz Zeit?', 'Would you have a moment?'],
          ['Wäre es möglich, morgen zu kommen?', 'Would it be possible to come tomorrow?'],
        ],
        tip: 'Kannst du …? → Könntest du …? instantly makes any request softer.',
      },
      {
        heading: 'Wishes, dreams & advice',
        examples: [
          ['Ich würde gern nach Japan reisen.', 'I would like to travel to Japan.'],
          ['Wenn ich reich wäre, würde ich ein Haus kaufen.', 'If I were rich, I would buy a house.'],
          ['Wenn ich Zeit hätte, würde ich mehr lesen.', 'If I had time, I would read more.'],
          ['Du solltest mehr schlafen.', 'You should sleep more.'],
          ['An deiner Stelle würde ich zum Arzt gehen.', 'If I were you, I would go to the doctor.'],
        ],
      },
    ],
    dialogue: {
      title: 'At the train station',
      lines: [
        ['Reisende', 'Entschuldigung, könnten Sie mir bitte helfen?', 'Excuse me, could you help me, please?'],
        ['Mann', 'Ja, gern. Was kann ich für Sie tun?', 'Yes, of course. What can I do for you?'],
        ['Reisende', 'Ich hätte gern eine Fahrkarte nach Hamburg. Wäre der Zug um zehn noch möglich?', 'I’d like a ticket to Hamburg. Would the ten o’clock train still be possible?'],
        ['Mann', 'Da würde ich den Automaten dort drüben nehmen — das geht schneller.', 'I would use the machine over there — it’s quicker.'],
      ],
    },
    mistakes: [
      ['Wenn ich hätte Zeit, …', 'Wenn ich Zeit hätte, …', 'wenn sends the verb to the end.'],
      ['Ich würde gern haben einen Kaffee.', 'Ich hätte gern einen Kaffee.', 'With haben/sein use hätte/wäre directly.'],
      ['Kannst du mir helfen? (to your boss)', 'Könnten Sie mir helfen?', 'Konjunktiv + Sie is the polite standard at work.'],
    ],
    quiz: [
      { q: 'Which is the most polite?', choices: ['Gib mir das Salz!', 'Kannst du mir das Salz geben?', 'Könnten Sie mir bitte das Salz geben?'], answer: 2, explain: 'Konjunktiv + Sie + bitte.' },
      { q: 'Ich ___ gern einen Kaffee.', choices: ['hätte', 'wäre', 'würde'], answer: 0, explain: 'hätte gern = would like (to have).' },
      { q: '___ Sie mir helfen?', choices: ['Könnten', 'Wären', 'Hätten'], answer: 0, explain: 'Könnten Sie …? = Could you …?' },
      { q: 'Wenn ich reich ___, würde ich reisen.', choices: ['bin', 'wäre', 'hätte'], answer: 1, explain: 'Unreal “if I were” → wäre.' },
      { type: 'type', q: 'Translate: “I would like to travel.” (with würde gern)', answers: ['Ich würde gern reisen', 'Ich würde gerne reisen'], explain: 'Ich würde gern reisen.' },
    ],
  },
  {
    id: 'future',
    level: 'A2',
    title: 'Pläne & Zukunft',
    subtitle: 'Talking about the future',
    minutes: 10,
    intro: 'Good news: Germans mostly use the PRESENT tense for the future, plus a time word. The real future tense (werden + infinitive) is for promises, predictions and guesses.',
    summary: [
      'Present + time word: Morgen fahre ich nach Berlin.',
      'Futur I = werden + infinitive at the end: Ich werde dich anrufen.',
      'Use werden for predictions, promises and assumptions.',
      'Time words: morgen, nächste Woche, nächstes Jahr, bald, in zwei Tagen.',
    ],
    sections: [
      {
        heading: 'Most common: present + time word',
        examples: [
          ['Morgen fahre ich nach Berlin.', 'Tomorrow I’m going to Berlin.'],
          ['Nächste Woche habe ich Urlaub.', 'I’m on holiday next week.'],
          ['Im Sommer besuchen wir unsere Oma.', 'We’re visiting our grandma in the summer.'],
        ],
      },
      {
        heading: 'Futur I: werden + infinitive',
        table: {
          head: ['Person', 'werden', 'Example'],
          rows: [
            ['ich', 'werde', 'Ich werde dich anrufen.'],
            ['du', 'wirst', 'Du wirst das schaffen!'],
            ['er/sie/es', 'wird', 'Es wird regnen.'],
            ['wir', 'werden', 'Wir werden nächstes Jahr heiraten.'],
            ['ihr', 'werdet', 'Ihr werdet sehen.'],
            ['sie/Sie', 'werden', 'Sie werden bald kommen.'],
          ],
        },
        tip: 'Promises (Ich werde dich anrufen), predictions (Es wird regnen) and guesses (Er wird wohl krank sein = He’s probably sick).',
      },
      {
        heading: 'Future time expressions',
        examples: [
          ['morgen · übermorgen', 'tomorrow · the day after tomorrow'],
          ['nächste Woche · nächsten Monat · nächstes Jahr', 'next week · next month · next year'],
          ['bald · später · in zwei Tagen', 'soon · later · in two days'],
          ['Ich habe vor, im Sommer Spanisch zu lernen.', 'I’m planning to learn Spanish in the summer.'],
        ],
      },
    ],
    dialogue: {
      title: 'New Year’s resolutions',
      lines: [
        ['Eva', 'Was hast du nächstes Jahr vor?', 'What are your plans for next year?'],
        ['Malik', 'Ich werde mehr Sport machen — versprochen! Und im Mai fliege ich nach Kanada.', 'I’m going to do more sport — promise! And in May I’m flying to Canada.'],
        ['Eva', 'Toll! Ich werde endlich meinen Führerschein machen.', 'Great! I’m finally going to get my driving licence.'],
        ['Malik', 'Das wirst du schaffen!', 'You’ll manage it!'],
      ],
    },
    mistakes: [
      ['Ich werde gehen morgen ins Kino.', 'Ich werde morgen ins Kino gehen.', 'The infinitive goes to the end.'],
      ['Ich will morgen arbeiten. (meaning “I will”)', 'Ich werde morgen arbeiten. / Ich arbeite morgen.', 'wollen = want, werden = will.'],
      ['nächste Jahr', 'nächstes Jahr', 'das Jahr → nächstes (and der Monat → nächsten Monat).'],
    ],
    quiz: [
      { q: 'Most natural: “I’m going to the cinema tomorrow.”', choices: ['Morgen gehe ich ins Kino.', 'Morgen werde ich gehen ins Kino.', 'Ich will morgen ins Kino.'], answer: 0, explain: 'Present + time word is most common.' },
      { q: 'Wir ___ nächstes Jahr heiraten.', choices: ['werden', 'wird', 'würden'], answer: 0, explain: 'wir werden.' },
      { q: 'In Futur I, where does the infinitive go?', choices: ['Position 2', 'At the end', 'Position 1'], answer: 1, explain: 'werden in position 2, infinitive at the end.' },
      { q: 'nächst___ Woche', choices: ['nächste', 'nächsten', 'nächstes'], answer: 0, explain: 'die Woche → nächste Woche.' },
      { type: 'type', q: 'Translate: “It will rain.”', answers: ['Es wird regnen'], explain: 'Es wird regnen.' },
    ],
  },
];
