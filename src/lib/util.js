export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export const sample = (arr, n) => shuffle(arr).slice(0, n);
export const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

const fold = (s) =>
  s.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
const clean = (s) =>
  s
    .replace(/[„“”"’']/g, '')
    .replace(/[.!?,;:]/g, '')
    .trim()
    .replace(/\s+/g, ' ');

/** Lenient answer check: forgives punctuation; flags capitalization and ae/oe/ue/ss spellings. */
export function checkAnswer(input, answers) {
  const i = clean(input);
  for (const a of answers) if (i === clean(a)) return { ok: true };
  for (const a of answers)
    if (i.toLowerCase() === clean(a).toLowerCase())
      return { ok: true, note: `Correct! Mind the capital letters: “${a}”.` };
  for (const a of answers)
    if (fold(i) === fold(clean(a))) return { ok: true, note: `Correct! With special letters it’s written “${a}”.` };
  return { ok: false };
}

export function dateKey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

/** Stable pseudo-random index for "word of the day". */
export function dailyIndex(len, d = new Date()) {
  const key = dateKey(d);
  let h = 0;
  for (const c of key) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h % len;
}
