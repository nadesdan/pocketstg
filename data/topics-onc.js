// DRAFT Oncologic emergencies chapter (STG chapter 21). Paraphrased with AI assistance, NOT clinically reviewed.
const u = (t, src) => ({ t, urgent: true, ...(src && { src }) });
const s = (t, src) => ({ t, ...(src && { src }) });
const topic = (id, title, rest) => ({ id, title, specialty: 'Oncology', chapter: 'Oncologic emergencies', sources: Object.fromEntries(['main', ...(rest.extra || [])].map((k) => [k, { section: title }])), ...rest });

export const ONC_TOPICS = [
  topic('tumour-lysis', 'Tumour lysis syndrome', {
    abbreviations: ['TLS'], aliases: ['tumor lysis', 'high uric acid after chemotherapy'],
    symptoms: ['oliguria after chemotherapy', 'arrhythmia'],
    keywords: ['sodium chloride', 'allopurinol'],
    summary: 'Hydrate hard, allopurinol, correct potassium and calcium, transfer.',
    sections: {
      assessment: [u('Phosphate above 1.45, potassium above 6, calcium below 1.75, urate above 0.476, azotaemia, acidosis. Monitor ECG and urine output.')],
      management: [
        u('Fluid 2–3 L/m²/day (saline 1 L 6–8-hourly); urine 80–100 mL/m²/hour.'),
        s('Allopurinol 100 mg 8-hourly (maximum 300 mg 8-hourly); eGFR below 20: 50 mg 8-hourly.'),
        u('Treat hyperkalaemia and symptomatic hypocalcaemia as in their topics.'),
        s('No diuretics if heart and kidneys are normal; never if hypovolaemic.'),
      ],
      escalation: [u('Transfer to oncology; consult if hypernatraemic or overloaded.')],
      followup: [s('Monitor urine output, electrolytes, creatinine and urate.')],
    },
  }),
  topic('spinal-cord-compression', 'Malignant spinal cord compression', {
    abbreviations: ['MSCC'], aliases: ['cord compression', 'cancer back pain'],
    symptoms: ['back pain worse lying down', 'leg weakness', 'incontinence'],
    keywords: ['dexamethasone'],
    summary: 'Dexamethasone 16 mg at once and refer urgently.',
    sections: {
      assessment: [u('New back pain in cancer (breast, lung, prostate, myeloma) is compression until excluded; weakness and incontinence are late. Image (MRI).')],
      management: [u('Dexamethasone 16 mg IV now, then 4 mg 6-hourly until transfer.')],
      escalation: [u('Urgent referral to oncology or neurosurgery.')],
      followup: [s('Evaluate the level of neurological function.')],
    },
  }),
  topic('malignant-obstruction', 'SVC obstruction, effusion and hyperviscosity', {
    extra: ['svc', 'viscosity', 'siadh'],
    abbreviations: ['SVC', 'SIADH'], aliases: ['superior vena cava syndrome', 'malignant pericardial effusion', 'leucostasis', 'tamponade cancer'],
    symptoms: ['face swelling', 'breathlessness', 'visual disturbance with high white count'],
    keywords: ['pericardiocentesis', 'oxygen'],
    summary: 'Tamponade: drain at once. SVC: head up, oxygen, get histology.',
    sections: {
      assessment: [u('Tamponade: distended neck veins, quiet heart, narrow pulse pressure, pulsus paradoxus; echocardiogram.')],
      management: [
        u('Tamponade: immediate pericardiocentesis; send fluid for microbiology and cytology.'),
        u('SVC obstruction: head up, oxygen, keep euvolaemic (saline 1 L 8-hourly); steroids only with specialist.', 'svc'),
        u('Hyperviscosity or leucostasis (bleeding, visual or neurological signs): hydrate; FBC, smear, protein electrophoresis; refer.', 'viscosity'),
        s('Low sodium from SIADH: see hyponatraemia.', 'siadh'),
      ],
      escalation: [u('Refer all for definitive therapy.')],
      followup: [s('Histology is essential before definitive treatment.', 'svc')],
    },
  }),
  topic('cancer-treatment-toxicity', 'Side effects of chemotherapy and radiotherapy', {
    routine: true, extra: ['mucositis', 'skin', 'pneumonitis', 'proctitis', 'cystitis'],
    abbreviations: [], aliases: ['extravasation', 'mucositis', 'radiation pneumonitis', 'radiation proctitis'],
    symptoms: ['painful infusion site', 'mouth ulcers', 'cough after radiotherapy'],
    keywords: ['clindamycin', 'prednisone'],
    summary: 'Supportive care; refer back to the treating oncology unit.',
    sections: {
      assessment: [u('Fever in a patient on chemotherapy: check neutrophils and follow febrile neutropenia.')],
      management: [
        u('Extravasation: elevate the limb; spreading redness: clindamycin 450 mg 8-hourly 5 days; systemically unwell: treat as line bloodstream infection.'),
        s('Mucositis: soft toothbrush, salt and bicarbonate rinse after meals, soft food, 2 L fluid, analgesia.', 'mucositis'),
        s('Wet desquamation: clean, daily paraffin gauze, avoid friction.', 'skin'),
        s('Pneumonitis (exclude infection and embolism): prednisone 1 mg/kg (maximum 40–60 mg) 2–4 weeks, taper over 3–12 weeks.', 'pneumonitis'),
        s('Proctitis: do not biopsy.', 'proctitis'),
        s('Cystitis: fluids, urine culture; cystoscopy if persisting.', 'cystitis'),
      ],
      escalation: [s('Refer extravasation, pneumonitis, proctitis and cystitis to oncology.')],
      followup: [s('Review pain and nutrition.', 'mucositis')],
    },
  }),
];
