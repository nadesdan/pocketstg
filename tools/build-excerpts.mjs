// Computes the PDF page range of each cited section (to its next non-child section, capped at 20 pages as a safety limit)
// and writes guidelines/excerpt-ranges.json. tools/build-excerpts.py then cuts the pages.
import { readFileSync, writeFileSync } from 'node:fs';
import { CITATIONS } from '../data/citations.js';
const idx = JSON.parse(readFileSync('guidelines/index.json', 'utf8'));
const MAX = 20;
const out = {};
for (const [topic, srcs] of Object.entries(CITATIONS)) {
  out[topic] = {};
  for (const [key, c] of Object.entries(srcs)) {
    const i = idx.findIndex((x) => x.n === c.n);
    const next = idx.slice(i + 1).find((x) => !x.n.startsWith(c.n + '.'));
    let end = next ? next.pdfPage : c.pdfPage;
    end = Math.max(c.pdfPage, Math.min(end, c.pdfPage + MAX - 1));
    out[topic][key] = { n: c.n, from: c.pdfPage, to: end };
  }
}
// Figures printed before their section heading.
out['cardiac-arrest'].algorithm = { n: '20.1', from: 663, to: 664 };
out['poisoning-approach'].main = { n: '19', from: 621, to: 626 };
out['opioid-withdrawal'].main = { n: '15.8.2', from: 544, to: 546 };
out['surgical-prophylaxis'].main = { n: '11', from: 406, to: 410 };
out['otitis-media'].main = { n: '17.4', from: 588, to: 589 };
out['paracetamol-overdose'].self = { n: '19', from: 625, to: 625 };
out['peak-flow-asthma-monitoring'].main = { n: 'A5', from: 849, to: 851 };
out['inhaler-spacer-devices'].main = { n: 'A6', from: 852, to: 855 };
out['cv-risk-assessment-tools'].main = { n: 'A7', from: 856, to: 860 };
out['statin-ics-comparative-doses'].main = { n: 'A8', from: 861, to: 862 };
const { newerRanges } = await import('./newer-chapters.mjs');
newerRanges(out, CITATIONS);
writeFileSync('guidelines/excerpt-ranges.json', JSON.stringify(out, null, 1));
console.log(Object.values(out).flatMap((o) => Object.values(o)).map((r) => r.to - r.from + 1).reduce((a, b) => a + b, 0), 'pages before de-duplication');
