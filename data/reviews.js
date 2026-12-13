// Four separate facts per topic. A source check by AI is not clinical review, and nothing here is approved.
const AI = 'AI source check (not clinical review)';
const checked = (date, scope, open) => ({ status: 'source-checked', sourceChecked: { date, by: AI, scope }, clinicalReview: null, localApproval: null, reviewDue: null, open });
export const DRAFT = { status: 'draft', sourceChecked: null, clinicalReview: null, localApproval: null, reviewDue: null, open: '' };
export const REVIEWS = {
  'paed-burns': checked('2026-12-13', 'fluids, timing, urine output, stopping and major-burn criteria against Paediatric STG pages 1.22 to 1.27', 'The source starts IV fluid above 10% but its worked example uses exactly 10%.'),
  'phc-hypertension': checked('2026-12-13', 'stepwise medicines, spironolactone precautions and monitoring against PHC STG pages 4.15 to 4.21', ''),
  'diabetic-ketoacidosis': checked('2026-12-13', 'fluids, potassium, insulin, monitoring and endpoints against Adult STG pages 8.14 to 8.17', 'The source does not say whether to delay insulin when potassium is below 3.5 mmol/L, and gives both 24 and 48 hours for replacing the deficit.'),
};
// Adult emergencies, compared step by step with the text of their cited sections.
for (const id of ['chest-pain-acs', 'acute-wheeze', 'acute-heart-failure', 'anaphylaxis', 'sepsis', 'hypoglycaemia', 'hyperkalaemia', 'upper-gi-bleed', 'status-epilepticus', 'stroke', 'poisoning-approach', 'cardiac-arrest', 'post-cardiac-arrest', 'angioedema', 'delirium', 'rapid-sequence-intubation', 'shock-hypovolaemic', 'shock-cardiogenic-neurogenic', 'burns']) REVIEWS[id] = checked('2026-12-13', 'summary steps against the text of the cited Adult STG sections; drawn charts and figures were not read', '');
// Higher-risk paediatric emergencies, main treatment steps against the cited section text.
for (const id of ['paed-anaphylaxis', 'paed-status', 'paed-dka', 'paed-cardiac-arrest', 'paed-shock', 'paed-sepsis', 'paed-asthma-acute', 'paed-meningitis', 'paed-hypoglycaemia', 'paed-hyperkalaemia', 'paed-foreign-body', 'paed-croup', 'paed-malaria-severe', 'paed-neonatal-resus', 'paed-poisoning', 'paed-paracetamol-poisoning', 'paed-organophosphate', 'paed-neonatal-hypoglycaemia', 'paed-neonatal-seizures', 'paed-neonatal-sepsis', 'paed-diarrhoea-shock', 'paed-iron-poisoning', 'paed-snakebite', 'paed-tbi']) REVIEWS[id] = checked('2026-12-13', 'main treatment steps and doses against the text of the cited Paediatric STG sections; drawn charts and figures were not read, and not every line of long sections', '');
export const reviewFor = (id) => REVIEWS[id] || DRAFT;
