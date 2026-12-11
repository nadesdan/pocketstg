// CAUTION boxes quoted word for word from the STG, with the printed page.
// Only boxed cautions found in the topic excerpts; not a full list of contraindications.
const GTN = {
  text: 'Glyceryl trinitrate IV formulation must be diluted before infusion.',
  detail: { label: 'How to dilute and set the rate (STG table)', images: ['excerpts/gtn-steps.png', 'excerpts/gtn-table.png'], from: 'STG pp. 3.7–3.8, Table 3.3' },
};
export const CAUTIONS = {
  'acute-heart-failure': [
    { text: 'Do not use morphine for pulmonary oedema, as there is observational data providing a signal of harm.', page: '20.18' },
    { ...GTN, page: '20.16' },
  ],
  'chest-pain-acs': [
    { text: 'Do not administer oxygen if the patient is not hypoxic as evidence indicates that liberal oxygen therapy does not improve patient-important outcomes and may actually increase mortality.', page: '3.4' },
    { ...GTN, page: '3.7' },
  ],
  'acute-wheeze': [{ text: 'Avoid sedation of any kind.', page: '16.4' }],
  'atrial-fibrillation': [{ text: 'Warfarin use requires regular INR monitoring and dose adjustment according to measured INR.', page: '3.21' }],
  'pyelonephritis': [{ text: 'Concomitant use of fluoroquinolones with ACE-inhibitor/angiotensin receptor blocker is contraindicated in moderate to severe renal impairment (eGFR ≤ 30 ml/min/1.73m2) and in the elderly. Assess renal function before initiating treatment and monitor during treatment.', page: '7.21' }],
};
