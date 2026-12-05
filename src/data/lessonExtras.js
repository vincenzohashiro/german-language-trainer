// Extra material merged into the base lessons:
// summary, dialogue { title, lines: [[speaker, de, en]] }, mistakes [[wrong, right, why]], culture, moreSections

export const lessonExtras = {
  alphabet: {
    summary: [
      'German is spelled (almost) the way it sounds.',
      'Special letters: ä, ö, ü and ß (or ae, oe, ue, ss).',
      'ei = “eye”, ie = “ee”, eu/äu = “oy”, sch = “sh”.',
      'w = “v”, v = “f”, z = “ts”, j = “y”.',
      'All nouns start with a capital letter.',
    ],
    moreSections: [
      {
        heading: 'Long and short vowels',
        body: 'A vowel is usually **long** before a single consonant or an h, and **short** before a double consonant.',
        examples: [
          ['Staat — Stadt', 'state (long a) — city (short a)'],
          ['ihn — in', 'him (long i) — in (short i)'],
          ['Ofen — offen', 'oven (long o) — open (short o)'],
          ['Sohn — Sonne', 'son (long o) — sun (short o)'],
        ],
      },
    ],
    dialogue: {
      title: 'Spelling your name',
      lines: [
        ['Rezeption', 'Wie ist Ihr Name, bitte?', 'What is your name, please?'],
        ['Gast', 'Schmidt.', 'Schmidt.'],
        ['Rezeption', 'Wie schreibt man das?', 'How do you spell that?'],
        ['Gast', 'S – C – H – M – I – D – T.', 'S – C – H – M – I – D – T.'],
        ['Rezeption', 'Danke schön!', 'Thank you!'],
      ],
    },
    mistakes: [
      ['Ich trinke wasser.', 'Ich trinke Wasser.', 'Nouns always start with a capital letter.'],
      ['mein pronounced “meen”', 'mein pronounced “mine”', 'ei always sounds like “eye”.'],
      ['Vater with an English “v”', 'Vater sounds like “Fater”', 'v is usually pronounced f.'],
    ],
    culture:
      'On the phone, Germans spell with a spelling alphabet. The official one uses city names: A wie Aachen, B wie Berlin, C wie Chemnitz … Many people still use the older names: A wie Anton, B wie Berta, C wie Cäsar.',
  },

  greetings: {
    summary: [
      'Choose the greeting by time of day: Guten Morgen / Tag / Abend.',
      'du for friends and family, Sie for strangers and at work.',
      'Wie geht’s? (informal) — Wie geht es Ihnen? (formal).',
      'bitte, danke and Entschuldigung open every door.',
    ],
    moreSections: [
      {
        heading: 'Regional greetings',
        body: 'German sounds different depending on where you are. You will hear these everywhere:',
        examples: [
          ['Moin!', 'Hi! (northern Germany, any time of day)'],
          ['Grüß Gott!', 'Hello! (southern Germany & Austria)'],
          ['Servus!', 'Hi / Bye! (Bavaria & Austria, informal)'],
          ['Grüezi!', 'Hello! (Switzerland)'],
          ['Na?', 'Hey, how’s it going? (very casual)'],
        ],
      },
      {
        heading: 'Answers to “Wie geht’s?”',
        examples: [
          ['Super! / Sehr gut!', 'Great! / Very good!'],
          ['Gut, danke.', 'Good, thanks.'],
          ['Ganz okay.', 'Pretty okay.'],
          ['Es geht.', 'So-so.'],
          ['Nicht so gut. / Schlecht.', 'Not so good. / Bad.'],
        ],
      },
    ],
    dialogue: {
      title: 'Formal meeting at work',
      lines: [
        ['Frau Weber', 'Guten Tag, Herr Klein!', 'Good afternoon, Mr Klein!'],
        ['Herr Klein', 'Guten Tag, Frau Weber! Wie geht es Ihnen?', 'Good afternoon, Ms Weber! How are you?'],
        ['Frau Weber', 'Danke, gut. Und Ihnen?', 'Fine, thanks. And you?'],
        ['Herr Klein', 'Auch gut, danke.', 'Fine too, thanks.'],
        ['Frau Weber', 'Auf Wiedersehen!', 'Goodbye!'],
      ],
    },
    mistakes: [
      ['Gute Morgen!', 'Guten Morgen!', 'Guten Morgen / Tag / Abend — but Gute Nacht.'],
      ['Wie geht es Sie?', 'Wie geht es Ihnen?', 'This question uses the dative: Ihnen / dir.'],
      ['Hallo, Herr Doktor, wie geht’s? (to a new doctor)', 'Guten Tag, Herr Doktor! Wie geht es Ihnen?', 'Use formal greetings with people you call Sie.'],
    ],
    culture:
      'Handshakes are common when meeting someone formally and at work. Address adults you don’t know as Herr / Frau + surname. “Fräulein” is outdated — don’t use it.',
  },

  numbers: {
    summary: [
      '0–12 must be learned by heart.',
      '13–19: number + zehn (sechzehn, siebzehn drop letters).',
      '21–99: ones + und + tens in one word: einundzwanzig.',
      '30 = dreißig with ß. Decimals use a comma: 2,50.',
    ],
    moreSections: [
      {
        heading: 'Bigger numbers',
        examples: [
          ['hundert / einhundert', '100'],
          ['hunderteins', '101'],
          ['dreihundertfünfundvierzig', '345'],
          ['tausend / eintausend', '1,000'],
          ['zweitausendsechsundzwanzig', '2,026'],
          ['eine Million', '1,000,000'],
        ],
        tip: 'Numbers under one million are written as one (long!) word.',
      },
      {
        heading: 'Prices and phone numbers',
        examples: [
          ['2,50 € — zwei Euro fünfzig', '€2.50'],
          ['0,99 € — neunundneunzig Cent', '€0.99'],
          ['1.200 € — tausendzweihundert Euro', '€1,200 (point for thousands!)'],
          ['Meine Nummer ist null eins sieben sechs …', 'My number is 0176 …'],
        ],
      },
    ],
    dialogue: {
      title: 'Exchanging phone numbers',
      lines: [
        ['Lisa', 'Wie ist deine Handynummer?', 'What’s your mobile number?'],
        ['Ali', 'Null eins sieben sechs, zwo drei vier, fünf sechs acht.', '0176 234 568.'],
        ['Lisa', 'Noch einmal, bitte. Langsam!', 'Once more, please. Slowly!'],
        ['Ali', 'Null – eins – sieben – sechs – zwo – drei – vier – fünf – sechs – acht.', '0 – 1 – 7 – 6 – 2 – 3 – 4 – 5 – 6 – 8.'],
      ],
    },
    mistakes: [
      ['zwanzigeins', 'einundzwanzig', 'Ones first, then tens.'],
      ['dreizig', 'dreißig', '30 is the exception with -ßig.'],
      ['sechszehn', 'sechzehn', 'sechs drops its s in 16 and 60.'],
      ['siebenzehn', 'siebzehn', 'sieben drops -en in 17 and 70.'],
    ],
    culture:
      'Germans count on their fingers starting with the THUMB: thumb = 1, thumb + index finger = 2. Holding up index + middle finger can be read as 3 — a classic mistake when ordering beer!',
  },

  introduce: {
    summary: [
      'Ich heiße … / Ich komme aus … / Ich wohne in …',
      'Age with sein: Ich bin 25 Jahre alt.',
      'No article before jobs: Ich bin Lehrerin.',
      'wo = where, woher = where from, wohin = where to.',
    ],
    moreSections: [
      {
        heading: 'Common jobs',
        table: {
          head: ['English', 'Male', 'Female'],
          rows: [
            ['teacher', 'Lehrer', 'Lehrerin'],
            ['doctor', 'Arzt', 'Ärztin'],
            ['nurse', 'Krankenpfleger', 'Krankenpflegerin'],
            ['engineer', 'Ingenieur', 'Ingenieurin'],
            ['IT specialist', 'Informatiker', 'Informatikerin'],
            ['shop assistant', 'Verkäufer', 'Verkäuferin'],
            ['cook', 'Koch', 'Köchin'],
            ['student (university)', 'Student', 'Studentin'],
          ],
        },
        tip: 'Ich arbeite als Koch = I work as a cook. Ich studiere Medizin = I study medicine.',
      },
      {
        heading: 'A model introduction',
        examples: [
          [
            'Hallo! Ich heiße Mei. Ich komme aus China und wohne jetzt in München. Ich bin 28 Jahre alt und arbeite als Ingenieurin. Ich spreche Chinesisch, Englisch und ein bisschen Deutsch.',
            'Hello! My name is Mei. I come from China and now live in Munich. I’m 28 and work as an engineer. I speak Chinese, English and a little German.',
          ],
        ],
      },
    ],
    dialogue: {
      title: 'First day at the language course',
      lines: [
        ['Lukas', 'Hallo, ich bin Lukas. Wie heißt du?', 'Hi, I’m Lukas. What’s your name?'],
        ['Mei', 'Ich heiße Mei.', 'My name is Mei.'],
        ['Lukas', 'Woher kommst du, Mei?', 'Where are you from, Mei?'],
        ['Mei', 'Ich komme aus China, aber ich wohne jetzt in München. Und du?', 'I’m from China, but I live in Munich now. And you?'],
        ['Lukas', 'Ich komme aus Hamburg. Freut mich!', 'I’m from Hamburg. Nice to meet you!'],
      ],
    },
    mistakes: [
      ['Ich bin ein Lehrer.', 'Ich bin Lehrer.', 'No article before jobs.'],
      ['Wo kommst du?', 'Woher kommst du?', 'Asking about origin needs woher.'],
      ['Ich habe 25 Jahre.', 'Ich bin 25 Jahre alt.', 'Age uses sein, not haben.'],
    ],
  },

  articles: {
    summary: [
      'Every noun is masculine (der), feminine (die) or neuter (das).',
      'Plural is always die.',
      'Endings help: -ung/-heit/-keit → die, -chen → das.',
      'Compound nouns take the gender of the LAST word.',
      'Always learn nouns with their article.',
    ],
    moreSections: [
      {
        heading: 'Plural patterns',
        table: {
          head: ['Pattern', 'Typical for', 'Examples'],
          rows: [
            ['+ e', 'many masculine nouns', 'der Tag → die Tage'],
            ['umlaut + e', 'short masculine/feminine nouns', 'die Stadt → die Städte, der Stuhl → die Stühle'],
            ['+ (e)n', 'most feminine nouns', 'die Frau → die Frauen, die Lampe → die Lampen'],
            ['+ er (+ umlaut)', 'many neuter nouns', 'das Kind → die Kinder, das Buch → die Bücher'],
            ['+ s', 'foreign words, words ending in a vowel', 'das Auto → die Autos, das Hotel → die Hotels'],
            ['no change (maybe umlaut)', 'nouns ending in -er, -el, -en', 'der Lehrer → die Lehrer, der Vater → die Väter'],
          ],
        },
        tip: 'Feminine nouns ending in -in double the n: die Lehrerin → die Lehrerinnen.',
      },
      {
        heading: 'How to learn genders',
        body: '**Learn the noun and its article as one unit** — say “derTisch” as if it were one word.\n\n**Use colours** (der = blue, die = red, das = green) in your notes, just like this trainer.\n\n**Learn the patterns** above — they cover a large share of nouns.\n\n**Play the der/die/das game** a few minutes each day.',
      },
    ],
    dialogue: {
      title: 'In a new flat',
      lines: [
        ['Tim', 'Was ist das?', 'What’s that?'],
        ['Nina', 'Das ist ein Tisch. Der Tisch ist neu.', 'That’s a table. The table is new.'],
        ['Tim', 'Und das hier?', 'And this here?'],
        ['Nina', 'Das ist eine Lampe. Die Lampe ist von meiner Oma.', 'That’s a lamp. The lamp is from my grandma.'],
        ['Tim', 'Und wo sind die Bücher?', 'And where are the books?'],
      ],
    },
    mistakes: [
      ['die Mädchen (one girl)', 'das Mädchen', '-chen nouns are always neuter, even for people.'],
      ['der Auto', 'das Auto', 'Learn each noun with its article — gender is not logical.'],
      ['die Tischs', 'die Tische', 'The -s plural is mostly for foreign words.'],
    ],
    culture:
      'Mark Twain famously complained: “In German, a young lady has no sex, while a turnip has.” (das Mädchen vs. die Rübe). Grammatical gender is about words, not about real-world sex.',
  },

  'sein-haben': {
    summary: [
      'sein: bin, bist, ist, sind, seid, sind.',
      'haben: habe, hast, hat, haben, habt, haben.',
      'sie ist = she is; sie sind = they are; Sie sind = you are (formal).',
      'Hunger, Durst, Zeit, Angst → haben.',
    ],
    moreSections: [
      {
        heading: 'Useful expressions with haben',
        examples: [
          ['Ich habe Hunger.', 'I am hungry. (I have hunger)'],
          ['Hast du Durst?', 'Are you thirsty?'],
          ['Wir haben keine Zeit.', 'We have no time.'],
          ['Sie hat Angst vor Hunden.', 'She is afraid of dogs.'],
          ['Hast du Lust auf Kino?', 'Do you feel like going to the cinema?'],
          ['Du hast recht.', 'You are right.'],
          ['Ich habe heute Geburtstag.', 'It’s my birthday today.'],
        ],
      },
      {
        heading: 'Feelings with “mir ist …”',
        examples: [
          ['Mir ist kalt.', 'I am cold.'],
          ['Mir ist warm.', 'I am warm.'],
          ['Mir ist schlecht.', 'I feel sick.'],
          ['Mir ist langweilig.', 'I am bored.'],
        ],
        tip: '“Ich bin kalt” would mean you are a cold-hearted person!',
      },
    ],
    dialogue: {
      title: 'Brothers and sisters',
      lines: [
        ['Sophie', 'Hast du Geschwister?', 'Do you have siblings?'],
        ['David', 'Ja, ich habe einen Bruder und eine Schwester.', 'Yes, I have a brother and a sister.'],
        ['Sophie', 'Wie alt sind sie?', 'How old are they?'],
        ['David', 'Mein Bruder ist 20 und meine Schwester ist 17. Und du?', 'My brother is 20 and my sister is 17. And you?'],
        ['Sophie', 'Ich habe keine Geschwister. Ich bin Einzelkind.', 'I don’t have siblings. I’m an only child.'],
      ],
    },
    mistakes: [
      ['Er haben Zeit.', 'Er hat Zeit.', 'Match the verb to the person.'],
      ['Wir sind Hunger.', 'Wir haben Hunger.', 'Hunger, Durst, Zeit and Angst go with haben.'],
      ['Ich bin kalt.', 'Mir ist kalt.', 'Feeling cold/warm uses mir ist.'],
    ],
  },

  present: {
    summary: [
      'Stem + ending: -e, -st, -t, -en, -t, -en.',
      'Stems in -t/-d add an e: du arbeitest.',
      'Stem changes only for du and er/sie/es: sprechen → spricht.',
      'German present = “I learn” AND “I am learning”.',
    ],
    moreSections: [
      {
        heading: 'One tense, many meanings',
        body: 'The German present tense covers several English tenses — there is no “-ing” form.',
        examples: [
          ['Ich lerne Deutsch.', 'I learn / I am learning German.'],
          ['Morgen arbeite ich.', 'Tomorrow I’m working. (future)'],
          ['Ich lerne seit zwei Jahren Deutsch.', 'I have been learning German for two years.'],
        ],
      },
      {
        heading: 'Stems ending in -s, -ß, -z',
        body: 'The du-form only adds **-t** (not -st), so it looks like the er-form.',
        examples: [
          ['heißen → du heißt', 'you are called'],
          ['tanzen → du tanzt', 'you dance'],
          ['reisen → du reist', 'you travel'],
        ],
      },
    ],
    dialogue: {
      title: 'Weekend plans',
      lines: [
        ['Jana', 'Was machst du am Wochenende?', 'What are you doing at the weekend?'],
        ['Felix', 'Ich spiele Fußball und lese viel. Und du?', 'I play football and read a lot. And you?'],
        ['Jana', 'Ich arbeite am Samstag. Am Sonntag schlafe ich lange.', 'I work on Saturday. On Sunday I sleep in.'],
        ['Felix', 'Isst du heute Abend mit uns?', 'Are you eating with us tonight?'],
        ['Jana', 'Gern!', 'With pleasure!'],
      ],
    },
    mistakes: [
      ['du lernt', 'du lernst', 'du almost always ends in -st.'],
      ['er sprecht', 'er spricht', 'Stem-changing verbs change for du and er/sie/es.'],
      ['Ich bin lernen Deutsch.', 'Ich lerne Deutsch.', 'No “-ing” form in German.'],
    ],
  },

  'word-order': {
    summary: [
      'Statements: the verb is element number 2.',
      'If something else comes first, the subject moves behind the verb.',
      'W-questions: W-word + verb + subject.',
      'Yes/no questions: verb first. No “do” in German!',
    ],
    moreSections: [
      {
        heading: 'Time – manner – place',
        body: 'In the middle of a sentence, the usual order is **time** (when?) → **manner** (how?) → **place** (where?). Often taught as “TeKaMoLo” (temporal – kausal – modal – lokal).',
        examples: [
          ['Ich fahre morgen mit dem Zug nach Berlin.', 'I’m going to Berlin by train tomorrow.'],
          ['Wir gehen heute zusammen ins Kino.', 'We’re going to the cinema together today.'],
        ],
        tip: 'English says “to Berlin by train tomorrow” — German usually reverses it: morgen → mit dem Zug → nach Berlin.',
      },
      {
        heading: 'Connecting words that DON’T change word order',
        body: '**und** (and), **aber** (but), **oder** (or), **denn** (because), **sondern** (but rather) stand at “position 0” — the next clause has normal order.',
        examples: [
          ['Ich bin müde, aber ich gehe ins Kino.', 'I’m tired, but I’m going to the cinema.'],
          ['Er kommt nicht, denn er ist krank.', 'He isn’t coming because he’s sick.'],
        ],
      },
    ],
    dialogue: {
      title: 'Going to the cinema',
      lines: [
        ['Ella', 'Wann beginnt der Film?', 'When does the film start?'],
        ['Noah', 'Um acht Uhr. Kommst du mit?', 'At eight. Are you coming along?'],
        ['Ella', 'Heute kann ich nicht. Morgen habe ich Zeit.', 'I can’t today. I have time tomorrow.'],
        ['Noah', 'Gut, dann gehen wir morgen.', 'Okay, then we’ll go tomorrow.'],
      ],
    },
    mistakes: [
      ['Morgen ich arbeite.', 'Morgen arbeite ich.', 'The verb must stay in position 2.'],
      ['Was du machst?', 'Was machst du?', 'Verb right after the W-word.'],
      ['Machst du haben Zeit?', 'Hast du Zeit?', 'No helper verb “do” in questions.'],
    ],
  },

  accusative: {
    summary: [
      'The direct object (what/whom?) is in the accusative.',
      'Only masculine changes: der → den, ein → einen, kein → keinen.',
      'Pronouns: mich, dich, ihn, sie, es, uns, euch, sie, Sie.',
      'es gibt + accusative = there is / there are.',
    ],
    moreSections: [
      {
        heading: 'Finding the object: ask “Wen oder was?”',
        body: 'Ask **Wer oder was?** (who or what?) to find the subject (nominative). Ask **Wen oder was?** (whom or what?) to find the object (accusative).',
        examples: [
          ['Der Hund sieht den Mann.', 'The dog sees the man.'],
          ['Den Mann sieht der Hund.', 'The dog sees the man. (same meaning — the case shows who does what!)'],
        ],
        tip: 'Because cases show the roles, German word order can be more flexible than English.',
      },
    ],
    dialogue: {
      title: 'In a shop',
      lines: [
        ['Kunde', 'Guten Tag! Ich suche einen Rucksack.', 'Hello! I’m looking for a backpack.'],
        ['Verkäuferin', 'Wir haben einen Rucksack in Blau und einen in Schwarz.', 'We have one in blue and one in black.'],
        ['Kunde', 'Ich nehme den Rucksack in Blau. Haben Sie auch eine Wasserflasche?', 'I’ll take the blue one. Do you also have a water bottle?'],
        ['Verkäuferin', 'Ja, hier. Brauchen Sie sonst noch etwas?', 'Yes, here. Do you need anything else?'],
      ],
    },
    mistakes: [
      ['Ich habe ein Bruder.', 'Ich habe einen Bruder.', 'Masculine objects need einen / den.'],
      ['Ich sehe der Mann.', 'Ich sehe den Mann.', 'der Mann is the object → den.'],
      ['Es gibt ein Park.', 'Es gibt einen Park.', 'es gibt always takes the accusative.'],
    ],
  },

  negation: {
    summary: [
      'kein for nouns with ein or no article.',
      'nicht for verbs, adjectives, names and nouns with der/die/das.',
      'nicht usually at the end, but before adjectives and places.',
      'doch = “yes” to a negative question.',
    ],
    moreSections: [
      {
        heading: 'More ways to say no',
        examples: [
          ['Ich rauche nie.', 'I never smoke.'],
          ['Niemand ist zu Hause.', 'Nobody is at home.'],
          ['Ich habe nichts gekauft.', 'I bought nothing.'],
          ['Ich bin noch nicht fertig.', 'I’m not finished yet.'],
          ['Er wohnt nicht mehr hier.', 'He doesn’t live here anymore.'],
          ['Wir haben keine Milch mehr.', 'We have no more milk.'],
        ],
      },
    ],
    dialogue: {
      title: 'Offering a drink',
      lines: [
        ['Mara', 'Möchtest du einen Kaffee?', 'Would you like a coffee?'],
        ['Leon', 'Nein danke, ich trinke keinen Kaffee.', 'No thanks, I don’t drink coffee.'],
        ['Mara', 'Du hast keinen Durst?', 'You’re not thirsty?'],
        ['Leon', 'Doch! Hast du Wasser?', 'Yes, I am! Do you have water?'],
        ['Mara', 'Ja, klar.', 'Yes, of course.'],
      ],
    },
    mistakes: [
      ['Ich habe nicht ein Auto.', 'Ich habe kein Auto.', 'Use kein instead of “nicht ein”.'],
      ['Ich nicht komme.', 'Ich komme nicht.', 'nicht comes after the conjugated verb.'],
      ['Kommst du nicht? — Ja! (meaning “I am”)', 'Doch!', 'Use doch to contradict a negative question.'],
    ],
  },

  modals: {
    summary: [
      'können, müssen, wollen, dürfen, sollen, möchten.',
      'ich and er/sie/es: same form, no ending (ich kann, er kann).',
      'Modal in position 2, infinitive at the end.',
      'ich will = I WANT. muss nicht = don’t have to.',
    ],
    moreSections: [
      {
        heading: 'mögen vs. möchten, and sollen',
        examples: [
          ['Ich mag Pizza.', 'I like pizza. (in general)'],
          ['Ich möchte eine Pizza.', 'I would like a pizza. (right now)'],
          ['Der Arzt sagt, ich soll mehr schlafen.', 'The doctor says I should sleep more.'],
          ['Was soll ich machen?', 'What should I do?'],
        ],
      },
      {
        heading: 'Modal without a second verb',
        body: 'When the meaning is clear, the infinitive can be dropped.',
        examples: [
          ['Ich kann Deutsch.', 'I can (speak) German.'],
          ['Ich muss nach Hause.', 'I have to (go) home.'],
          ['Das darf man nicht.', 'You’re not allowed (to do) that.'],
        ],
      },
    ],
    dialogue: {
      title: 'An invitation',
      lines: [
        ['Lina', 'Kannst du heute Abend kommen?', 'Can you come this evening?'],
        ['Omar', 'Leider nicht, ich muss arbeiten.', 'Unfortunately not, I have to work.'],
        ['Lina', 'Schade! Willst du am Samstag kommen?', 'Pity! Do you want to come on Saturday?'],
        ['Omar', 'Ja, gern! Darf ich meine Freundin mitbringen?', 'Yes, gladly! May I bring my girlfriend?'],
        ['Lina', 'Natürlich!', 'Of course!'],
      ],
    },
    mistakes: [
      ['Ich kann schwimmen gut.', 'Ich kann gut schwimmen.', 'The infinitive goes to the very end.'],
      ['Er kannt Deutsch.', 'Er kann Deutsch.', 'No -t ending for er with modal verbs.'],
      ['Ich muss nicht rauchen. (meaning “not allowed”)', 'Ich darf nicht rauchen.', 'muss nicht = don’t have to; darf nicht = must not.'],
    ],
  },

  time: {
    summary: [
      'am + day, im + month/season, um + clock time.',
      'Official time uses 24 hours: 14:30 = vierzehn Uhr dreißig.',
      'halb vier = 3:30 (half way to four!).',
      'Viertel nach / Viertel vor = quarter past / to.',
    ],
    moreSections: [
      {
        heading: 'Regional clock times',
        body: 'In parts of southern and eastern Germany and Austria you will also hear:',
        examples: [
          ['Viertel vier', '3:15 (a quarter of the way to four)'],
          ['Dreiviertel vier', '3:45 (three quarters of the way to four)'],
        ],
      },
      {
        heading: 'How often?',
        examples: [
          ['immer · meistens · oft · manchmal · selten · nie', 'always · mostly · often · sometimes · rarely · never'],
          ['jeden Tag · einmal pro Woche · zweimal im Monat', 'every day · once a week · twice a month'],
          ['montags · abends · am Wochenende', 'on Mondays · in the evenings · at the weekend'],
        ],
      },
    ],
    dialogue: {
      title: 'Asking the time',
      lines: [
        ['Tourist', 'Entschuldigung, wie spät ist es?', 'Excuse me, what time is it?'],
        ['Frau', 'Es ist Viertel nach zwei.', 'It’s quarter past two.'],
        ['Tourist', 'Danke! Wann fährt der nächste Bus?', 'Thanks! When does the next bus leave?'],
        ['Frau', 'Um halb drei.', 'At half past two.'],
      ],
    },
    mistakes: [
      ['halb vier = 4:30', 'halb vier = 3:30', 'halb counts towards the NEXT hour.'],
      ['in Montag', 'am Montag', 'am with days.'],
      ['um Juli', 'im Juli', 'im with months.'],
    ],
    culture:
      'Punctuality (Pünktlichkeit) matters: arriving 5 minutes early is normal. In Germany most shops are closed on Sundays, and quiet hours (Ruhezeiten) are taken seriously — no drilling or loud music on Sundays.',
  },

  separable: {
    summary: [
      'Separable prefix goes to the end: aufstehen → Ich stehe auf.',
      'After a modal, the verb stays together: Ich muss aufstehen.',
      'Stress is on the prefix: AUFstehen.',
      'be-, ver-, er-, ent-, emp-, ge-, zer-, miss- never separate.',
    ],
    moreSections: [
      {
        heading: 'What the prefixes mean',
        table: {
          head: ['Prefix', 'Idea', 'Examples'],
          rows: [
            ['an-', 'on, towards', 'anrufen (call), anmachen (switch on)'],
            ['aus-', 'out, off', 'aussteigen (get off), ausmachen (switch off)'],
            ['ein-', 'in, into', 'einsteigen (get on), einkaufen (shop)'],
            ['auf-', 'up, open', 'aufstehen (get up), aufmachen (open)'],
            ['zu-', 'closed, to', 'zumachen (close), zuhören (listen)'],
            ['mit-', 'along, with', 'mitkommen (come along), mitbringen (bring)'],
            ['ab-', 'off, away', 'abfahren (depart), abholen (pick up)'],
            ['zurück-', 'back', 'zurückkommen (come back)'],
          ],
        },
      },
    ],
    dialogue: {
      title: 'Daily routine',
      lines: [
        ['Kim', 'Wann stehst du auf?', 'When do you get up?'],
        ['Erik', 'Ich stehe um sechs Uhr auf. Dann frühstücke ich und fahre um sieben los.', 'I get up at six. Then I have breakfast and leave at seven.'],
        ['Kim', 'Und wann kommst du nach Hause?', 'And when do you get home?'],
        ['Erik', 'Ich komme um fünf zurück und sehe abends fern.', 'I come back at five and watch TV in the evening.'],
      ],
    },
    mistakes: [
      ['Ich aufstehe um 7.', 'Ich stehe um 7 auf.', 'The prefix goes to the end.'],
      ['Ich rufe an dich.', 'Ich rufe dich an.', 'The prefix is the very last word.'],
      ['Ich stehe nicht ver.', 'Ich verstehe nicht.', 'ver- is inseparable.'],
    ],
  },

  perfekt: {
    summary: [
      'haben/sein (position 2) + past participle (end).',
      'Regular: ge-…-t (gemacht). Irregular: ge-…-en (gesehen).',
      'Separable: ein-ge-kauft. No ge- for -ieren and be-/ver-/er-.',
      'sein for movement and change of state (gegangen, aufgestanden).',
    ],
    moreSections: [
      {
        heading: 'Must-know irregular participles',
        table: {
          head: ['Infinitive', 'Perfekt', 'Infinitive', 'Perfekt'],
          rows: [
            ['essen', 'hat gegessen', 'gehen', 'ist gegangen'],
            ['trinken', 'hat getrunken', 'kommen', 'ist gekommen'],
            ['sehen', 'hat gesehen', 'fahren', 'ist gefahren'],
            ['lesen', 'hat gelesen', 'fliegen', 'ist geflogen'],
            ['schreiben', 'hat geschrieben', 'bleiben', 'ist geblieben'],
            ['sprechen', 'hat gesprochen', 'sein', 'ist gewesen'],
            ['nehmen', 'hat genommen', 'werden', 'ist geworden'],
            ['finden', 'hat gefunden', 'aufstehen', 'ist aufgestanden'],
            ['schlafen', 'hat geschlafen', 'passieren', 'ist passiert'],
          ],
        },
      },
    ],
    dialogue: {
      title: 'Talking about the weekend',
      lines: [
        ['Lara', 'Was hast du am Wochenende gemacht?', 'What did you do at the weekend?'],
        ['Jonas', 'Am Samstag bin ich nach Köln gefahren und habe meine Tante besucht. Und du?', 'On Saturday I went to Cologne and visited my aunt. And you?'],
        ['Lara', 'Ich habe viel gelesen und am Sonntag habe ich Pizza gemacht.', 'I read a lot and on Sunday I made pizza.'],
        ['Jonas', 'Lecker!', 'Yummy!'],
      ],
    },
    mistakes: [
      ['Ich habe nach Berlin gefahren.', 'Ich bin nach Berlin gefahren.', 'Movement from A to B → sein.'],
      ['Ich habe gegesst.', 'Ich habe gegessen.', 'essen is irregular: gegessen.'],
      ['Ich habe gestudiert.', 'Ich habe studiert.', 'No ge- for -ieren verbs.'],
      ['Ich habe gemacht das.', 'Ich habe das gemacht.', 'The participle goes to the end.'],
    ],
  },

  praeteritum: {
    summary: [
      'sein → war, haben → hatte.',
      'Modals lose the umlaut: konnte, musste, durfte, wollte.',
      'In speech: Präteritum for sein, haben and modals; Perfekt for the rest.',
      'In writing (books, news): Präteritum for everything.',
    ],
    moreSections: [
      {
        heading: 'Which past tense when?',
        table: {
          head: ['Situation', 'Usually', 'Example'],
          rows: [
            ['Speaking, most verbs', 'Perfekt', 'Ich habe gestern Pizza gegessen.'],
            ['Speaking: sein, haben, modals', 'Präteritum', 'Ich war müde. Ich musste arbeiten.'],
            ['“there was”', 'Präteritum', 'Es gab keinen Kaffee mehr.'],
            ['Writing: stories, news, books', 'Präteritum', 'Er ging nach Hause und schlief sofort ein.'],
          ],
        },
      },
    ],
    dialogue: {
      title: 'Missing class',
      lines: [
        ['Lehrer', 'Wo warst du gestern?', 'Where were you yesterday?'],
        ['Ana', 'Ich war krank und musste zu Hause bleiben.', 'I was sick and had to stay home.'],
        ['Lehrer', 'Oh nein! Hattest du Fieber?', 'Oh no! Did you have a fever?'],
        ['Ana', 'Ja, aber heute geht es mir besser.', 'Yes, but I’m better today.'],
      ],
    },
    mistakes: [
      ['Ich habe krank gewesen.', 'Ich war krank.', 'sein uses sein in the Perfekt — but “war” is more natural.'],
      ['Er könnte nicht kommen. (meaning “couldn’t”)', 'Er konnte nicht kommen.', 'könnte = could (would be able); konnte = could (past).'],
      ['ich wart', 'ich war', 'Only ihr has -t: ihr wart.'],
    ],
  },

  dative: {
    summary: [
      'Dative = indirect object (to/for whom?).',
      'der/das → dem, die → der, plural → den (+n).',
      'aus, bei, mit, nach, seit, von, zu always take the dative.',
      'helfen, danken, gefallen, gehören, schmecken take the dative.',
    ],
    moreSections: [
      {
        heading: 'Word order with two objects',
        body: 'With two nouns: **dative before accusative**. With an accusative pronoun: **pronoun first**.',
        examples: [
          ['Ich gebe dem Kind den Ball.', 'I give the child the ball.'],
          ['Ich gebe ihm den Ball.', 'I give him the ball.'],
          ['Ich gebe ihn dem Kind.', 'I give it to the child.'],
          ['Ich gebe ihn ihm.', 'I give it to him.'],
        ],
      },
      {
        heading: 'More dative phrases',
        examples: [
          ['Wie geht es dir?', 'How are you?'],
          ['Das schmeckt mir.', 'I like the taste of that.'],
          ['Das tut mir leid.', 'I’m sorry.'],
          ['Mir ist kalt.', 'I’m cold.'],
          ['Das passt mir gut.', 'That suits me well.'],
        ],
      },
    ],
    dialogue: {
      title: 'Birthday presents',
      lines: [
        ['Mila', 'Was schenkst du deiner Mutter zum Geburtstag?', 'What are you giving your mother for her birthday?'],
        ['Finn', 'Ich schenke ihr ein Buch. Und du, was schenkst du deinem Vater?', 'I’m giving her a book. And you, what are you giving your father?'],
        ['Mila', 'Ich kaufe ihm eine Uhr.', 'I’m buying him a watch.'],
        ['Finn', 'Gute Idee! Das gefällt ihm bestimmt.', 'Good idea! He’ll definitely like it.'],
      ],
    },
    mistakes: [
      ['mit den Bus', 'mit dem Bus', 'mit + dative; masculine → dem.'],
      ['Ich helfe dich.', 'Ich helfe dir.', 'helfen takes the dative.'],
      ['Das gefällt ich.', 'Das gefällt mir.', 'gefallen: the person is in the dative.'],
      ['mit die Kinder', 'mit den Kindern', 'Dative plural: den + noun + n.'],
    ],
    culture:
      'A popular memory trick: sing “aus, bei, mit, nach, seit, von, zu” to the melody of the “Blue Danube” waltz — German learners have done this for generations!',
  },

  'two-way': {
    summary: [
      'in, an, auf, über, unter, vor, hinter, neben, zwischen.',
      'Wohin? (movement) → accusative.',
      'Wo? (location) → dative.',
      'legen/stellen/setzen/hängen (action) vs. liegen/stehen/sitzen/hängen (position).',
    ],
    moreSections: [
      {
        heading: 'Going places: nach, in or zu?',
        table: {
          head: ['Where to?', 'Preposition', 'Example'],
          rows: [
            ['cities, most countries', 'nach', 'nach Berlin, nach Spanien'],
            ['home', 'nach Hause', 'Ich gehe nach Hause.'],
            ['countries with article', 'in + acc.', 'in die Schweiz, in die USA'],
            ['buildings you enter', 'in + acc.', 'ins Kino, in den Supermarkt'],
            ['people, shops, institutions', 'zu + dat.', 'zum Arzt, zu Maria, zur Post'],
          ],
        },
        tip: 'Being somewhere: in Berlin, zu Hause, beim Arzt, bei Maria.',
      },
    ],
    dialogue: {
      title: 'Where is my phone?',
      lines: [
        ['Ben', 'Wo ist mein Handy?', 'Where is my phone?'],
        ['Lisa', 'Es liegt auf dem Tisch.', 'It’s on the table.'],
        ['Ben', 'Nein, da ist es nicht.', 'No, it’s not there.'],
        ['Lisa', 'Vielleicht in deiner Tasche? Oder hast du es in die Küche gelegt?', 'Maybe in your bag? Or did you put it in the kitchen?'],
        ['Ben', 'Ah, hier ist es — neben dem Kühlschrank!', 'Ah, here it is — next to the fridge!'],
      ],
    },
    mistakes: [
      ['Ich gehe im Park.', 'Ich gehe in den Park.', 'Movement into → accusative.'],
      ['Das Buch liegt auf den Tisch.', 'Das Buch liegt auf dem Tisch.', 'liegen = position → dative.'],
      ['Ich lege das Buch auf dem Tisch.', 'Ich lege das Buch auf den Tisch.', 'legen = action → accusative.'],
    ],
  },

  subordinate: {
    summary: [
      'weil, dass, wenn, ob, als send the verb to the end.',
      'Always a comma before the subordinate clause.',
      'Subordinate clause first → “verb, verb” in the middle.',
      'denn, und, aber, oder do NOT move the verb.',
    ],
    moreSections: [
      {
        heading: 'wenn, als or ob?',
        table: {
          head: ['Word', 'Use', 'Example'],
          rows: [
            ['wenn', 'if / whenever (present, future, repeated past)', 'Wenn es regnet, bleibe ich zu Hause.'],
            ['als', 'when — ONE event in the past', 'Als ich Kind war, wohnte ich in Graz.'],
            ['ob', 'whether / if (indirect yes-no question)', 'Ich weiß nicht, ob er kommt.'],
          ],
        },
      },
      {
        heading: 'More subordinating words',
        examples: [
          ['Ich warte, bis du kommst.', 'I’ll wait until you come.'],
          ['Obwohl es regnet, gehen wir spazieren.', 'Although it’s raining, we’re going for a walk.'],
          ['Bevor ich frühstücke, dusche ich.', 'Before I have breakfast, I shower.'],
          ['Kannst du mir sagen, wo der Bahnhof ist?', 'Can you tell me where the station is?'],
        ],
        tip: 'Indirect questions with W-words also send the verb to the end: wo der Bahnhof ist.',
      },
    ],
    dialogue: {
      title: 'Why German?',
      lines: [
        ['Clara', 'Warum lernst du Deutsch?', 'Why are you learning German?'],
        ['Raj', 'Weil ich nächstes Jahr in Deutschland arbeiten möchte. Und du?', 'Because I’d like to work in Germany next year. And you?'],
        ['Clara', 'Ich lerne Deutsch, weil meine Freundin aus Wien kommt.', 'I’m learning German because my girlfriend is from Vienna.'],
        ['Raj', 'Schön! Ich finde, dass Deutsch gar nicht so schwer ist.', 'Nice! I think German isn’t that hard at all.'],
      ],
    },
    mistakes: [
      ['…, weil ich habe keine Zeit.', '…, weil ich keine Zeit habe.', 'Verb to the end after weil.'],
      ['Wenn ich habe Zeit, …', 'Wenn ich Zeit habe, gehe ich …', 'Verb to the end, then main verb right after the comma.'],
      ['Ich glaube dass er kommt.', 'Ich glaube, dass er kommt.', 'Always a comma before dass / weil / wenn.'],
      ['Wenn ich ein Kind war, …', 'Als ich ein Kind war, …', 'One period in the past → als.'],
    ],
  },

  comparison: {
    summary: [
      'Comparative: adjective + er (+ als): schneller als.',
      'Superlative: am + adjective + sten: am schnellsten.',
      'Short adjectives often take an umlaut: alt → älter.',
      'Irregular: gut–besser–am besten, viel–mehr, gern–lieber.',
      'Equal: so … wie.',
    ],
    moreSections: [
      {
        heading: 'Superlative before a noun',
        examples: [
          ['Das ist der schnellste Zug.', 'That’s the fastest train.'],
          ['Das ist die beste Idee!', 'That’s the best idea!'],
          ['Berlin ist die größte Stadt in Deutschland.', 'Berlin is the largest city in Germany.'],
        ],
      },
      {
        heading: 'Favourites: Lieblings-',
        examples: [
          ['Mein Lieblingsessen ist Pizza.', 'My favourite food is pizza.'],
          ['Was ist deine Lieblingsfarbe?', 'What’s your favourite colour?'],
          ['Am liebsten trinke ich Tee.', 'Most of all I like to drink tea.'],
        ],
      },
    ],
    dialogue: {
      title: 'Which city?',
      lines: [
        ['Paula', 'Welche Stadt gefällt dir besser, Berlin oder München?', 'Which city do you like better, Berlin or Munich?'],
        ['Tom', 'München ist schöner, aber Berlin ist billiger und größer.', 'Munich is nicer, but Berlin is cheaper and bigger.'],
        ['Paula', 'Und wo ist das Essen am besten?', 'And where is the food best?'],
        ['Tom', 'In Wien!', 'In Vienna!'],
      ],
    },
    mistakes: [
      ['Er ist größer wie ich.', 'Er ist größer als ich.', 'Comparative + als (so … wie only for equal).'],
      ['mehr schnell', 'schneller', 'German adds -er, never “more + adjective”.'],
      ['am gutesten', 'am besten', 'gut is irregular.'],
    ],
  },
};
