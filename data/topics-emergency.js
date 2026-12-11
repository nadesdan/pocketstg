// DRAFT Emergencies and injuries chapter (STG chapter 20, updated 28 June 2024). Paraphrased with AI assistance, NOT clinically reviewed.
const u = (t, src) => ({ t, urgent: true, ...(src && { src }) });
const s = (t, src) => ({ t, ...(src && { src }) });
const topic = (id, title, rest) => ({ id, title, specialty: 'Emergency', chapter: 'Emergencies and injuries', sources: Object.fromEntries(['main', ...(rest.extra || [])].map((k) => [k, { section: title }])), ...rest });

export const EMERGENCY_TOPICS = [
  topic('cardiac-arrest', 'Cardiac arrest in adults', {
    abbreviations: ['CPR', 'ALS', 'VF', 'PEA', 'ROSC'], aliases: ['resuscitation', 'asystole', 'ventricular fibrillation', 'collapse', 'code blue'],
    symptoms: ['unresponsive', 'no pulse', 'not breathing'],
    keywords: ['adrenaline', 'amiodarone', 'defibrillation', 'compressions'],
    summary: 'Compressions 100–120/min, defibrillate early, adrenaline 1 mg every 3–5 minutes, look for a reversible cause.',
    sections: {
      assessment: [
        u('Make the scene safe, check responsiveness and breathing, check the carotid pulse for about 5 seconds. No pulse or not sure: start compressions. Call for help and a defibrillator or AED. Note the start time.'),
        u('Look for reversible causes: hypoxia, hypovolaemia, hypothermia, acidosis, low or high potassium, hypoglycaemia, tension pneumothorax, tamponade, toxins, trauma, coronary or pulmonary thrombosis.'),
      ],
      management: [
        u('Compressions at 100–120 per minute, about 5 cm deep, full recoil, minimal interruption, on a firm flat surface.'),
        u('30 compressions to 2 breaths by bag-valve-mask with 100% oxygen. With an advanced airway: 1 breath every 6 seconds without pausing compressions. Suspected neck injury: jaw thrust only, immobilise the spine.'),
        u('Shockable rhythm (VF or pulseless VT): 1 shock (monophasic 360 J, biphasic 120–360 J), then compressions again at once for 2 minutes.'),
        u('Non-shockable (PEA or asystole): compressions for 2 minutes, adrenaline as soon as access is obtained.'),
        u('Adrenaline 1:1000, 1 mL (1 mg) IV or intra-osseous, flush with 5–10 mL, repeat every 3–5 minutes.'),
        u('VF or pulseless VT not responding to defibrillation: amiodarone 300 mg IV bolus 2 minutes after adrenaline, then flush 10 mL. Still shockable after another cycle of CPR, shock and adrenaline: amiodarone 150 mg.'),
        s('IV or IO access. Sodium chloride 0.9% 1 L bolus if more preload may help (hypovolaemia, distributive or haemorrhagic shock). Give fluid cautiously in massive pulmonary embolism or tamponade.'),
        s('Suspected COVID-19 or other respiratory infection: full PPE before CPR; see the separate algorithm.'),
      ],
      escalation: [
        s('Consider stopping if there is incurable underlying disease, or asystole for more than 20 minutes without a reason to continue. This is a clinical judgement.'),
        s('Continue longer in hypothermia, drowning, poisoning or overdose, and neurotoxic envenomation.'),
        s('Return of circulation: move to post cardiac arrest care.'),
      ],
      followup: [s('Document medicines given and progress after the resuscitation.')],
    },
  }),
  topic('post-cardiac-arrest', 'Post cardiac arrest care', {
    abbreviations: ['ROSC', 'MAP'], aliases: ['return of spontaneous circulation', 'post resuscitation care'],
    symptoms: ['unconscious after resuscitation'],
    keywords: ['adrenaline infusion', 'temperature', 'glucose', 'STEMI'],
    summary: 'Find the cause, SpO2 94% or more without hyperoxia, MAP above 65, glucose 8–10, avoid fever, discuss with ICU.',
    sections: {
      assessment: [
        u('Find the cause: history, examination, 12-lead ECG, glucose, Hb, oximetry, blood gas; chest X-ray, eFAST or CT brain as indicated.'),
        u('STEMI on ECG needs urgent treatment. Prolonged CPR may contraindicate thrombolysis: ask a specialist about referral for PCI.'),
      ],
      management: [
        u('Airway protected; intubate if consciousness is not rapidly regained. Keep SpO2 94% or more, wean oxygen to the lowest needed, keep PaCO2 normal if ventilated.'),
        u('Correct hypovolaemia with judicious IV fluid, watching pulse, BP, urine output, skin perfusion and basal crepitations.'),
        u('Still hypotensive after volume, without ongoing blood loss: adrenaline infusion from 0.1 mcg/kg/minute, titrated (10 mg in 1 L sodium chloride 0.9%). Use the adrenaline infusion calculator for mL/hour.'),
        u('Aim for MAP above 65 mmHg; 80 mmHg is reasonable with suspected brain or spinal cord injury.'),
        u('Hypoglycaemia: dextrose 50% 50 mL rapid IV, recheck in 5–10 minutes.'),
        s('Keep glucose 8–10 mmol/L. Head up 30 degrees. Watch for seizures and load an antiseizure medicine if they occur (treat as status epilepticus).'),
        s('Prevent fever in unconscious patients for the first 24 hours: cooling and paracetamol 500 mg to 1 g 4–6 hourly (maximum 4 g in 24 hours, 15 mg/kg per dose).'),
        s('Consider venous thromboembolism prophylaxis.'),
      ],
      escalation: [
        u('Discuss with a hospital with intensive care for transfer.'),
        s('Evidence or strong suspicion of myocardial infarction: discuss with cardiology.'),
      ],
      followup: [s('Aim of ongoing care: limit brain injury, instability and reperfusion damage to give neurologically intact survival.')],
    },
  }),
  topic('angioedema', 'Angioedema', {
    abbreviations: ['ACE-I'], aliases: ['swollen tongue', 'swollen lips', 'ACE inhibitor angioedema', 'hereditary angioedema'],
    symptoms: ['lip swelling', 'tongue swelling', 'stridor'],
    keywords: ['lyophilised plasma', 'FFP', 'promethazine', 'hydrocortisone', 'airway'],
    summary: 'Protect the airway early. With urticaria or hypotension it is allergic (treat anaphylaxis); without, think ACE inhibitor.',
    sections: {
      assessment: [
        u('Airway first: oedema of the upper airway can obstruct it.'),
        u('Allergic: urticaria, bronchospasm, hypotension or gut upset. Treat anaphylaxis urgently.'),
        s('Non-allergic (bradykinin): no allergy features. Usually an ACE inhibitor; also hereditary or acquired C1 esterase deficiency.'),
      ],
      management: [
        u('Extensive or progressive swelling: definitive airway by the most skilled person, early, with a low threshold for surgical airway. It may be needed before medicines work.'),
        u('Stop the suspected medicine.'),
        u('Urticaria or itch without imminent airway compromise: promethazine 25–50 mg IM or IV once, and hydrocortisone 100 mg IV once.'),
        u('Severe ACE inhibitor angioedema threatening the airway: lyophilised plasma 2 units IV, or FFP 2 units if unavailable.'),
      ],
      escalation: [s('South African Angioedema Hotline (24/7): 082 091 5684, for acute management, investigation or follow-up.')],
      followup: [s('Observe until resolved. Avoid the agent for life and give an alert bracelet.')],
    },
  }),
  topic('delirium', 'Delirium', {
    abbreviations: ['IM'], aliases: ['acute confusion', 'agitation', 'acute confusional state', 'restraint'],
    symptoms: ['confused', 'agitated', 'drowsy', 'not making sense'],
    keywords: ['haloperidol', 'olanzapine', 'lorazepam', 'thiamine'],
    summary: 'Acute, fluctuating confusion has a medical cause: find it. Small doses of sedative only if needed.',
    sections: {
      assessment: [
        u('Find the cause (DIMTOP): drugs and withdrawal, infection, metabolic (glucose, sodium, liver, kidney, CO2), trauma, oxygen lack, pain or severe stress.'),
        u('Suspected alcohol withdrawal or Wernicke encephalopathy: thiamine 200 mg IM immediately.'),
        s('Acute onset over hours to days, fluctuating, worse in the evening. It may be quiet (hypoactive) rather than agitated.'),
        s('Check for dehydration, constipation, hypoxia, infection and pain; review every medicine.'),
      ],
      management: [
        u('Agitated or acutely disturbed: haloperidol 0.75–1.5 mg oral twice daily, may repeat 4-hourly, maximum 10 mg in 24 hours; usually 7 days or less.'),
        u('Cannot or will not swallow: haloperidol 0.5–1 mg IM, may repeat after 30–60 minutes and then 4-hourly, maximum 10 mg in 24 hours.'),
        s('No IM haloperidol: olanzapine 2.5–5 mg oral dispersible or IM, may repeat in 30–60 minutes then 6-hourly, maximum 20 mg in 24 hours.'),
        s('Substance withdrawal, Parkinson disease or intolerance: lorazepam 0.25–1 mg IM 2–4 hourly (maximum 3 mg in 24 hours), or clonazepam 0.5–2 mg IM, or diazepam 5–10 mg IV (start with 2 mg in the elderly).'),
        s('Benzodiazepines can depress breathing and worsen delirium: halve the dose in the frail or elderly, allow 15–30 minutes to act, monitor vital signs.'),
        s('Use small regular doses, lower in the elderly, debilitated or those with HIV. Watch for dystonia and neuroleptic malignant syndrome.'),
        s('Calm consistent environment, day and night routine, glasses and hearing aids, frequent re-orientation.'),
        s('Physical restraint is a last resort and short term: document type, sites and duration, and observe every 15 minutes.'),
      ],
      escalation: [s('Severe aggression: see aggressive disruptive behaviour (STG 15.1).')],
      followup: [s('Review all medicines: optimise doses, wean and stop unnecessary ones, and avoid abrupt substance withdrawal.')],
    },
  }),
  topic('rapid-sequence-intubation', 'Rapid sequence intubation', {
    abbreviations: ['RSI', 'RSII'], aliases: ['intubation', 'induction', 'post-intubation sedation', 'airway'],
    symptoms: ['airway failure', 'respiratory failure'],
    keywords: ['ketamine', 'etomidate', 'propofol', 'suxamethonium', 'rocuronium', 'midazolam', 'fentanyl'],
    summary: 'Only if trained. Induction then muscle relaxant. Etomidate or ketamine if unstable. Reduce doses if sick or elderly.',
    sections: {
      assessment: [
        u('Only practitioners trained in anaesthetic and sedative medicines, with resuscitation equipment ready.'),
        u('Doses are for healthy adults: sick or elderly patients may need substantially less.'),
        s('At risk of aspiration: rapid sequence, with fast running IV fluid, avoiding mask ventilation.'),
      ],
      management: [
        u('Induction: etomidate 0.3 mg/kg IV (range 0.2–0.6) or ketamine 1–2 mg/kg IV if haemodynamically unstable; otherwise propofol 1.5–2.5 mg/kg IV (can cause hypotension). Support ventilation as needed.'),
        u('Muscle relaxant at once: suxamethonium 1–1.5 mg/kg IV (preferred, wears off quickly).'),
        u('No suxamethonium in conditions with risk of severe hyperkalaemia or in malignant hyperthermia: rocuronium 0.9 mg/kg IV, lasting about 60 minutes.'),
        s('Sedation under 24 hours: midazolam infusion 0.05–0.2 mg/kg/hour (preferred), or propofol 0.5 mg/kg/hour.'),
        s('Sedation expected 72 hours or more: midazolam 0.2 mg/kg/hour, or lorazepam 0.1 mg/kg/hour.'),
        s('Add analgesia: morphine 0.1–0.2 mg/kg/hour, or fentanyl 1 mcg/kg/hour, or ketamine 0.5–1 mg/kg/hour (useful if unstable). Good pain control often reduces agitation more than sedation.'),
      ],
      escalation: [s('Failed intubation: suxamethonium wears off quickly so breathing can resume; the long action of rocuronium is a problem.')],
      followup: [s('Set a sedation target, record the level regularly, use the least needed and plan interruptions and weaning.')],
    },
  }),
  topic('shock-hypovolaemic', 'Hypovolaemic and haemorrhagic shock', {
    extra: ['trauma', 'transfusion'],
    abbreviations: ['MTP', 'FFP', 'TXA'], aliases: ['haemorrhage', 'bleeding', 'massive transfusion', 'trauma shock', 'tranexamic acid'],
    symptoms: ['hypotension', 'tachycardia', 'pale', 'clammy', 'bleeding'],
    keywords: ['tranexamic acid', 'blood', 'platelets', 'tourniquet'],
    summary: 'Stop bleeding, two large IV lines. In trauma limit crystalloid, give blood early, tranexamic acid within 3 hours.',
    sections: {
      assessment: [
        u('Shock in a bleeding patient means much blood is already lost. Usual sites: chest, abdomen, pelvis, long bones, vessels, gut, ectopic or obstetric bleeding.', 'trauma'),
        s('Send blood for group and screen early and warn the blood bank.', 'trauma'),
      ],
      management: [
        u('Direct pressure on bleeding. One or two large IV lines.'),
        u('Not trauma related: sodium chloride 0.9% 1–2 L IV, watching BP, pulse and response.'),
        u('Trauma: oxygen if SpO2 below 94%, prevent hypothermia. If more than 1 L is needed consider blood; in major bleeding keep total fluid below 1.5 L where possible.', 'trauma'),
        u('Exsanguinating limb: tourniquet or BP cuff while awaiting theatre, not longer than 6 hours. Neck, axilla or groin wounds: inflated Foley catheter tamponade.', 'trauma'),
        u('Tranexamic acid 1 g IV over 10 minutes, then 1 g over 8 hours. Best in the first hour; may harm if started more than 3 hours after injury.', 'transfusion'),
        u('Emergency blood if unstable or cross-match delayed. O negative is reserved for Rh negative or unknown women of child-bearing age. After 2 units consider the massive transfusion protocol.', 'trauma'),
        s('Massive transfusion pack: red cells 6 units, with FFP 6 units or lyophilised plasma 1 unit per unit of emergency blood, and platelets 1 mega-unit. Aim 1:1:1 or follow laboratory results; monitor FBC and INR.', 'transfusion'),
      ],
      escalation: [
        u('No blood bank: lyophilised plasma 1 unit per unit of emergency blood and urgent transfer.', 'transfusion'),
        s('No response or later deterioration: occult bleeding (abdomen, retroperitoneum, pleura), or tension pneumothorax, tamponade, myocardial contusion or infarct.', 'transfusion'),
      ],
      followup: [s('After massive transfusion keep monitoring FBC and INR.', 'transfusion')],
    },
  }),
  topic('shock-cardiogenic-neurogenic', 'Cardiogenic, neurogenic and obstructive shock', {
    extra: ['cardiogenic', 'obstructive'],
    abbreviations: ['RV'], aliases: ['cardiogenic shock', 'neurogenic shock', 'obstructive shock', 'spinal shock', 'tamponade', 'inotrope'],
    symptoms: ['hypotension', 'cold clammy', 'distended neck veins', 'spinal injury'],
    keywords: ['dobutamine', 'adrenaline', 'inotrope'],
    summary: 'Neurogenic: up to 1 L, then adrenaline. Cardiogenic: treat cause, dobutamine. Obstructive: relieve the obstruction.',
    sections: {
      assessment: [
        u('Obstructive (hypotension, tachycardia, cold, distended neck veins): tamponade, tension pneumothorax, pulmonary embolism, severe bronchospasm.', 'obstructive'),
        u('Cardiogenic (cold, clammy, variable pulse): do an ECG; MI, contusion, myocarditis, dysrhythmia, valve disease, dissection.', 'cardiogenic'),
        s('Neurogenic: spinal cord injury with vasodilatation. Exclude other causes of low BP.'),
      ],
      management: [
        u('Neurogenic: immobilise the spine, oxygen if SpO2 below 94%, sodium chloride 0.9% in titrated boluses up to 1 L.'),
        u('Neurogenic, still hypotensive: adrenaline infusion from 0.05 mcg/kg/minute, titrated (10 mg in 1 L sodium chloride 0.9%).'),
        u('Cardiogenic: oxygen if SpO2 below 94%, treat the cause. Right ventricular infarct: sodium chloride 0.9% 250–500 mL and reassess.', 'cardiogenic'),
        u('Cardiogenic: dobutamine 5–10 mcg/kg/minute (250 mg vial diluted to 50 mL = 5 mg/mL), monitoring BP. Use the dobutamine calculator for mL/hour.', 'cardiogenic'),
        u('Obstructive: treat the cause.', 'obstructive'),
      ],
      escalation: [
        s('Cardiogenic shock: consult a specialist and consider referral after emergency measures.', 'cardiogenic'),
        s('Pulmonary embolism or tamponade: urgent specialist consultation and referral.', 'obstructive'),
      ],
      followup: [s('Keep monitoring BP and treat the underlying cause.', 'cardiogenic')],
    },
  }),
  topic('burns', 'Burns', {
    abbreviations: ['TBSA', 'BSA'], aliases: ['thermal injury', 'scald', 'electrical burn', 'chemical burn', 'inhalation injury', 'rule of nines', 'Parkland'],
    symptoms: ['burn', 'smoke inhalation'],
    keywords: ['fluid resuscitation', 'escharotomy', 'tetanus', 'morphine'],
    summary: 'Airway first. Over 10% TBSA: sodium chloride 4 mL × kg × % burn in 24 hours, half in the first 8.',
    sections: {
      assessment: [
        u('Inhalation injury (smoke, steam, hot gas, face or neck burns): intubate early if obstruction is present or worsening, with pharyngeal swelling, unconsciousness or severe hypoxia.'),
        u('Estimate TBSA (adults): head 9%, each arm 9%, front of trunk 18%, back of trunk 18%, each leg 18%, perineum or genital area 1%.'),
        s('Depth: superficial is painful and heals within 7 days; superficial dermal blisters and heals in 10–14 days; deep dermal is less painful, a month or more; full thickness is painless, dry or charred. Deep burns usually need grafting.'),
        s('Look for trauma (immobilise the neck if the mechanism fits), internal bleeding, seizures, hyperkalaemia and kidney failure.'),
      ],
      management: [
        u('Large IV lines (through burnt skin if necessary). Remove heat sources, chemicals and constricting items.'),
        u('Over 10% TBSA: sodium chloride 0.9%, 4 mL × weight (kg) × % burn in 24 hours; half in the first 8 hours, the rest over 16. Use the burns fluid calculator. 10% or less: oral rehydration.'),
        u('Urine output target 0.5 mL/kg/hour. If inadequate, increase fluid by 50% for the next hour and continue until adequate, then return to the calculated rate.'),
        u('Analgesia: IV morphine to a total maximum of 10 mg, plus paracetamol 500 mg to 1 g 4–6 hourly (maximum 4 g in 24 hours, 15 mg/kg per dose).'),
        s('Burns less than 3 hours old: cool with cold tap water for at least 30 minutes, then dry. Wash with soap and water or chlorhexidine 1% and dress. Infected: povidone-iodine 5% cream daily.'),
        s('Chemical: remove clothing, brush off powder, flush with water at least 30 minutes; never neutralise acid with base. Eyes: irrigate with sodium chloride 0.9% and get ophthalmology.'),
        s('Electrical: separate low and high voltage (1000 V), cardiac monitor, watch for compartment syndrome.'),
        s('Tetanus toxoid 0.5 mL IM if not immunised in the last 5 years.'),
        s('Feed early. Stress ulcer prophylaxis if not tolerating feeds: pantoprazole 40 mg IV daily, stopped once feeding.'),
        s('Volume of distribution is raised: some medicines (e.g. aminoglycosides) need an adequate loading dose and level monitoring.'),
      ],
      escalation: [
        u('Discuss with a burns specialist: over 15% BSA (over 10% if older than 50); face, hands, feet, genitals, perineum or joints; electrical, lightning or chemical; inhalation; major trauma; circumferential burns.'),
        u('Tight circumferential trunk burns limiting breathing: call the burns surgeon at once; escharotomy may be needed.'),
      ],
      followup: [s('Physiotherapy and occupational therapy.')],
    },
  }),
];
