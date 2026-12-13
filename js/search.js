// Pure search over topics: symptoms, diagnoses, abbreviations, aliases. Typo-tolerant.
export const norm = (s) =>
  String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[₀-₉]/g, (c) => String(c.charCodeAt(0) - 0x2080)).replace(/[^a-z0-9]+/g, ' ').trim();
const STOP = new Set(['of', 'the', 'a', 'and', 'in', 'with', 'for', 'to']);
const toks = (s) => norm(s).split(' ').filter((t) => t && !STOP.has(t));

// Ward shorthand and lay wording mapped to words the topics use. Applied to the whole query first.
const PHRASES = [
  [/(sob|short(ness)? of breath|breathless(ness)?|dyspn(o)?ea)/g, 'wheeze breathlessness'],
  [/high (k|potassium)|hyper ?k/g, 'hyperkalaemia'],
  [/low (sugar|glucose|bg|hgt)|hypo/g, 'hypoglycaemia'],
  [/high (sugar|glucose)|ketoacidosis/g, 'dka'],
  [/(fit|fitting|convulsion|convulsing)s?/g, 'seizure'],
  [/(collapse|collapsed|syncope|faint(ing)?)/g, 'collapse hypotension shock'],
  [/(heart attack|mi|stemi|nstemi)/g, 'acs chest pain'],
  [/(heart failure|chf|fluid on (the )?lungs?)/g, 'pulmonary oedema'],
  [/(blood clot|dvt)/g, 'pulmonary embolism'],
  [/(uti|kidney infection)/g, 'pyelonephritis'],
  [/(vomiting blood|haematemesis|melaena|black stool)/g, 'gi bleed'],
  [/(stroke|cva|tia)/g, 'stroke'],
  [/(overdose|od|poisoning)/g, 'overdose'],
  [/(allergic|allergy|swelling lips)/g, 'anaphylaxis'],
  [/(high bp|high blood pressure|hypertensive crisis)/g, 'hypertensive emergency'],
];
export const expand = (q) => PHRASES.reduce((acc, [re, to]) => acc.replace(re, to), norm(q));

function lev1(a, b) { // true if edit distance <= 1
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0, j = 0, edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { i++; j++; continue; }
    if (++edits > 1) return false;
    if (a.length > b.length) i++; else if (a.length < b.length) j++; else { i++; j++; }
  }
  return edits + (a.length - i) + (b.length - j) <= 1;
}

function fieldScore(qt, words, exact, prefix, fuzzy) {
  let best = 0;
  for (const w of words) {
    if (w === qt) best = Math.max(best, exact);
    else if (qt.length >= 2 && w.startsWith(qt)) best = Math.max(best, prefix);
    else if (qt.length >= 5 && w.length >= 5 && lev1(qt, w)) best = Math.max(best, fuzzy);
  }
  return best;
}

export function scoreTopic(t, qTokens) {
  const f = {
    abbr: (t.abbreviations || []).flatMap(toks),
    title: toks(t.title),
    alias: (t.aliases || []).flatMap(toks),
    sym: (t.symptoms || []).flatMap(toks),
    body: toks(`${t.summary || ''} ${(t.keywords || []).join(' ')}`),
    steps: toks(Object.values(t.sections || {}).flat().map((x) => x.t).join(' ')),
  };
  let total = 0;
  for (const qt of qTokens) {
    const s = Math.max(
      fieldScore(qt, f.abbr, 12, 6, 0),
      fieldScore(qt, f.title, 9, 6, 3),
      fieldScore(qt, f.alias, 7, 4, 3),
      fieldScore(qt, f.sym, 6, 3, 2),
      fieldScore(qt, f.body, 2, 1, 0),
      // Drug names often appear only in the steps: find them part-typed, and long ones with one letter wrong.
      fieldScore(qt, f.steps, 1, qt.length >= 4 ? 1 : 0, qt.length >= 7 ? 1 : 0),
    );
    if (!s) return 0; // AND semantics
    total += s;
  }
  return total;
}

// How directly a topic is about the query. Higher wins before the word score is looked at.
const same = (a, b) => a === b || a === `${b}s` || b === `${a}s` || (a.length >= 5 && b.length >= 5 && lev1(a, b));
const sameName = (words, q) => words.length === q.length && q.every((qt, i) => same(qt, words[i]));
export function tier(t, q) {
  const title = toks(String(t.title).replace(/\(.*?\)/g, ' '));
  if (sameName(title, q)) return 4;
  if ((t.abbreviations || []).some((a) => sameName(toks(a), q))) return 3;
  if (q.every((qt) => title.some((w) => same(qt, w) || (qt.length >= 3 && w.startsWith(qt))))) return same(q[0], title[0]) ? 2.5 : 2;
  if ((t.aliases || []).some((a) => sameName(toks(a), q))) return 1;
  return 0;
}

export function search(topics, query, { specialty = null, ids = null } = {}) {
  const pool = topics.filter((t) => (!specialty || t.specialty === specialty) && (!ids || ids.includes(t.id)));
  const q = toks(expand(query));
  if (!q.length) return pool.slice().sort((a, b) => a.title.localeCompare(b.title));
  return pool
    .map((t) => ({ t, s: scoreTopic(t, q), r: tier(t, q) }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.r - a.r || b.s - a.s || a.t.title.localeCompare(b.t.title))
    .map((x) => x.t);
}
