// Print the text of a guideline section: node tools/section.mjs 3.3.1.1 [maxPages]
import { readFileSync } from 'node:fs';
const idx = JSON.parse(readFileSync('guidelines/index.json', 'utf8'));
const pages = readFileSync('guidelines/ahl.txt', 'utf8').split('\f');
const n = process.argv[2], max = Number(process.argv[3] || 6);
const i = idx.findIndex((s) => s.n === n);
if (i < 0) { console.error('section not found'); process.exit(1); }
const start = idx[i].pdfPage;
const next = idx.slice(i + 1).find((s) => !s.n.startsWith(n + '.') && s.pdfPage >= start);
const end = Math.min(next ? next.pdfPage : start + max - 1, start + max - 1);
for (let p = start; p <= end; p++) console.log(`\n=== pdf ${p} ===\n` + pages[p - 1].replace(/\n{3,}/g, '\n\n'));
