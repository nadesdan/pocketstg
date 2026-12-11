"""Indexes the paediatric guideline sections and dumps each chapter's text for authoring.

Writes guidelines/paeds/index.json and guidelines/paeds/chN.txt.
Run: python -P tools/index-paeds.py
"""
import json
import re

import pymupdf

NEWER = {1: 'ch1.pdf', 8: 'ch8.pdf', 10: 'ch10.pdf', 14: 'ch14.pdf', 15: 'ch15.pdf'}
HEAD = re.compile(r'^(\d{1,2}(?:\.\d{1,2})+)\.?(?:\s+(.*))?$')
CHAPTER = re.compile(r'CHAPTER\s+(\d{1,2})\b')


def upper_title(s):
    letters = [c for c in s if c.isalpha()]
    return len(letters) >= 3 and sum(c.isupper() for c in letters) / len(letters) > 0.85


def pages(name):
    """(chapter, pdf page, printed page, lines) for every page that belongs to a guideline chapter."""
    d = pymupdf.open(f'guidelines/paeds/{name}')
    last = None
    for i, page in enumerate(d, 1):
        if name == 'paeds.pdf' and i < 38:
            continue
        lines = [x.strip() for x in page.get_text().split('\n') if x.strip()]
        if sum('.....' in x for x in lines) > 3:  # contents page
            continue
        head = ' '.join(lines[:6])
        m = CHAPTER.search(head)
        # Some pages have no running header: keep them if their page label continues the chapter.
        if not m and not (last and any(re.fullmatch(rf'{last}\.\d+', x) for x in lines[:8] + lines[-4:])):
            continue
        ch = last = int(m[1]) if m else last
        label = next((x for x in lines[:8] if re.fullmatch(rf'{ch}\.\d+', x)), None) or next(
            (x for x in lines[-4:] if re.fullmatch(rf'{ch}\.\d+', x)), None)
        yield ch, i, label, lines


index, dumps = [], {}
sources = [('paeds.pdf', None)] + [(f, ch) for ch, f in NEWER.items()]
for name, only in sources:
    seen = set()
    for ch, pdf_page, label, lines in pages(name):
        if (only is None and ch in NEWER) or (only is not None and ch != only) or not 1 <= ch <= 25:
            continue
        dumps.setdefault(ch, []).append(f'=p{pdf_page} {label}\n' + '\n'.join(x for x in lines if x != label))
        for k, line in enumerate(lines):
            m = HEAD.match(line)
            if not m or line == label or not m[1].startswith(f'{ch}.'):
                continue
            title = (m[2] or '').strip() or (lines[k + 1] if k + 1 < len(lines) else '')
            if not upper_title(title) or m[1] in seen:
                continue
            nxt = lines[k + 1 + (0 if m[2] else 1)] if k + 2 < len(lines) else ''
            if upper_title(nxt) and not HEAD.match(nxt) and not re.match(r'[A-Z]\d\d', nxt) and nxt not in (
                    'DESCRIPTION', 'DIAGNOSTIC CRITERIA', 'GENERAL AND SUPPORTIVE MEASURES', 'MEDICINE TREATMENT') and title.endswith(('/', ',', 'AND', 'OF', 'IN', '-', '–', 'WITH', 'THE')):
                title += ' ' + nxt
            seen.add(m[1])
            index.append({'n': m[1], 'title': title.rstrip(' /,'), 'file': name, 'pdfPage': pdf_page, 'page': label})

for ch in dumps:
    if not any(int(s['n'].split('.')[0]) == ch for s in index):  # chapter with no numbered headings
        first = dumps[ch][0].split('\n')[0].split()
        index.append({'n': f'{ch}.1', 'title': 'SURGICAL ANTIBIOTIC PROPHYLAXIS' if ch == 11 else f'CHAPTER {ch}', 'file': 'paeds.pdf', 'pdfPage': int(first[0][2:]), 'page': first[1]})
# Chapter 3 opens with a blood product dosing page that has no section number.
index.append({'n': '3.0', 'title': 'BLOOD PRODUCTS: DOSING, VOLUMES AND STORAGE', 'file': 'paeds.pdf', 'pdfPage': 120, 'page': '3.1'})
# Section 9.1.3 is too long for one excerpt: give its dosing charts and side effects their own entries.
for n, title, page_no, label in (('9.1.3.1', 'ANTIRETROVIRAL DOSING CHARTS', 361, '9.26'), ('9.1.3.2', 'ANTIRETROVIRAL SIDE EFFECTS AND CHANGES', 368, '9.33')):
    index.append({'n': n, 'title': title, 'file': 'paeds.pdf', 'pdfPage': page_no, 'page': label})
index.sort(key=lambda s: (int(s['n'].split('.')[0]), s['pdfPage']))
json.dump(index, open('guidelines/paeds/index.json', 'w', encoding='utf-8'), indent=1, ensure_ascii=False)
for ch, parts in dumps.items():
    open(f'guidelines/paeds/ch{ch}.txt', 'w', encoding='utf-8').write('\n'.join(parts))
for ch in range(1, 26):
    n = [s for s in index if int(s['n'].split('.')[0]) == ch]
    size = len('\n'.join(dumps.get(ch, [])))
    print(f'ch{ch}: {len(dumps.get(ch, []))} pages, {len(n)} sections, {size // 1000}k chars, {sum(1 for s in n if not s["page"])} no label')
