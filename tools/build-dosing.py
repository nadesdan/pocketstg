"""Cut the weight-band dosing tables out of the guideline PDFs.

Writes data/kid-doses.js. Cells are read character by character in reading order, because
plain table extraction moves decimal points. Run: python -P tools/build-dosing.py
"""
import json, re, shutil, os
import pymupdf

APP4 = 'guidelines/paeds/annex/app4.pdf'
APP4_URL = 'https://www.health.gov.za/wp-content/uploads/2026/08/Appendix-IV-Standard-Paediatric-Dosing-Tables-2025-9-Review-18-August-2026.pdf'


def tables(path, pages):
    out = []
    d = pymupdf.open(path)
    for i in pages:
        p = d[i]
        chars = [c for b in p.get_text('rawdict')['blocks'] for l in b.get('lines', []) for s in l['spans'] for c in s['chars']]
        for t in p.find_tables().tables:
            rows = []
            for row in t.rows:
                cells = []
                for cell in row.cells:
                    if cell is None:
                        continue
                    r = pymupdf.Rect(cell)
                    lines = {}
                    for c in chars:
                        if r.contains(pymupdf.Point((c['bbox'][0] + c['bbox'][2]) / 2, (c['bbox'][1] + c['bbox'][3]) / 2)):
                            y = c['origin'][1]
                            lines.setdefault(next((q for q in lines if abs(q - y) < 4), y), []).append(c)
                    text = ' '.join(''.join(c['c'] for c in sorted(v, key=lambda c: c['origin'][0])) for _, v in sorted(lines.items()))
                    cells.append(' '.join(text.split()).replace('˃', '>'))
                rows.append(cells)
            out.append((i + 1, rows))
    return out


def is_band(cells):
    return len(cells) >= 3 and bool(re.match(r'^[<>≥]?\s*\d', cells[0])) and bool(re.search(r'kg|year|^>\d+$', cells[0])) and bool(re.search(r'\d', cells[1]))


def band(label):
    nums = [float(x) for x in re.findall(r'\d+(?:\.\d+)?', label)]
    if label.startswith('>'):
        return {'min': nums[0], 'minInc': False, 'max': nums[1] if len(nums) > 1 else None}
    if label.startswith('<'):
        return {'min': 0, 'minInc': False, 'max': nums[0], 'maxEx': True}
    return {'min': nums[0], 'minInc': True, 'max': nums[1] if len(nums) > 1 else None}


# id, drug, use, regimen as printed, extracted table numbers, formulation headings, has age column
S = [
    ('aciclovir', 'Aciclovir oral', 'Herpes simplex', '250 mg/m² 8 hourly for 7 days', [0], ['Suspension 200 mg/5 mL', 'Tablet 200 mg', 'Tablet 400 mg']),
    ('charcoal', 'Activated charcoal', 'Poisoning', '1 g/kg as a slurry in water', [1], []),
    ('amoxicillin', 'Amoxicillin oral', 'Pneumonia, otitis media, SAM, measles', '45 mg/kg/dose 12 hourly for 5 days', [2, 3], ['Syrup 125 mg/5 mL', 'Syrup 250 mg/5 mL', 'Capsule 250 mg', 'Capsule 500 mg']),
    ('amox-clav', 'Amoxicillin/clavulanic acid oral (14:1)', 'UTI, otitis media, bites', '45 mg/kg/dose of amoxicillin 12 hourly; duration per condition', [4], ['600/42.9 mg per 5 mL', '875/125 mg capsule']),
    ('atropine', 'Atropine IV', 'Bradycardia, poisoning', '0.05 mg/kg/dose', [5], ['0.5 mg/mL', '1 mg/mL']),
    ('azithromycin', 'Azithromycin oral', 'Listed infections (penicillin allergy and others)', '10 mg/kg daily for 3 days', [6], ['Suspension 200 mg/5 mL', 'Tablet 250 mg', 'Tablet 500 mg']),
    ('ceftriaxone-80', 'Ceftriaxone IM, 80 mg/kg', 'UTI, severe pneumonia, fever, septic arthritis, SAM, shock', '80 mg/kg once, immediately', [7], ['250 mg in 2 mL', '500 mg in 2 mL', '1 g in 3.5 mL']),
    ('ceftriaxone-100', 'Ceftriaxone IM/IV, 100 mg/kg', 'Meningitis, dysentery, diarrhoea with listed signs', '100 mg/kg once, immediately', [8], ['250 mg in 2 mL', '500 mg in 2 mL', '1 g in 3.5 mL']),
    ('cefalexin', 'Cefalexin oral', 'Skin infection', '25 mg/kg/dose 12 hourly for 5 days', [9], ['Syrup 125 mg/5 mL', 'Syrup 250 mg/5 mL', 'Capsule 250 mg', 'Capsule 500 mg']),
    ('cetirizine', 'Cetirizine oral (by age)', 'Itch, allergy', 'once daily, by age not weight', [10], ['Syrup 1 mg/mL', 'Tablet 10 mg']),
    ('chlorphenamine', 'Chlorphenamine oral', 'Itch, allergy', '0.1 mg/kg/dose 6–8 hourly (12 hourly in the youngest band)', [11], ['Syrup 2 mg/5 mL', 'Tablet 4 mg']),
    ('cipro-cholera', 'Ciprofloxacin oral, cholera', 'Cholera', '20 mg/kg single dose', [12, 13], ['Suspension 250 mg/5 mL', 'Tablet 250 mg', 'Tablet 500 mg']),
    ('cipro-dysentery', 'Ciprofloxacin oral, dysentery', 'Bacillary dysentery', '15 mg/kg/dose 12 hourly for 3 days', [14], ['Suspension 250 mg/5 mL', 'Tablet 250 mg', 'Tablet 500 mg']),
    ('clarithromycin', 'Clarithromycin oral', 'Listed infections', '7.5 mg/kg/dose 12 hourly for 5 days', [15], ['Suspension 125 mg/5 mL (mL)', 'Suspension 250 mg/5 mL (mL)', 'Tablet 250 mg']),
    ('cotrimoxazole', 'Cotrimoxazole prophylaxis', 'HIV-exposed and HIV-infected children', 'once daily', [16], ['Suspension 200/40 mg per 5 mL', 'Tablet 400/80 mg', 'Tablet 800/160 mg']),
    ('diazepam', 'Diazepam rectal', 'Convulsions', '0.5 mg/kg single dose', [17], ['Ampoule 10 mg/2 mL']),
    ('adrenaline', 'Adrenaline 1:1000 IM', 'Anaphylaxis, angioedema', '0.01 mL/kg single dose', [18], ['1 mg/mL']),
    ('flucloxacillin', 'Flucloxacillin oral', 'Skin infection', '12–25 mg/kg/dose 6 hourly for 5 days', [19], ['Syrup 125 mg/5 mL', 'Capsule 250 mg']),
    ('fluconazole', 'Fluconazole oral', 'Tinea capitis, oesophageal candida', '6 mg/kg once daily', [20, 21], ['Suspension 50 mg/5 mL', 'Capsule 50 mg', 'Capsule 200 mg']),
    ('furosemide', 'Furosemide IV', 'Heart failure, kidney disease, pulmonary oedema', '1 mg/kg over 5 minutes', [22], ['10 mg/mL']),
    ('hydrocortisone-anaphylaxis', 'Hydrocortisone IM/IV, anaphylaxis', 'Anaphylaxis', '5 mg/kg immediately', [23], ['100 mg/2 mL']),
    ('hydrocortisone-asthma', 'Hydrocortisone IM/IV, asthma', 'Acute asthma', '4 mg/kg (max 100 mg) immediately', ['24a'], ['100 mg/2 mL']),
    ('ibuprofen', 'Ibuprofen oral', 'Pain', '5–10 mg/kg/dose 8 hourly with food', ['24b', 25], ['Syrup 100 mg/5 mL', 'Tablet 200 mg']),
    ('lactulose', 'Lactulose oral', 'Constipation', '0.5 mL/kg once daily', [26], ['Syrup 3.3 g/5 mL']),
    ('metronidazole', 'Metronidazole oral', 'Dental abscess, bites', '7.5 mg/kg/dose 8 hourly for 5 days', [27], ['Suspension 200 mg/5 mL', 'Tablet 200 mg', 'Tablet 400 mg']),
    ('midazolam', 'Midazolam buccal', 'Convulsions', '0.5 mg/kg/dose', [28], ['5 mg/mL injection, given buccally']),
    ('morphine', 'Morphine oral', 'Severe pain, breathlessness (before referral)', 'under 1 month 0.05 mg/kg 6 hourly; 1–11 months 0.1 mg/kg; over 12 months 0.2–0.4 mg/kg 4–6 hourly', [29], ['Syrup 1 mg/mL', 'Tablet 10 mg']),
    ('paracetamol', 'Paracetamol oral', 'Fever, pain', '10–15 mg/kg/dose 6 hourly when required', [30], ['Syrup 120 mg/5 mL', 'Tablet 500 mg']),
    ('phenobarbital', 'Phenobarbital by nasogastric tube', 'Seizures', '20 mg/kg single dose', [31], ['Tablet 30 mg']),
    ('praziquantel', 'Praziquantel oral', 'Schistosomiasis', '40 mg/kg single dose', [32], ['Tablet 600 mg']),
    ('promethazine', 'Promethazine IM/slow IV', 'Anaphylaxis, over 2 years', '0.25 mg/kg', [33], ['25 mg/mL', '50 mg/2 mL']),
]

# Annexure A, antiretroviral chart (pages 11-16). Merged cells, so typed from the page images.
W = ['3–5.9', '6–9.9', '10–13.9', '14–19.9', '20–24.9', '25–29.9', '30–39.9', '≥40']
PAGE_A = [11, 11, 11, 12, 12, 12, 12, 12]
PAGE_B = [14, 14, 14, 14, 15, 15, 15, 16]
ABC_FDC = '1 x ABC/3TC 600/300 mg tab daily OR ABC/3TC/DTG FDC (600/300/50 mg) if eligible, daily'
DTG_BIG = '1 x 50 mg FC tab daily OR FDC TLD if eligible daily OR FDC ABC/3TC/DTG if eligible daily'
DTGR_BIG = '1 x 50 mg FC tab 12 hourly OR FDC TLD if eligible daily + 50 mg DTG FC tab 12 hours later OR FDC ABC/3TC/DTG if eligible daily + 50 mg DTG FC tab 12 hours later'
LPV_BIG = '5 mL 12 hourly OR 10 capsules 12 hourly OR 4 x 100/25 mg paed tabs 12 hourly OR 2 x 200/50 mg adult tabs 12 hourly'
ATV_S = 'ATV 1 x 200 mg cap daily PLUS RTV 1 x 100 mg tab or 100 mg oral powder (1 packet) daily'
ATV_L = '1 x ATV/RTV 300/100 mg FDC daily OR ATV 2 x 150 mg caps daily PLUS RTV 1 x 100 mg tab or 100 mg oral powder (1 packet) daily'
AZT_L = '1 x 300 mg tab 12 hourly OR 1 x AZT/3TC 300/150 mg tab 12 hourly'
BOOST = 'LPV/RTV standard dose PLUS oral RTV powder'
ARV = [
    ('abc', 'Abacavir (ABC)', '8 mg/kg twice daily, or 16 mg/kg once daily if 10 kg or more', PAGE_A, [
        '3 mL 12 hourly OR 1 x 60 mg tab 12 hourly', '4 mL 12 hourly OR 1.5 x 60 mg tabs 12 hourly', '4 x 60 mg tabs daily OR 12 mL daily',
        '5 x 60 mg tabs daily OR 1 x 300 mg tab daily', '1 x 300 mg tab PLUS 1 x 60 mg tab daily OR 6 x 60 mg tabs daily'] + ['2 x 300 mg tabs daily'] * 3),
    ('3tc', 'Lamivudine (3TC)', '4 mg/kg twice daily, or 8 mg/kg once daily if 10 kg or more', PAGE_A, [
        '3 mL 12 hourly', '4 mL 12 hourly', '12 mL daily', '1 x 150 mg tab daily'] + ['2 x 150 mg tabs daily'] * 4),
    ('abc-3tc', 'Abacavir + lamivudine', 'as for the individual medicines, once daily', PAGE_A, [
        '1 x 120/60 mg tab daily', '1.5 x 120/60 mg tabs daily', '2 x 120/60 mg tabs daily', '2.5 x 120/60 mg tabs daily'] + [ABC_FDC] * 4),
    ('dtg', 'Dolutegravir (DTG)', 'by weight band, once daily; dispersible and film-coated tablets are not bioequivalent', PAGE_A, [
        '0.5 x 10 mg DT daily', '1.5 x 10 mg DT daily', '2 x 10 mg DT daily', '2.5 x 10 mg DT daily',
        '3 x 10 mg DT daily OR 1 x 50 mg FC tab daily', '1 x 50 mg tab daily OR FDC ABC/3TC/DTG 600/300/50 mg tab daily', DTG_BIG, DTG_BIG]),
    ('dtg-rif', 'Dolutegravir when on rifampicin', 'by weight band, twice daily; dispersible and film-coated tablets are not bioequivalent', PAGE_A, [
        '0.5 x 10 mg DT 12 hourly', '1.5 x 10 mg DT 12 hourly', '2 x 10 mg DT 12 hourly', '2.5 x 10 mg DT 12 hourly',
        '3 x 10 mg DT 12 hourly OR 1 x 50 mg FC tab 12 hourly', '1 x 50 mg tab 12 hourly OR FDC ABC/3TC/DTG 600/300/50 mg tab 12 hourly', DTGR_BIG, DTGR_BIG]),
    ('lpv', 'Lopinavir/ritonavir (LPV/RTV)', '300/75 mg/m²/dose twice daily; tablets must be swallowed whole; capsules (pellets) not recommended under 6 months', PAGE_B, [
        '1 mL 12 hourly OR 2 capsules 12 hourly', '1.5 mL 12 hourly OR 3 capsules 12 hourly',
        '2 mL 12 hourly OR 4 capsules 12 hourly OR 2 x 100/25 mg paed tabs in the morning PLUS 1 x 100/25 mg paed tab at night',
        '2.5 mL 12 hourly OR 5 capsules 12 hourly OR 2 x 100/25 mg paed tabs 12 hourly OR 1 x 200/50 mg adult tab 12 hourly',
        '3 mL 12 hourly OR 6 capsules 12 hourly OR 2 x 100/25 mg paed tabs 12 hourly OR 1 x 200/50 mg adult tab 12 hourly',
        '3.5 mL 12 hourly OR 7 capsules 12 hourly OR 3 x 100/25 mg paed tabs 12 hourly OR 1 x 200/50 mg adult tab 12 hourly PLUS 1 x 100/25 mg paed tab 12 hourly',
        LPV_BIG, LPV_BIG]),
    ('abc-3tc-lpv', 'Abacavir + lamivudine + lopinavir/ritonavir 4-in-1', 'capsules 30/15/40/10 mg, twice daily; on rifampicin add ritonavir powder', PAGE_B, [
        f'{n} capsules 12 hourly' for n in (2, 3, 4, 5, 6)] + ['Not recommended'] * 3),
    ('lpv-boost', 'LPV/RTV on rifampicin: add ritonavir', 'option 1, during rifampicin and for 2 weeks after', PAGE_B, [
        f'{BOOST} {mg} mg 12 hourly' for mg in (100, 100, 200, 200)] + ['No dose printed for this band: see the chart'] + [f'{BOOST} 300 mg 12 hourly'] * 3),
    ('lpv-double', 'LPV/RTV on rifampicin: double-dose tablets', 'option 2, only if able to swallow tablets whole; during rifampicin and for 2 weeks after', PAGE_B, [
        'Do not use double-dose LPV/RTV tabs', 'Do not use double-dose LPV/RTV tabs', '3 x 100/25 mg tabs 12 hourly',
        '4 x 100/25 mg paed tabs 12 hourly OR 2 x 200/50 mg adult tabs 12 hourly', 'No dose printed for this band: see the chart',
        '6 x 100/25 mg paed tabs 12 hourly OR 3 x 200/50 mg adult tabs 12 hourly'] + ['8 x 100/25 mg paed tabs 12 hourly OR 4 x 200/50 mg adult tabs 12 hourly'] * 2),
    ('atv', 'Atazanavir + ritonavir', 'by weight band, once daily; RTV and combined tablets must be swallowed whole', PAGE_B, [
        'Not recommended', 'Not recommended', ATV_S, ATV_S, 'No dose printed for this band: see the chart', ATV_L, ATV_L, ATV_L]),
    ('efv', 'Efavirenz (EFV)', 'by weight band, once daily; tablets must be swallowed whole', PAGE_B, [
        'Not recommended', 'Not recommended', '1 x 200 mg cap/tab at night', '1 x 200 mg cap/tab + 2 x 50 mg caps/tabs at night',
        'No dose printed for this band: see the chart', '2 x 200 mg caps/tabs at night', '2 x 200 mg caps/tabs at night',
        '2 x 200 mg caps/tabs at night OR FDC TEE if eligible, daily']),
    ('azt', 'Zidovudine (AZT)', '180–240 mg/m²/dose twice daily', PAGE_B, [
        '6 mL 12 hourly', '9 mL 12 hourly', '12 mL 12 hourly OR 1 x 100 mg tab 12 hourly',
        '2 x 100 mg tabs in the morning PLUS 1 x 100 mg tab at night OR 15 mL 12 hourly',
        '2 x 100 mg tabs 12 hourly OR 20 mL 12 hourly', AZT_L, AZT_L, AZT_L]),
]

raw = tables(APP4, range(10))
by = {i: t for i, t in enumerate(raw)}
page24, rows24 = by[24]
cut = next(i for i, r in enumerate(rows24) if r and r[0].startswith('IBUPROFEN'))
compact = lambda rows: [[c for c in r if c] for r in rows]
by['24a'] = (page24, compact(rows24[:cut]))
ibu = compact(rows24[cut:])
# the two ibuprofen rows at the foot of that page have both formulations in one cell
by['24b'] = (page24, [[r[0], r[1], r[2].rsplit(' ', 1)[0], r[2].rsplit(' ', 1)[1], r[3]] if is_band(r) else r for r in ibu])

out, problems = [], []
for tid, drug, use, regimen, nums, forms in S:
    rows = []
    for n in nums:
        page, trows = by[n]
        for cells in trows:
            if tid == 'cetirizine':
                if len(cells) == 4 and re.search('years', cells[0]):
                    rows.append({'band': cells[0], 'dose': cells[1], 'forms': cells[2:], 'age': '', 'page': page})
                continue
            if tid == 'amox-clav':
                cells = [cells[0], cells[1], f'{cells[2]} {cells[3]}', *cells[4:]] if len(cells) == 6 else cells
            if not is_band(cells):
                continue
            nf = len(forms)
            if tid == 'charcoal':
                dose, f, age = cells[1], [], cells[2]
            elif tid == 'lactulose':
                dose, f, age = cells[1], [cells[1]], cells[2]
            elif tid == 'cotrimoxazole':
                dose, f, age = cells[1], cells[2:], ''
            else:
                dose, f, age = cells[1], cells[2:2 + nf], cells[-1]
            if len(f) != nf:
                problems.append(f'{tid}: {cells}')
            rows.append({'band': cells[0], 'dose': dose, 'forms': [x or '–' for x in f], 'age': age, 'page': page, **band(cells[0])})
    if not rows:
        problems.append(f'{tid}: no rows')
    out.append({'id': tid, 'drug': drug, 'use': use, 'regimen': regimen, 'forms': forms, 'rows': rows,
                'by': 'age' if tid == 'cetirizine' else 'weight', 'guide': 'phc',
                'source': 'Primary care STG, Appendix IV Standard Paediatric Dosing Tables (18 August 2026)', 'url': APP4_URL, 'file': 'excerpts/dosing/appendix-4.pdf'})

assert not problems, '\n'.join(problems)
for aid, drug, regimen, pages, doses in ARV:
    assert len(doses) == len(W), aid
    rows = []
    for label, dose, page in zip(W, doses, pages):
        nums = [float(x) for x in re.findall(r'\d+(?:\.\d+)?', label)]
        rows.append({'band': f'{label} kg', 'dose': dose, 'forms': [], 'age': '', 'page': page,
                     'min': nums[0], 'minInc': True, 'max': round(nums[1] + 0.1, 1) if len(nums) > 1 else None, 'maxEx': True})
    out.append({'id': f'arv-{aid}', 'drug': drug, 'use': 'HIV in children', 'regimen': regimen, 'forms': [], 'rows': rows, 'by': 'weight', 'guide': 'phc',
                'note': 'Consult a clinician experienced in paediatric ARV prescribing for neonates (under 28 days) and infants under 3 kg.',
                'source': 'Primary care STG, Appendix IV Annexure A, antiretroviral drug dosing chart for children (18 August 2026)',
                'url': APP4_URL, 'file': 'excerpts/dosing/appendix-4.pdf'})

for t in out:
    if t['id'] == 'cotrimoxazole':  # bands read "3 to 5.9": 5.95 kg belongs to this band, 6 kg to the next
        for r in t['rows']:
            if r['max']:
                r['max'], r['maxEx'] = round(r['max'] + 0.1, 1), True
    for r in t['rows']:  # no weight may fall in two bands
        if r.get('max'):
            mid = (r['min'] + r['max']) / 2
            assert sum(1 for x in t['rows'] if x['min'] < mid and (x['max'] is None or mid < x['max'])) == 1, (t['id'], r['band'])

# Peak flow reference values, Annexure 2: height, then Caucasian male/female, African male/female.
words = ' '.join(pymupdf.open('guidelines/paeds/annex/annex2.pdf')[i].get_text() for i in (0, 1)).split()
nums = [int(w) for w in words if re.fullmatch(r'\d{3}', w)]
pef, i = {}, nums.index(100)
for cm in range(100, 181):
    i = nums.index(cm, i) if nums[i] != cm else i
    pef[cm] = nums[i + 1:i + 5]
    i += 5
assert pef[100] == [127, 142, 120, 126] and pef[141] == [332, 320, 328, 317] and pef[180] == [657, 571, 670, 610]
os.makedirs('excerpts/dosing', exist_ok=True)
shutil.copyfile(APP4, 'excerpts/dosing/appendix-4.pdf')
open('data/kid-doses.js', 'w', encoding='utf-8', newline='\n').write(
    '// GENERATED by tools/build-dosing.py. Do not edit.\nexport const KID_DOSES = ' + json.dumps(out, ensure_ascii=False, indent=1) + ';\n'
    + 'export const PEF = ' + json.dumps(pef) + ';\n')
print(len(out), 'tables,', sum(len(t['rows']) for t in out), 'rows')
for t in out:
    m = re.match(r'(\d+(?:\.\d+)?)(?:–(\d+(?:\.\d+)?))? mg/kg', t['regimen'])
    if not m:
        continue
    lo, hi = float(m[1]), float(m[2] or m[1])
    for r in t['rows']:
        d = re.match(r'([\d ]+(?:\.\d+)?) ?mg', r['dose'])
        if d and r.get('max'):
            mg = float(d[1].replace(' ', ''))
            low, high = mg / r['max'], mg / max(r['min'], 0.1)
            if high < lo * 0.8 or low > hi * 1.2:
                print('CHECK', t['id'], r['band'], r['dose'], f'= {low:.2f}-{high:.2f} mg/kg vs {t["regimen"]}')
