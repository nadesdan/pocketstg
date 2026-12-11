// Adult Primary Care (APC) demo app data. Primary-care level recommendations, SEPARATE from the hospital app.
// Original summaries written for this demo, not APC text. Reuse permission for real APC pages is pending.
// `handover` links to a hospital topic id; the link checker verifies both ends exist.
export const APC_PATHWAYS = [
  {
    id: 'palpitations', title: 'Palpitations', symptoms: ['palpitations', 'racing heart', 'irregular pulse'],
    steps: [
      { id: 'danger', title: 'Check for danger signs', urgent: true, lines: ['Fainting, chest pain, breathlessness, systolic BP below 90, or very fast pulse: this is an emergency. Arrange urgent transfer.'] },
      { id: 'assess', title: 'Assess at the clinic', lines: ['Feel the pulse for a full minute: regular or irregular?', 'Record BP, temperature, glucose. Ask about alcohol, caffeine, thyroid symptoms, medicines.', 'Do an ECG if available.'] },
      { id: 'manage', title: 'If regular, well and no danger signs', lines: ['Look for causes (anxiety, anaemia, fever, thyroid). Reassure, advise, and review.'] },
      { id: 'refer', title: 'Irregular pulse or ECG shows AF: refer', lines: ['An irregularly irregular pulse or AF on ECG needs assessment at hospital level (rate or rhythm decisions, stroke prevention).', 'Refer, and discuss with the doctor if you are unsure how urgent it is.'],
        handover: { topic: 'atrial-fibrillation', label: 'Palpitations › Refer', reason: 'Hospital level: Atrial fibrillation' } },
    ],
  },
  {
    id: 'chest-pain', title: 'Chest pain', symptoms: ['chest pain', 'chest tightness'],
    steps: [
      { id: 'danger', title: 'Chest pain is urgent until proven otherwise', urgent: true, lines: ['Sit the patient down, give aspirin if no contraindication, do an ECG if available, and arrange emergency transfer for suspected heart attack.'] },
      { id: 'assess', title: 'Assess', lines: ['Character, duration, radiation, sweating, breathlessness, risk factors.', 'Chest wall pain is a diagnosis of exclusion.'] },
      { id: 'refer', title: 'Suspected heart attack: refer', lines: ['Transfer for hospital assessment and treatment.'],
        handover: { topic: 'chest-pain-acs', label: 'Chest pain › Refer', reason: 'Hospital level: Chest pain / acute coronary syndrome' } },
    ],
  },
  {
    id: 'wheeze', title: 'Wheeze and breathlessness', symptoms: ['wheeze', 'shortness of breath', 'asthma'],
    steps: [
      { id: 'danger', title: 'Danger signs', urgent: true, lines: ['Cannot speak in sentences, blue lips, drowsy, or SpO₂ below 92%: start oxygen and a bronchodilator and arrange urgent transfer.'] },
      { id: 'assess', title: 'Assess', lines: ['Peak flow if available, pulse, respiratory rate, SpO₂.'] },
      { id: 'refer', title: 'Not responding to first treatment: refer', lines: ['Refer for hospital-level management of an acute attack.'],
        handover: { topic: 'acute-wheeze', label: 'Wheeze › Refer', reason: 'Hospital level: Acute wheeze / asthma exacerbation' } },
    ],
  },
];
