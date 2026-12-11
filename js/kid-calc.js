// Calculators for children. Kept apart from the adult ones in calc.js so neither is shown for the other.
import { KID_DOSES, PEF } from '../data/kid-doses.js';

const num = (v) => (v === '' || v === null || v === undefined ? NaN : Number(v));
const pos = (...v) => v.every((x) => Number.isFinite(x) && x > 0);
const r1 = (x) => Math.round(x * 10) / 10;
const r2 = (x) => Math.round(x * 100) / 100;
const WEIGHT = ['kg', 'Weight', 'kg'];
const kidWeight = (kg) => pos(kg) && kg <= 80;

export const PAEDS_GROUP = 'Child calculators: Paediatric hospital STG';
export const DOSE_GROUP = 'Child dosing tables: Primary care STG';

export const bandFor = (table, kg) => table.rows.find((r) => (r.minInc ? kg >= r.min : kg > r.min) && (r.max === null || (r.maxEx ? kg < r.max : kg <= r.max)));

const rowText = (table, r) => {
  const forms = r.forms.map((f, i) => (f === '–' || f === '-' ? '' : `${table.forms[i]}: ${f}`)).filter(Boolean);
  return [`${r.band}: ${r.dose}`, ...forms, `Appendix IV page ${r.page}`].join('\n');
};

export const kidCalcs = {
  kidEmergency: { group: PAEDS_GROUP, title: 'Child resuscitation numbers', source: 'Paediatric STG 1.1, primary survey chart, page 1.4.',
    notes: ['Use a measured weight when you have one. The estimate and tube size are for 1 to 10 years; neonates usually take a 3 to 3.5 mm tube.', 'Diarrhoea with shock and malnutrition use smaller boluses (10 mL/kg, STG 2.2.4).'],
    fields: [['kg', 'Weight (if known)', 'kg'], ['age', 'Age', 'years']],
    run: ({ kg, age }) => {
      kg = num(kg); age = num(age);
      const byAge = pos(age) && age >= 1 && age <= 10;
      const w = pos(kg) ? kg : byAge ? age * 3 + 7 : NaN;
      if (!kidWeight(w)) return null;
      return [pos(kg) ? `Weight ${r1(w)} kg` : `Estimated weight ${r1(w)} kg`, byAge ? `ET tube ${r1(age / 4 + 4)} mm internal diameter` : '',
        `Fluid bolus ${Math.round(20 * w)} mL (20 mL/kg)`, `Adrenaline 1:10 000: ${r1(0.1 * w)} mL`, `Defibrillation ${Math.round(4 * w)} J`, `Dextrose 10%: ${Math.round(2 * w)} mL`].filter(Boolean).join('\n');
    } },
  kidAnaphylaxis: { group: PAEDS_GROUP, title: 'Child anaphylaxis adrenaline', source: 'Paediatric STG 1.1.3, page 1.5: adrenaline 1:1000 IM 0.01 mL/kg, maximum 0.5 mL.', fields: [WEIGHT],
    run: ({ kg }) => {
      kg = num(kg);
      if (!kidWeight(kg)) return null;
      return `${r2(Math.min(0.01 * kg, 0.5))} mL of 1:1000 (1 mg/mL) IM. Repeat every 5 minutes if needed`;
    } },
  kidAsthma: { group: PAEDS_GROUP, title: 'Child acute asthma doses', source: 'Paediatric STG 15.4.1 charts, pages 15.24 and 15.25. Ages 11 and under.', fields: [WEIGHT, ['age', 'Age', 'years']],
    notes: ['Magnesium only with a paediatrician and intensive care referral; under 6 years the chart limits it to children over 2.'],
    run: ({ kg, age }) => {
      kg = num(kg); age = num(age);
      if (!kidWeight(kg) || !Number.isFinite(age) || age < 0) return null;
      if (age >= 12) return '12 years and older: outside this chart';
      const max = age < 2 ? 20 : age < 6 ? 30 : 40;
      return [`Prednisone ${r1(Math.min(kg, max))} mg by mouth (max ${max} mg)`, `Cannot swallow: hydrocortisone ${Math.round(Math.min(4 * kg, 100))} mg 6 hourly`,
        age > 2 ? `Magnesium sulfate ${Math.round(Math.min(50 * kg, 2000))} mg in 20 mL saline over 20 minutes` : ''].filter(Boolean).join('\n');
    } },
  kidRehydration: { group: PAEDS_GROUP, title: 'Child diarrhoea fluids', source: 'Paediatric STG 2.2.4, section starting page 2.9.', fields: [WEIGHT],
    run: ({ kg }) => {
      kg = num(kg);
      if (!kidWeight(kg)) return null;
      return [`Shock: sodium chloride 0.9% ${Math.round(10 * kg)} mL over 20 minutes, reassess`, `Rehydrate: ORS ${Math.round(80 * kg)} mL over 4 hours (${Math.round(5 * kg)} mL every 15 minutes)`,
        `Nasogastric: ${Math.round(20 * kg)} mL/hour`, `No dehydration: ORS ${Math.round(10 * kg)} mL after each stool`].join('\n');
    } },
  kidBlood: { group: PAEDS_GROUP, title: 'Child blood product volumes', source: 'Paediatric STG chapter 3, page 3.1.', fields: [WEIGHT, ['rise', 'Haemoglobin rise wanted', 'g/dL']],
    run: ({ kg, rise }) => {
      kg = num(kg); rise = num(rise);
      if (!kidWeight(kg)) return null;
      return [pos(rise) ? `Packed cells ${Math.round(4 * kg * rise)} mL` : 'Packed cells: enter the haemoglobin rise', `Platelets: order ${Math.round(5 * kg)}–${Math.round(10 * kg)} mL, give the whole pack`,
        `Plasma ${Math.round(15 * kg)} mL`, `Cryoprecipitate ${r1(kg / 10)} units`].join('\n');
    } },
  kidPef: { group: PAEDS_GROUP, title: 'Child predicted peak flow', source: 'Paediatric STG Annexure 2, pages A2.1 and A2.2. The African column is based on African American data.',
    fields: [['cm', 'Height', 'cm'], ['sex', 'Sex', '', [['m', 'Boy'], ['f', 'Girl']]], ['ref', 'Reference', '', [['a', 'African'], ['c', 'Caucasian']]]],
    run: ({ cm, sex, ref }) => {
      cm = Math.round(num(cm));
      if (!pos(cm) || !['m', 'f'].includes(sex) || !['a', 'c'].includes(ref)) return null;
      if (!PEF[cm]) return 'Height outside the table (100–180 cm)';
      const v = PEF[cm][(ref === 'a' ? 2 : 0) + (sex === 'f' ? 1 : 0)];
      return `Predicted ${v} L/min. 80% = ${Math.round(0.8 * v)} L/min`;
    } },
  kidPefVariability: { group: PAEDS_GROUP, title: 'Child peak flow variability (one day)', source: 'Paediatric STG Annexure 2, page A2.3: (highest − lowest) ÷ mean × 100, averaged over two weeks.',
    notes: ['Annexure 2 uses over 12% in children; the chronic asthma chart on page 15.37 prints over 10% for 6 to 11 years.'],
    fields: [['a', 'Reading 1', 'L/min'], ['b', 'Reading 2', 'L/min'], ['c', 'Reading 3', 'L/min'], ['d', 'Reading 4', 'L/min']],
    run: ({ a, b, c, d }) => {
      const v = [a, b, c, d].map(num);
      if (!pos(...v)) return null;
      return `${r1(((Math.max(...v) - Math.min(...v)) / (v.reduce((x, y) => x + y) / 4)) * 100)}% for this day`;
    } },
  kidMaturity: { group: PAEDS_GROUP, title: 'Newborn maturity score to weeks', source: 'Paediatric STG chapter 19, Ballard assessment, page 19.1.', fields: [['score', 'Total score (−10 to 50)', '']],
    run: ({ score }) => {
      score = num(score);
      if (!Number.isFinite(score)) return null;
      if (score < -10 || score > 50) return 'Score is from −10 to 50';
      const lo = Math.floor(score / 5) * 5;
      const weeks = (s) => 24 + (s / 5) * 2;
      return lo === score ? `${weeks(score)} weeks` : `Between ${weeks(lo)} and ${weeks(lo + 5)} weeks`;
    } },
  kidDose: { group: DOSE_GROUP, title: 'Child dose by weight', source: 'Primary care STG, Appendix IV Standard Paediatric Dosing Tables, 18 August 2026. These are primary care regimens, not hospital ones.',
    notes: ['Check the indication, the route and the maximum before prescribing. Hospital doses may differ.'],
    fields: [['drug', 'Medicine', '', KID_DOSES.map((t) => [t.id, t.drug])], WEIGHT],
    link: ['excerpts/dosing/appendix-4.pdf', 'Open the original tables (PDF)'],
    run: ({ drug, kg }) => {
      const t = KID_DOSES.find((x) => x.id === drug);
      if (!t) return null;
      const head = `${t.drug} (${t.use})\n${t.regimen}`;
      const extra = t.note ? `\n${t.note}` : '';
      if (t.by === 'age') return `${head}\n${t.rows.map((r) => `${r.band}: ${r.dose} (${r.forms.filter((f) => f !== '–').join(' or ')})`).join('\n')}\nAppendix IV page ${t.rows[0].page}`;
      kg = num(kg);
      if (!kidWeight(kg)) return null;
      const row = bandFor(t, kg);
      if (!row) return `${head}\nNo band for ${r2(kg)} kg in this table. Open the original page ${t.rows[0].page}${extra}`;
      return `${head}\n${rowText(t, row)}${extra}`;
    } },
};
