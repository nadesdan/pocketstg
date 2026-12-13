// Regenerates sw.js with the precache list and a content-hash version. Run after any file change.
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

const walk = (d) => readdirSync(d).flatMap((n) => {
  const p = join(d, n);
  return statSync(p).isDirectory() ? walk(p) : [p.split(String.fromCharCode(92)).join('/')];
});
const files = ['index.html', 'app.js', 'styles.css', 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', ...walk('js'), ...walk('data').filter((f) => !f.includes('-src/')), ...walk('excerpts').filter((f) => f.endsWith('.png'))].sort();
const h = createHash('sha1');
for (const f of files) h.update(f).update(readFileSync(f));
const version = h.digest('hex').slice(0, 10);
// Excerpts are cached when opened; their cache is renamed when any of them changes, so old pages are not kept.
const x = createHash('sha1');
for (const f of walk('excerpts').sort()) x.update(f).update(readFileSync(f));
const excerpts = x.digest('hex').slice(0, 10);
const src = readFileSync('tools/sw.template.js', 'utf8').replace('__VERSION__', version).replace('__EXCERPTS__', excerpts).replace('__FILES__', JSON.stringify(['./', ...files], null, 1));
writeFileSync('sw.js', src);
console.log(`sw.js: ${files.length} files, v${version}`);
