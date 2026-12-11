// DRAFT Palliative care chapter (STG chapter 24). Paraphrased with AI assistance, NOT clinically reviewed.
const u = (t, src) => ({ t, urgent: true, ...(src && { src }) });
const s = (t, src) => ({ t, ...(src && { src }) });
const topic = (id, title, rest) => ({ id, title, specialty: 'Palliative care', chapter: 'Medicines used in palliative care', sources: Object.fromEntries(['main', ...(rest.extra || [])].map((k) => [k, { section: title }])), ...rest });

export const PALL_TOPICS = [
  topic('palliative-breathlessness', 'End of life: breathlessness and secretions', {
    extra: ['secretions', 'eol'],
    abbreviations: [], aliases: ['death rattle', 'terminal care', 'dying patient'],
    symptoms: ['breathlessness', 'noisy secretions'],
    keywords: ['morphine', 'oxygen', 'hyoscine butylbromide'],
    summary: 'Low-dose oral morphine for breathlessness; stop futile measures.',
    sections: {
      assessment: [u('Look for reversible causes (infection, embolism, effusion, bronchospasm, anxiety). Distress is not matched by saturation.')],
      management: [
        u('Morphine syrup 2.5–5 mg 4-hourly as needed (renal failure 1–2 mg); oxygen only if hypoxaemic; use a fan.'),
        s('Secretions: reposition, reassure family; hyoscine butylbromide 20 mg SC or IM, up to 120 mg.', 'secretions'),
        s('Dying: stop non-essential observations and medicines; no routine hydration; prescribe in advance for pain, nausea, secretions and agitation.', 'eol'),
      ],
      escalation: [s('Consult palliative care for refractory symptoms.', 'eol')],
      followup: [s('Plan place of care and give family contacts.', 'eol')],
    },
  }),
  topic('palliative-agitation', 'Palliative delirium, anxiety and sedation', {
    extra: ['anxiety', 'sedation'],
    abbreviations: [], aliases: ['terminal restlessness', 'palliative sedation'],
    symptoms: ['agitation', 'confusion', 'anxiety'],
    keywords: ['olanzapine', 'lorazepam', 'midazolam', 'diazepam', 'haloperidol'],
    summary: 'Remove triggers; olanzapine for delirium; sedation only for refractory suffering with consent.',
    sections: {
      assessment: [u('Check pain, full bladder, constipation, thirst, medicines, hypoxia, calcium, infection.')],
      management: [
        u('Agitated delirium: olanzapine 2.5–5 mg, repeat at 30–60 minutes then 6-hourly (maximum 20 mg a day); add lorazepam 0.5–1 mg; cannot swallow: midazolam 0.5–5 mg SC or IV.'),
        s('Acute anxiety: lorazepam 0.5–1 mg or diazepam 2.5–5 mg (half if frail; haloperidol if respiratory insufficiency).', 'anxiety'),
        s('Palliative sedation (experienced clinician, consent): lorazepam 0.5 mg 4-hourly, or midazolam 1–5 mg SC or IV titrated.', 'sedation'),
      ],
      escalation: [u('Seek expert advice before palliative sedation. The aim is relief, not hastening death.', 'sedation')],
      followup: [s('Keep family informed.')],
    },
  }),
  topic('palliative-gi', 'Palliative nausea, constipation and appetite', {
    routine: true, extra: ['constipation', 'obstruction', 'anorexia'],
    abbreviations: [], aliases: ['malignant bowel obstruction', 'cachexia', 'opioid constipation'],
    symptoms: ['vomiting', 'constipation', 'loss of appetite'],
    keywords: ['metoclopramide', 'haloperidol', 'olanzapine', 'sennosides', 'lactulose', 'prednisone'],
    summary: 'Treat causes; laxative with every opioid.',
    sections: {
      assessment: [s('Check medicines, calcium, constipation, uraemia, infection.')],
      management: [
        s('Nausea: metoclopramide 10 mg 8-hourly (renal 5 mg); else haloperidol 1.5–5 mg daily or olanzapine 5 mg at night; then promethazine.'),
        s('Constipation: sennosides 1–2 tablets at night and/or lactulose 15–30 mL; cannot swallow: bisacodyl 10 mg suppository.', 'constipation'),
        u('Suspected obstruction: discuss with a surgeon and palliative care.', 'obstruction'),
        s('Appetite (short prognosis): prednisone 0.5 mg/kg; stop if no benefit at 1 week.', 'anorexia'),
      ],
      escalation: [s('Persisting vomiting: palliative care doctor.')],
      followup: [s('Start laxatives preventively with opioids.', 'constipation')],
    },
  }),
  topic('palliative-mood-wounds', 'Palliative depression, fatigue and fungating wounds', {
    routine: true, extra: ['fatigue', 'wounds'],
    abbreviations: [], aliases: ['malodorous wound', 'fungating tumour'],
    symptoms: ['low mood', 'tiredness', 'wound smell'],
    keywords: ['fluoxetine', 'citalopram', 'amitriptyline', 'metronidazole'],
    summary: 'Antidepressant if time allows; topical metronidazole for odour.',
    sections: {
      assessment: [u('Ask about hopelessness and suicidal thoughts.')],
      management: [
        s('Depression: fluoxetine 20 mg alternate days 2 weeks then daily, or citalopram 10 then 20 mg (effect takes 2–3 weeks); amitriptyline if sedation wanted.'),
        s('Fatigue with a short-term goal: prednisone 0.5 mg/kg for 1 week.', 'fatigue'),
        s('Wounds: saline irrigation; metronidazole (13 crushed 400 mg tablets in 2 L saline); charcoal dressings; analgesia before dressing.', 'wounds'),
      ],
      escalation: [s('Surgical debridement if death is not imminent.', 'wounds')],
      followup: [s('No fluoxetine if eGFR below 10.')],
    },
  }),
];
