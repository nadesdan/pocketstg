// DRAFT Gynaecology chapter (STG chapter 5). Paraphrased with AI assistance, NOT clinically reviewed.
const u = (t, src) => ({ t, urgent: true, ...(src && { src }) });
const s = (t, src) => ({ t, ...(src && { src }) });
const topic = (id, title, rest) => ({ id, title, specialty: 'Gynaecology', chapter: 'Gynaecology', sources: Object.fromEntries(['main', ...(rest.extra || [])].map((k) => [k, { section: title }])), ...rest });

export const GYN_TOPICS = [
  topic('ectopic-pregnancy', 'Ectopic pregnancy', {
    abbreviations: ['hCG', 'BSA'], aliases: ['methotrexate', 'tubal pregnancy', 'pain in early pregnancy'],
    symptoms: ['lower abdominal pain', 'vaginal bleeding in early pregnancy', 'collapse'],
    keywords: ['methotrexate', 'surgery'],
    summary: 'Suspected rupture: resuscitate and operate. Methotrexate only if strict criteria met.',
    sections: {
      assessment: [
        u('Rupture or suspected rupture: urgent resuscitation and surgery.'),
        s('Transvaginal scan should show an intrauterine sac above hCG 1500. Below that, repeat hCG in 48 hours (viable rises at least 53%).'),
      ],
      management: [
        u('Methotrexate only if stable without significant pain, mass under 35 mm with no heartbeat, hCG ideally under 1500 (up to 5000), no intrauterine pregnancy, and able to return.'),
        s('Day 1: urea, creatinine, ALT, FBC. Methotrexate 50 mg/m² IM (Tools calculator).'),
        s('hCG day 4 and 7: fall of 15% or more, weekly until undetectable; less: second dose, repeat day 14.'),
      ],
      escalation: [u('Less than 15% fall after two doses: refer.')],
      followup: [s('Report sore throat, bruising, mouth ulcers, abdominal symptoms or breathlessness at once.')],
    },
  }),
  topic('miscarriage', 'Miscarriage', {
    extra: ['silent', 'incomplete', 'septic'],
    abbreviations: ['MVA'], aliases: ['incomplete abortion', 'septic abortion', 'molar pregnancy', 'misoprostol evacuation'],
    symptoms: ['vaginal bleeding in pregnancy', 'fever after miscarriage'],
    keywords: ['misoprostol', 'oxytocin', 'amoxicillin/clavulanic acid', 'anti-D'],
    summary: 'Septic: antibiotics and urgent theatre evacuation. Aspiration if anaemic, unstable or second trimester.',
    sections: {
      assessment: [u('Prefer vacuum aspiration over medicines if anaemic, unstable or second trimester. Exclude ectopic and molar pregnancy.')],
      management: [
        u('Septic: amoxicillin/clavulanate 1.2 g 8-hourly (allergy: clindamycin plus gentamicin), oxytocin 20 units/L at 125 mL/h, urgent evacuation under anaesthetic (not manual aspiration).', 'septic'),
        s('Early fetal death: misoprostol 600 mcg once, repeat at 24 hours (400 mcg to ripen before aspiration).', 'silent'),
        s('Incomplete, first trimester: misoprostol 800 mcg, repeat at 24 hours.', 'incomplete'),
        s('13–22 weeks: misoprostol 200 mcg 4–6-hourly (100 if previous caesarean), at most 5 doses a day; if cervix open, oxytocin 20 units/L at 125 mL/h.', 'incomplete'),
        u('Molar pregnancy: no misoprostol; histology; refer.'),
        s('Rhesus negative (13–22 weeks): anti-D 50 mcg.', 'incomplete'),
      ],
      escalation: [u('Severe sepsis: consider hysterectomy. Refer trauma or no response in 48 hours.', 'septic'), s('Refer after 3 consecutive miscarriages.')],
      followup: [s('Review at 1 week; pregnancy test 3 weeks after medical management.', 'incomplete')],
    },
  }),
  topic('termination-of-pregnancy', 'Termination of pregnancy', {
    routine: true, extra: ['early', 'later'],
    abbreviations: ['TOP', 'MVA'], aliases: ['abortion', 'mifepristone'],
    symptoms: ['unwanted pregnancy'],
    keywords: ['mifepristone', 'misoprostol', 'lidocaine'],
    summary: 'On request to 12 weeks; mifepristone then misoprostol.',
    sections: {
      assessment: [
        s('To 12 weeks 0 days on request. To 20 weeks on specified medical, fetal, rape or incest, or socio-economic grounds. Later only for serious maternal or fetal risk, with a second practitioner.'),
        s('No partner consent needed; minors may consent. Ultrasound dating.'),
      ],
      management: [
        s('To 12 weeks: mifepristone 200 mg, then 1–2 days later misoprostol 800 mcg; 400 mcg more if nothing in 4 hours.', 'early'),
        s('13–20 weeks (inpatient): mifepristone 200 mg, then misoprostol 400 mcg 3-hourly until complete.', 'later'),
        s('Before aspiration: misoprostol 400 mcg 2–3 hours earlier; morphine 0.1 mg/kg IM (maximum 10 mg) or paracervical block.', 'early'),
        u('Never IV benzodiazepine with parenteral opioid.', 'early'),
        s('Rhesus negative at 13–20 weeks: anti-D 50 mcg.', 'later'),
      ],
      escalation: [u('No bleeding after second dose: return urgently (incomplete or ectopic).', 'early')],
      followup: [s('Contraception counselling, ideally long-acting.', 'later')],
    },
  }),
  topic('pelvic-inflammatory-disease', 'Pelvic inflammatory disease', {
    abbreviations: ['PID'], aliases: ['salpingitis', 'tubo-ovarian abscess'],
    symptoms: ['pelvic pain', 'cervical motion tenderness', 'discharge'],
    keywords: ['ceftriaxone', 'metronidazole', 'azithromycin', 'clindamycin'],
    summary: 'Stage II or worse: admit for IV antibiotics.',
    sections: {
      assessment: [
        u('Pregnancy test and STI and HIV screen. Stage I tenderness only; II pelvic peritonitis; III abscess; IV generalised peritonitis, rupture or sepsis.'),
      ],
      management: [
        u('Stage II–IV: ceftriaxone 1 g daily, metronidazole 500 mg 8-hourly, azithromycin 1 g once; then amoxicillin/clavulanate 875/125 mg to 10 days.'),
        u('Severe penicillin allergy: clindamycin 600 mg 8-hourly, gentamicin 6 mg/kg, azithromycin 1 g; then clindamycin and ciprofloxacin.'),
        s('Stage I: azithromycin 1 g and ceftriaxone 250 mg IM once, metronidazole 400 mg 12-hourly 7 days.'),
        s('Remove an intrauterine device and give other contraception.'),
      ],
      escalation: [u('Gynaecology for stage III–IV. Surgery if diagnosis uncertain, no response at 48 hours, deterioration, or large mass at 6 weeks.')],
      followup: [s('Offer screening for sexually transmitted infections including HIV.')],
    },
  }),
  topic('abnormal-uterine-bleeding', 'Abnormal uterine bleeding', {
    extra: ['injectable', 'iucd'],
    abbreviations: ['AUB'], aliases: ['heavy periods', 'menorrhagia', 'bleeding on contraception'],
    symptoms: ['heavy vaginal bleeding', 'irregular bleeding'],
    keywords: ['norethisterone', 'tranexamic acid', 'combined oral contraceptive', 'ibuprofen'],
    summary: 'Exclude pregnancy and pathology; arrest acute bleeding with progestin or tranexamic acid.',
    sections: {
      assessment: [
        u('Haemodynamic state, haemoglobin, pregnancy test, speculum.'),
        u('Over 45 years: ultrasound and endometrial sample.'),
      ],
      management: [
        u('Acute: norethisterone 5 mg 4-hourly (maximum 48 hours) or tranexamic acid 1 g 6-hourly; then combined pill 8-hourly for 7 days, daily for 3 months.'),
        s('Cycle control: combined pill 6 months; or medroxyprogesterone 30 mg daily days 5–26; or ibuprofen or tranexamic acid with periods.'),
        s('Injectable contraceptive bleeding: ethinylestradiol 50 mcg daily 3 months, then ibuprofen, then tranexamic acid 500 mg 8-hourly 4 days.', 'injectable'),
        s('Intrauterine device bleeding: exclude perforation, infection, pregnancy; ibuprofen 400 mg 8-hourly 5 days.', 'iucd'),
      ],
      escalation: [s('Treatment failure: refer for hormonal intrauterine system or surgery.')],
      followup: [s('Replace iron.')],
    },
  }),
  topic('sexual-assault-care', 'Sexual assault', {
    abbreviations: ['PEP', 'J88'], aliases: ['rape', 'emergency contraception', 'post exposure prophylaxis'],
    symptoms: ['assault'],
    keywords: ['levonorgestrel', 'ceftriaxone', 'azithromycin', 'metronidazole'],
    summary: 'Contraception, STI and HIV prophylaxis quickly; counsel and document.',
    sections: {
      assessment: [
        u('Treat injuries. Pregnancy test; HIV, syphilis, hepatitis B serology.'),
        s('Trauma counselling and J88 form; examination under anaesthetic if needed.'),
      ],
      management: [
        u('Emergency contraception as soon as possible, within 5 days: copper device, or levonorgestrel 1.5 mg (repeat if vomited within 2 hours).'),
        u('On efavirenz, rifampicin or carbamazepine, over 80 kg or BMI 30 or more: copper device, or double the levonorgestrel.'),
        u('STI: ceftriaxone 250 mg IM, azithromycin 1 g, metronidazole 2 g, all once.'),
        u('Start HIV post-exposure prophylaxis (see HIV post-exposure topic).'),
        s('Nausea: metoclopramide 10 mg 8-hourly.'),
      ],
      escalation: [s('Children: emergency contraception from any breast development.')],
      followup: [s('Pregnancy test if the period is over 7 days late.')],
    },
  }),
  topic('menstrual-fertility', 'Period pain, endometriosis, amenorrhoea and infertility', {
    routine: true, extra: ['endo', 'amen', 'fertility', 'hirsutism'],
    abbreviations: ['AMH', 'PMOS'], aliases: ['dysmenorrhoea', 'no periods', 'ovulation induction', 'hirsutism'],
    symptoms: ['painful periods', 'missed periods', 'not conceiving'],
    keywords: ['ibuprofen', 'medroxyprogesterone', 'letrozole', 'clomifene'],
    summary: 'NSAID and hormonal suppression for pain; test before treating amenorrhoea.',
    sections: {
      assessment: [
        s('Amenorrhoea: pregnancy test, BMI, ultrasound, TSH, FSH, LH, prolactin. FSH above 15 under 40: ovarian failure.', 'amen'),
        s('Infertility (1 year): semen analysis, AMH or day-21 progesterone.', 'fertility'),
      ],
      management: [
        s('Dysmenorrhoea: ibuprofen 400 mg 8-hourly or paracetamol.'),
        s('Endometriosis: add combined pill 6 months or medroxyprogesterone 30 mg daily at least 3 months.', 'endo'),
        s('Unexplained secondary amenorrhoea: medroxyprogesterone 10 mg daily 10 days.', 'amen'),
        s('Anovulation (specialist): letrozole 2.5 mg days 3–7, or clomifene 50 mg days 5–9.', 'fertility'),
      ],
      escalation: [s('Refer primary amenorrhoea.', 'amen'), s('Refer all hirsutism or virilisation to tertiary care.', 'hirsutism')],
      followup: [s('Refer pain over 40 or not responding.')],
    },
  }),
  topic('menopause-incontinence', 'Menopause and urinary incontinence', {
    routine: true, extra: ['stress'],
    abbreviations: ['HT'], aliases: ['hot flushes', 'stress incontinence'],
    symptoms: ['flushes', 'leaking urine'],
    keywords: ['fluoxetine', 'citalopram'],
    summary: 'If hormone therapy is unsuitable, an SSRI for flushes; conservative care for stress leakage.',
    sections: {
      assessment: [
        u('Postmenopausal bleeding: refer.'),
        s('Incontinence: exclude infection, diabetes, prolapse, mass.', 'stress'),
      ],
      management: [
        s('Hormone therapy not suitable: fluoxetine 20 mg alternate days (daily after 12 weeks if needed); on tamoxifen use citalopram 10–20 mg.'),
        s('Stress incontinence: weight, caffeine, constipation, bladder diary, pelvic floor exercises; no medicines.', 'stress'),
      ],
      escalation: [s('Refer menopause under 40, severe osteoporosis.')],
      followup: [s('Review yearly; stress incontinence unimproved at 3–6 months: refer.')],
    },
  }),
];
