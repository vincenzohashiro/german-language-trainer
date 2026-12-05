// Vocabulary decks. n() = noun with article & plural, w() = any other word/phrase.
const n = (article, de, en, plural = null) => ({ article, de, en, plural, pos: 'noun' });
const w = (de, en, pos = 'phrase') => ({ de, en, pos });

const rawDecks = [
  {
    id: 'basics', level: 'A0', title: 'Grundlagen', en: 'Essentials', icon: '👋',
    words: [
      w('Hallo', 'hello'), w('Tschüss', 'bye'), w('Guten Morgen', 'good morning'), w('Guten Tag', 'good day / hello'),
      w('Guten Abend', 'good evening'), w('Auf Wiedersehen', 'goodbye (formal)'), w('ja', 'yes'), w('nein', 'no'),
      w('bitte', 'please / you’re welcome'), w('danke', 'thank you'), w('Entschuldigung', 'excuse me / sorry'),
      w('Wie geht’s?', 'How are you?'), w('Ich verstehe nicht.', 'I don’t understand.'),
      w('Noch einmal, bitte.', 'Once more, please.'), w('Sprechen Sie Englisch?', 'Do you speak English?'),
    ],
  },
  {
    id: 'family', level: 'A0', title: 'Familie', en: 'Family & people', icon: '👪',
    words: [
      n('der', 'Vater', 'father', 'die Väter'), n('die', 'Mutter', 'mother', 'die Mütter'),
      n('der', 'Bruder', 'brother', 'die Brüder'), n('die', 'Schwester', 'sister', 'die Schwestern'),
      n('der', 'Sohn', 'son', 'die Söhne'), n('die', 'Tochter', 'daughter', 'die Töchter'),
      n('das', 'Kind', 'child', 'die Kinder'), n('das', 'Baby', 'baby', 'die Babys'),
      n('der', 'Großvater', 'grandfather', 'die Großväter'), n('die', 'Großmutter', 'grandmother', 'die Großmütter'),
      n('der', 'Mann', 'man / husband', 'die Männer'), n('die', 'Frau', 'woman / wife', 'die Frauen'),
      n('der', 'Freund', 'friend / boyfriend', 'die Freunde'), n('die', 'Freundin', 'friend / girlfriend', 'die Freundinnen'),
      n('die', 'Familie', 'family', 'die Familien'), n('das', 'Mädchen', 'girl', 'die Mädchen'), n('der', 'Junge', 'boy', 'die Jungen'),
    ],
  },
  {
    id: 'numbers', level: 'A0', title: 'Zahlen', en: 'Numbers', icon: '🔢',
    words: [
      w('eins', 'one (1)', 'number'), w('zwei', 'two (2)', 'number'), w('drei', 'three (3)', 'number'), w('vier', 'four (4)', 'number'),
      w('fünf', 'five (5)', 'number'), w('sechs', 'six (6)', 'number'), w('sieben', 'seven (7)', 'number'), w('acht', 'eight (8)', 'number'),
      w('neun', 'nine (9)', 'number'), w('zehn', 'ten (10)', 'number'), w('elf', 'eleven (11)', 'number'), w('zwölf', 'twelve (12)', 'number'),
      w('zwanzig', 'twenty (20)', 'number'), w('dreißig', 'thirty (30)', 'number'), w('hundert', 'hundred (100)', 'number'),
    ],
  },
  {
    id: 'food', level: 'A1', title: 'Essen & Trinken', en: 'Food & drink', icon: '🥨',
    words: [
      n('das', 'Brot', 'bread', 'die Brote'), n('das', 'Brötchen', 'bread roll', 'die Brötchen'), n('das', 'Wasser', 'water'),
      n('der', 'Kaffee', 'coffee'), n('der', 'Tee', 'tea'), n('die', 'Milch', 'milk'), n('der', 'Apfel', 'apple', 'die Äpfel'),
      n('die', 'Banane', 'banana', 'die Bananen'), n('der', 'Käse', 'cheese'), n('das', 'Ei', 'egg', 'die Eier'),
      n('das', 'Fleisch', 'meat'), n('der', 'Fisch', 'fish', 'die Fische'), n('das', 'Gemüse', 'vegetables'),
      n('der', 'Saft', 'juice', 'die Säfte'), n('die', 'Kartoffel', 'potato', 'die Kartoffeln'), n('die', 'Suppe', 'soup', 'die Suppen'),
      n('der', 'Kuchen', 'cake', 'die Kuchen'), n('das', 'Frühstück', 'breakfast'), n('das', 'Abendessen', 'dinner'),
      w('lecker', 'tasty', 'adjective'), w('Die Rechnung, bitte.', 'The bill, please.'),
    ],
  },
  {
    id: 'home', level: 'A1', title: 'Zuhause', en: 'Home', icon: '🏠',
    words: [
      n('das', 'Haus', 'house', 'die Häuser'), n('die', 'Wohnung', 'flat / apartment', 'die Wohnungen'),
      n('das', 'Zimmer', 'room', 'die Zimmer'), n('die', 'Küche', 'kitchen', 'die Küchen'), n('das', 'Bad', 'bathroom', 'die Bäder'),
      n('das', 'Schlafzimmer', 'bedroom', 'die Schlafzimmer'), n('der', 'Tisch', 'table', 'die Tische'),
      n('der', 'Stuhl', 'chair', 'die Stühle'), n('das', 'Bett', 'bed', 'die Betten'), n('das', 'Sofa', 'sofa', 'die Sofas'),
      n('die', 'Tür', 'door', 'die Türen'), n('das', 'Fenster', 'window', 'die Fenster'), n('die', 'Lampe', 'lamp', 'die Lampen'),
      n('der', 'Schrank', 'cupboard / wardrobe', 'die Schränke'), n('der', 'Kühlschrank', 'fridge', 'die Kühlschränke'),
      n('die', 'Miete', 'rent', 'die Mieten'),
    ],
  },
  {
    id: 'city', level: 'A1', title: 'Stadt & Verkehr', en: 'Town & transport', icon: '🚋',
    words: [
      n('die', 'Stadt', 'town / city', 'die Städte'), n('die', 'Straße', 'street', 'die Straßen'),
      n('der', 'Bahnhof', 'train station', 'die Bahnhöfe'), n('der', 'Bus', 'bus', 'die Busse'), n('der', 'Zug', 'train', 'die Züge'),
      n('das', 'Auto', 'car', 'die Autos'), n('das', 'Fahrrad', 'bicycle', 'die Fahrräder'), n('die', 'Haltestelle', 'stop (bus/tram)', 'die Haltestellen'),
      n('der', 'Flughafen', 'airport', 'die Flughäfen'), n('die', 'Bank', 'bank', 'die Banken'),
      n('der', 'Supermarkt', 'supermarket', 'die Supermärkte'), n('die', 'Apotheke', 'pharmacy', 'die Apotheken'),
      n('das', 'Krankenhaus', 'hospital', 'die Krankenhäuser'), n('die', 'Fahrkarte', 'ticket', 'die Fahrkarten'),
      w('links', 'left', 'adverb'), w('rechts', 'right', 'adverb'), w('geradeaus', 'straight ahead', 'adverb'),
      w('Wo ist …?', 'Where is …?'),
    ],
  },
  {
    id: 'time', level: 'A1', title: 'Zeit', en: 'Time', icon: '⏰',
    words: [
      n('der', 'Tag', 'day', 'die Tage'), n('die', 'Woche', 'week', 'die Wochen'), n('der', 'Monat', 'month', 'die Monate'),
      n('das', 'Jahr', 'year', 'die Jahre'), n('die', 'Stunde', 'hour', 'die Stunden'), n('die', 'Minute', 'minute', 'die Minuten'),
      n('die', 'Uhr', 'clock / o’clock', 'die Uhren'), n('das', 'Wochenende', 'weekend', 'die Wochenenden'),
      n('der', 'Montag', 'Monday'), n('der', 'Freitag', 'Friday'), n('der', 'Sonntag', 'Sunday'),
      w('heute', 'today', 'adverb'), w('morgen', 'tomorrow', 'adverb'), w('gestern', 'yesterday', 'adverb'),
      w('jetzt', 'now', 'adverb'), w('später', 'later', 'adverb'), w('immer', 'always', 'adverb'),
      w('oft', 'often', 'adverb'), w('manchmal', 'sometimes', 'adverb'), w('nie', 'never', 'adverb'),
    ],
  },
  {
    id: 'verbs', level: 'A1', title: 'Verben', en: 'Key verbs', icon: '🏃',
    words: [
      w('sein', 'to be', 'verb'), w('haben', 'to have', 'verb'), w('machen', 'to do / make', 'verb'), w('gehen', 'to go (on foot)', 'verb'),
      w('kommen', 'to come', 'verb'), w('wohnen', 'to live (reside)', 'verb'), w('arbeiten', 'to work', 'verb'),
      w('lernen', 'to learn', 'verb'), w('sprechen', 'to speak', 'verb'), w('essen', 'to eat', 'verb'), w('trinken', 'to drink', 'verb'),
      w('schlafen', 'to sleep', 'verb'), w('kaufen', 'to buy', 'verb'), w('lesen', 'to read', 'verb'), w('schreiben', 'to write', 'verb'),
      w('sehen', 'to see', 'verb'), w('hören', 'to hear / listen', 'verb'), w('fahren', 'to drive / travel', 'verb'),
      w('spielen', 'to play', 'verb'), w('brauchen', 'to need', 'verb'),
    ],
  },
  {
    id: 'adjectives', level: 'A1', title: 'Adjektive', en: 'Describing words', icon: '🎨',
    words: [
      w('groß', 'big / tall', 'adjective'), w('klein', 'small', 'adjective'), w('gut', 'good', 'adjective'), w('schlecht', 'bad', 'adjective'),
      w('alt', 'old', 'adjective'), w('neu', 'new', 'adjective'), w('jung', 'young', 'adjective'), w('schön', 'beautiful / nice', 'adjective'),
      w('teuer', 'expensive', 'adjective'), w('billig', 'cheap', 'adjective'), w('schnell', 'fast', 'adjective'),
      w('langsam', 'slow', 'adjective'), w('warm', 'warm', 'adjective'), w('kalt', 'cold', 'adjective'), w('müde', 'tired', 'adjective'),
      w('glücklich', 'happy', 'adjective'), w('traurig', 'sad', 'adjective'), w('einfach', 'easy / simple', 'adjective'),
      w('schwierig', 'difficult', 'adjective'), w('wichtig', 'important', 'adjective'),
    ],
  },
  {
    id: 'body', level: 'A2', title: 'Körper & Gesundheit', en: 'Body & health', icon: '🩺',
    words: [
      n('der', 'Kopf', 'head', 'die Köpfe'), n('der', 'Arm', 'arm', 'die Arme'), n('das', 'Bein', 'leg', 'die Beine'),
      n('die', 'Hand', 'hand', 'die Hände'), n('der', 'Fuß', 'foot', 'die Füße'), n('das', 'Auge', 'eye', 'die Augen'),
      n('das', 'Ohr', 'ear', 'die Ohren'), n('der', 'Mund', 'mouth', 'die Münder'), n('der', 'Bauch', 'belly', 'die Bäuche'),
      n('der', 'Rücken', 'back', 'die Rücken'), n('der', 'Zahn', 'tooth', 'die Zähne'), n('der', 'Arzt', 'doctor (m)', 'die Ärzte'),
      n('die', 'Ärztin', 'doctor (f)', 'die Ärztinnen'), n('das', 'Fieber', 'fever'), n('der', 'Termin', 'appointment', 'die Termine'),
      w('krank', 'sick / ill', 'adjective'), w('gesund', 'healthy', 'adjective'),
      w('Ich habe Kopfschmerzen.', 'I have a headache.'), w('Gute Besserung!', 'Get well soon!'),
    ],
  },
  {
    id: 'work', level: 'A2', title: 'Arbeit & Schule', en: 'Work & school', icon: '💼',
    words: [
      n('die', 'Arbeit', 'work', 'die Arbeiten'), n('der', 'Beruf', 'profession', 'die Berufe'), n('der', 'Chef', 'boss (m)', 'die Chefs'),
      n('die', 'Chefin', 'boss (f)', 'die Chefinnen'), n('der', 'Kollege', 'colleague (m)', 'die Kollegen'),
      n('die', 'Kollegin', 'colleague (f)', 'die Kolleginnen'), n('das', 'Büro', 'office', 'die Büros'), n('die', 'Schule', 'school', 'die Schulen'),
      n('der', 'Lehrer', 'teacher (m)', 'die Lehrer'), n('die', 'Lehrerin', 'teacher (f)', 'die Lehrerinnen'), n('der', 'Kurs', 'course', 'die Kurse'),
      n('die', 'Prüfung', 'exam', 'die Prüfungen'), n('die', 'Besprechung', 'meeting', 'die Besprechungen'),
      n('der', 'Urlaub', 'holiday / vacation', 'die Urlaube'), n('der', 'Feierabend', 'end of the working day'),
      n('die', 'Bewerbung', 'job application', 'die Bewerbungen'),
    ],
  },
  {
    id: 'shopping', level: 'A2', title: 'Kleidung & Einkaufen', en: 'Clothes & shopping', icon: '🛍️',
    words: [
      n('die', 'Kleidung', 'clothing'), n('die', 'Hose', 'trousers', 'die Hosen'), n('das', 'Hemd', 'shirt', 'die Hemden'),
      n('das', 'T-Shirt', 'T-shirt', 'die T-Shirts'), n('der', 'Pullover', 'jumper / sweater', 'die Pullover'),
      n('die', 'Jacke', 'jacket', 'die Jacken'), n('der', 'Schuh', 'shoe', 'die Schuhe'), n('das', 'Kleid', 'dress', 'die Kleider'),
      n('der', 'Rock', 'skirt', 'die Röcke'), n('die', 'Größe', 'size', 'die Größen'), n('der', 'Preis', 'price', 'die Preise'),
      n('die', 'Kasse', 'checkout / till', 'die Kassen'), n('das', 'Geld', 'money'),
      w('bezahlen', 'to pay', 'verb'), w('anprobieren', 'to try on', 'verb'), w('Was kostet das?', 'How much is that?'),
      w('Kann ich mit Karte zahlen?', 'Can I pay by card?'),
    ],
  },
  {
    id: 'leisure', level: 'A2', title: 'Freizeit & Wetter', en: 'Free time & weather', icon: '⛅',
    words: [
      n('das', 'Wetter', 'weather'), n('die', 'Sonne', 'sun'), n('der', 'Regen', 'rain'), n('der', 'Schnee', 'snow'),
      n('der', 'Wind', 'wind'), n('das', 'Hobby', 'hobby', 'die Hobbys'), n('der', 'Sport', 'sport'),
      n('das', 'Kino', 'cinema', 'die Kinos'), n('das', 'Konzert', 'concert', 'die Konzerte'), n('die', 'Reise', 'trip / journey', 'die Reisen'),
      n('der', 'Strand', 'beach', 'die Strände'), n('das', 'Buch', 'book', 'die Bücher'), n('das', 'Spiel', 'game', 'die Spiele'),
      w('Es regnet.', 'It’s raining.'), w('Es schneit.', 'It’s snowing.'), w('schwimmen', 'to swim', 'verb'),
      w('wandern', 'to hike', 'verb'), w('tanzen', 'to dance', 'verb'),
    ],
  },
];

const extraDecks = [
  {
    id: 'colors', level: 'A0', title: 'Farben', en: 'Colours', icon: '🌈',
    words: [
      w('rot', 'red', 'adjective'), w('blau', 'blue', 'adjective'), w('grün', 'green', 'adjective'), w('gelb', 'yellow', 'adjective'),
      w('schwarz', 'black', 'adjective'), w('weiß', 'white', 'adjective'), w('grau', 'grey', 'adjective'), w('braun', 'brown', 'adjective'),
      w('orange', 'orange', 'adjective'), w('lila', 'purple', 'adjective'), w('rosa', 'pink', 'adjective'),
      w('hellblau', 'light blue', 'adjective'), w('dunkelgrün', 'dark green', 'adjective'), w('bunt', 'colourful', 'adjective'),
      n('die', 'Farbe', 'colour', 'die Farben'), w('Welche Farbe hat …?', 'What colour is …?'),
    ],
  },
  {
    id: 'countries', level: 'A0', title: 'Länder & Sprachen', en: 'Countries & languages', icon: '🌍',
    words: [
      w('Deutschland', 'Germany', 'country'), w('Österreich', 'Austria', 'country'), n('die', 'Schweiz', 'Switzerland'),
      w('England', 'England', 'country'), w('Spanien', 'Spain', 'country'), w('Frankreich', 'France', 'country'),
      w('Italien', 'Italy', 'country'), n('die', 'Türkei', 'Turkey'), w('Polen', 'Poland', 'country'),
      w('Deutsch', 'German (language)', 'language'), w('Englisch', 'English (language)', 'language'),
      w('Französisch', 'French (language)', 'language'), w('Spanisch', 'Spanish (language)', 'language'),
      n('das', 'Land', 'country', 'die Länder'), n('die', 'Sprache', 'language', 'die Sprachen'),
      n('die', 'Muttersprache', 'native language', 'die Muttersprachen'), w('Woher kommst du?', 'Where are you from?'),
    ],
  },
  {
    id: 'restaurant', level: 'A1', title: 'Im Restaurant', en: 'At the restaurant', icon: '🍽️',
    words: [
      n('die', 'Speisekarte', 'menu', 'die Speisekarten'), n('die', 'Vorspeise', 'starter', 'die Vorspeisen'),
      n('das', 'Hauptgericht', 'main course', 'die Hauptgerichte'), n('der', 'Nachtisch', 'dessert', 'die Nachtische'),
      n('das', 'Glas', 'glass', 'die Gläser'), n('die', 'Flasche', 'bottle', 'die Flaschen'), n('der', 'Teller', 'plate', 'die Teller'),
      n('die', 'Gabel', 'fork', 'die Gabeln'), n('das', 'Messer', 'knife', 'die Messer'), n('der', 'Löffel', 'spoon', 'die Löffel'),
      n('das', 'Trinkgeld', 'tip'), n('der', 'Kellner', 'waiter', 'die Kellner'), n('die', 'Kellnerin', 'waitress', 'die Kellnerinnen'),
      w('bestellen', 'to order', 'verb'), w('Ich hätte gern …', 'I would like …'), w('Was empfehlen Sie?', 'What do you recommend?'),
      w('Ist hier noch frei?', 'Is this seat free?'), w('Guten Appetit!', 'Enjoy your meal!'), w('Prost!', 'Cheers!'),
    ],
  },
  {
    id: 'animals', level: 'A1', title: 'Tiere', en: 'Animals', icon: '🐾',
    words: [
      n('das', 'Tier', 'animal', 'die Tiere'), n('der', 'Hund', 'dog', 'die Hunde'), n('die', 'Katze', 'cat', 'die Katzen'),
      n('das', 'Pferd', 'horse', 'die Pferde'), n('die', 'Kuh', 'cow', 'die Kühe'), n('das', 'Schwein', 'pig', 'die Schweine'),
      n('der', 'Vogel', 'bird', 'die Vögel'), n('die', 'Maus', 'mouse', 'die Mäuse'), n('der', 'Bär', 'bear', 'die Bären'),
      n('die', 'Ente', 'duck', 'die Enten'), n('das', 'Huhn', 'chicken', 'die Hühner'), n('das', 'Schaf', 'sheep', 'die Schafe'),
      n('der', 'Affe', 'monkey', 'die Affen'), n('die', 'Biene', 'bee', 'die Bienen'), n('das', 'Kaninchen', 'rabbit', 'die Kaninchen'),
      w('Hast du ein Haustier?', 'Do you have a pet?'),
    ],
  },
  {
    id: 'feelings', level: 'A1', title: 'Gefühle', en: 'Feelings', icon: '😊',
    words: [
      n('das', 'Gefühl', 'feeling', 'die Gefühle'), n('die', 'Angst', 'fear', 'die Ängste'), n('die', 'Freude', 'joy'),
      w('froh', 'glad', 'adjective'), w('wütend', 'angry', 'adjective'), w('nervös', 'nervous', 'adjective'),
      w('gestresst', 'stressed', 'adjective'), w('entspannt', 'relaxed', 'adjective'), w('gelangweilt', 'bored', 'adjective'),
      w('überrascht', 'surprised', 'adjective'), w('verliebt', 'in love', 'adjective'), w('besorgt', 'worried', 'adjective'),
      w('Ich freue mich!', 'I’m happy / glad!'), w('Mir ist langweilig.', 'I’m bored.'), w('Ich habe Angst.', 'I’m scared.'),
      w('Wie fühlst du dich?', 'How do you feel?'),
    ],
  },
  {
    id: 'travel', level: 'A2', title: 'Reisen', en: 'Travel', icon: '✈️',
    words: [
      n('die', 'Reise', 'journey / trip', 'die Reisen'), n('der', 'Koffer', 'suitcase', 'die Koffer'),
      n('der', 'Reisepass', 'passport', 'die Reisepässe'), n('der', 'Ausweis', 'ID card', 'die Ausweise'),
      n('das', 'Gepäck', 'luggage'), n('das', 'Hotel', 'hotel', 'die Hotels'), n('die', 'Unterkunft', 'accommodation', 'die Unterkünfte'),
      n('der', 'Bahnsteig', 'platform', 'die Bahnsteige'), n('die', 'Abfahrt', 'departure', 'die Abfahrten'),
      n('die', 'Ankunft', 'arrival', 'die Ankünfte'), n('die', 'Verspätung', 'delay', 'die Verspätungen'),
      n('die', 'Sehenswürdigkeit', 'sight / attraction', 'die Sehenswürdigkeiten'), n('der', 'Stadtplan', 'city map', 'die Stadtpläne'),
      w('buchen', 'to book', 'verb'), w('einsteigen', 'to get on', 'verb'), w('aussteigen', 'to get off', 'verb'),
      w('umsteigen', 'to change (trains)', 'verb'), w('Ich habe ein Zimmer reserviert.', 'I have booked a room.'),
      w('Wann fährt der nächste Zug nach …?', 'When is the next train to …?'),
    ],
  },
];

const DECK_ORDER = ['basics', 'family', 'numbers', 'colors', 'countries', 'food', 'restaurant', 'home', 'city', 'time',
  'verbs', 'adjectives', 'animals', 'feelings', 'body', 'work', 'shopping', 'leisure', 'travel'];

export const decks = [...rawDecks, ...extraDecks]
  .sort((a, b) => DECK_ORDER.indexOf(a.id) - DECK_ORDER.indexOf(b.id))
  .map((deck) => ({
  ...deck,
  words: deck.words.map((wd) => ({ ...wd, id: `${deck.id}:${wd.de}`, level: deck.level, deck: deck.id })),
}));

export const allWords = decks.flatMap((d) => d.words);
export const nouns = allWords.filter((wd) => wd.article);
export const deckById = Object.fromEntries(decks.map((d) => [d.id, d]));

export const displayWord = (wd) => (wd.article ? `${wd.article} ${wd.de}` : wd.de);

// Gender pattern hints for the article game.
const GENDER_RULES = [
  { re: /(ung|heit|keit|schaft|ion|tät)$/, article: 'die', rule: 'Nouns ending in -ung, -heit, -keit, -schaft, -ion and -tät are always feminine.' },
  { re: /(chen|lein)$/, article: 'das', rule: 'Nouns ending in -chen or -lein are always neuter.' },
  { re: /(um|ment)$/, article: 'das', rule: 'Nouns ending in -um or -ment are usually neuter.' },
  { re: /(erin|ärztin|kollegin|chefin|freundin)$/, article: 'die', rule: 'Female people ending in -in are feminine (Lehrerin, Ärztin).' },
  { re: /tag$/, article: 'der', rule: 'Days of the week (…tag) are masculine.' },
  { re: /[^e]e$/, article: 'die', rule: 'Most nouns ending in -e are feminine.' },
];

export function genderHint(word) {
  const lower = word.de.toLowerCase();
  const rule = GENDER_RULES.find((r) => r.re.test(lower));
  if (!rule) return null;
  if (rule.article === word.article) return { kind: 'rule', text: rule.rule };
  return { kind: 'exception', text: `Exception! ${rule.rule} But it’s ${word.article} ${word.de}.` };
}
