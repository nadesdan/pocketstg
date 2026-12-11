// Download the latest Adult Hospital STG/EML PDF + errata from NDoH, extract text, index sections.
// Usage: node tools/fetch-guidelines.mjs [--force]   (needs pdftotext on PATH)
// Output (git-ignored): guidelines/ahl.pdf, guidelines/ahl.txt, guidelines/index.json, guidelines/manifest.json
import { mkdirSync, writeFileSync, existsSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = resolve(root, 'guidelines');
const PAGE = 'https://www.health.gov.za/nhi-edp-stgs-eml/';
mkdirSync(out, { recursive: true });

const html = await (await fetch(PAGE)).text();
const links = [...html.matchAll(/href="([^"]+\.pdf)"/gi)].map((m) => m[1]);
const dated = (u) => (u.match(/uploads\/(\d{4})\/(\d{2})\//) || []).slice(1).join('');
const consolidated = links.filter((u) => /Hospital-Level-Adult-Standard-Treatment-Guidelines/i.test(u)).sort((a, b) => dated(b).localeCompare(dated(a)))[0];
if (!consolidated) throw new Error('Consolidated Adult Hospital PDF link not found on NDoH page');
const errata = [...new Set(links.filter((u) => /Adult-Hospital|AHL|Primary-Healthcare-Adult-Hospital|Primary-Healthcare-and-Adult-Hospital/i.test(u) && /errat/i.test(u)))];

const pdf = resolve(out, 'ahl.pdf');
const manifestPath = resolve(out, 'manifest.json');
const prev = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, 'utf8')) : {};
if (prev.url !== consolidated || !existsSync(pdf) || process.argv.includes('--force')) {
  const res = await fetch(consolidated);
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${consolidated}`);
  writeFileSync(pdf, Buffer.from(await res.arrayBuffer()));
  execFileSync('pdftotext', ['-layout', pdf, resolve(out, 'ahl.txt')]);
}
const text = readFileSync(resolve(out, 'ahl.txt'), 'utf8').split('\f');

// Section index: headings look like "3.3.1.1 ATRIAL FIBRILLATION"; printed page is the "3.30" footer number.
const sections = [];
// printed page per PDF page: footer when present, else previous known page + offset (same chapter)
const footer = (p) => {
  const lines = p.split('\n').map((l) => l.trim()).filter(Boolean).slice(-3);
  const upd = (lines.join(' ').match(/Last updated (.+?)(?:\s{2,}|\s+\d{1,2}\.\d{1,3}\s*$|$)/) || [])[1] || null;
  for (const l of lines.reverse()) {
    const m = l.match(/(?:^|\s)(\d{1,2})\.(\d{1,3})\s*$/);
    if (m && !/%|mg|kg|IU/.test(l.slice(0, 40)) ) return [Number(m[1]), Number(m[2]), upd];
  }
  return null;
};
const chapterOf = (p) => (p.split('\n').find((l) => /CHAPTER \d+/.test(l)) || '').match(/CHAPTER (\d+)/)?.[1] || null;
const printedAt = [], updatedAt = [];
let carry = null;
text.forEach((p, i) => {
  const f = footer(p);
  if (f) { carry = { ch: f[0], pg: f[1], at: i, upd: f[2] || carry?.upd || null }; }
  if (carry && !f && chapterOf(p) && String(carry.ch) !== chapterOf(p)) carry = null;
  const known = f ? carry : carry && carry.at >= i - 6 ? { ...carry, pg: carry.pg + (i - carry.at) } : null;
  printedAt[i] = known ? known.ch + '.' + known.pg : null;
  updatedAt[i] = known?.upd || null;
});
text.forEach((p, i) => {
  if (i < 40) return;
  const lines = p.split('\n');
  const printed = printedAt[i], upd = updatedAt[i];
  for (const l of lines) {
    const m = l.match(/^\s*(\d{1,2}(?:\.\d+)+)\s+([A-Z][A-Za-z0-9 ,'()\/&\-–:]{2,80}?)\s*$/);
    if (m && m[2] === m[2].toUpperCase()) sections.push({ n: m[1], title: m[2].replace(/\s+/g, ' '), pdfPage: i + 1, page: printed, chapterUpdated: upd });
  }
});
// Appendices V, VI, VII and VIII are not numbered sections; give them keys A5 to A8 (page labels from their footers)
for (const [n, title, pdfPage, page] of [['A5', 'ASTHMA MONITORING', 849, 'AV.1'], ['A6', 'DEVICES FOR RESPIRATORY CONDITIONS', 852, 'AVI.1'], ['A7', 'CARDIOVASCULAR RISK ASSESSMENT', 856, 'AVII.1'], ['A8', 'COMPARATIVE DOSE TABLES', 861, 'AVIII.1']]) sections.push({ n, title, pdfPage, page, chapterUpdated: '14 August 2026' });
writeFileSync(resolve(out, 'index.json'), JSON.stringify(sections, null, 1));
writeFileSync(manifestPath, JSON.stringify({ fetchedAt: new Date().toISOString(), source: PAGE, url: consolidated, errata, pdfPages: text.length, sections: sections.length }, null, 1));
console.log(`OK ${consolidated}\npages ${text.length}, sections ${sections.length}, errata links ${errata.length}`);
