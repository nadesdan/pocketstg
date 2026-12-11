"""Prints a compact slice of a paediatric chapter dump. Run: python -P tools/read-paeds.py <chapter> <start> <length>"""
import re
import sys

t = open(f'guidelines/paeds/ch{sys.argv[1]}.txt', encoding='utf-8').read().split('\nReferences:')[0]
t = re.sub(r'(?m)^(CHAPTER \d+.*|Paed Hosp Chp.*|\s*LoE:\s?\S+|[A-Z]\d\d(\.\d[\d\-/A-Z+.]*)?)$\n?', '', t)
t = re.sub(r'(?m)^(=p\d+ \S+)\n([A-Z ,&/\-]+)\n', r'\1\n', t)
t = re.sub(r'(?m)^([»•>\uf0b7\uf0a7\uf0d8]|o)\n', '- ', t)
t = re.sub(r'(?<![.:;])\n(?![=\-])(?=[a-z(0-9])', ' ', t)
t = re.sub(r'[ \t]+', ' ', re.sub(r' ?LoE:\s?[IVXivx]+[a-z]*\d*', '', t))
a, n = int(sys.argv[2]), int(sys.argv[3])
sys.stdout.buffer.write(t[a:a + n].encode())
print(f'\nLEN {len(t)}')
