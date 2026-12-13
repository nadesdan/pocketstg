// Hospitals that can be chosen. Public information only: this repository is public.
// Every Edenvale entry below is a TEMPLATE with no local information. Nothing is approved.
const t = (id, module, title, links = []) => ({ id: `edenvale-${id}`, hospital: 'edenvale', department: 'general-surgery', module, title, visibility: 'public', status: 'draft',
  links: links.map((x) => ({ type: 'topic', id: x, relation: 'supplements' })) });

export const HOSPITALS = [{
  hospital: { id: 'edenvale', name: 'Edenvale Hospital' },
  departments: [{ id: 'general-surgery', name: 'General Surgery' }],
  items: [
    t('admission-criteria', 'Clinical protocols', 'Surgical admission criteria'),
    t('ed-admission', 'Clinical protocols', 'ED surgical admission algorithm'),
    t('cmjah-referral', 'Referral pathways', 'CMJAH referral pathways'),
    t('burns-referral', 'Referral pathways', 'Burns referral arrangements', ['burns']),
    t('abdominal-pain', 'Clinical protocols', 'Acute abdominal pain'),
    t('theatre-booking', 'Theatre and procedures', 'Theatre booking'),
    t('emergency-theatre', 'Theatre and procedures', 'Emergency theatre arrangements'),
    t('fasting', 'Theatre and procedures', 'Preoperative fasting'),
    t('gastroscopy', 'Theatre and procedures', 'Gastroscopy preparation'),
    t('colonoscopy', 'Theatre and procedures', 'Colonoscopy preparation'),
    t('periop-diabetes', 'Clinical protocols', 'Perioperative diabetic management'),
    t('periop-anticoagulation', 'Clinical protocols', 'Perioperative anticoagulation', ['neuraxial-anticoagulants']),
    t('antibiotic-prophylaxis', 'Pharmacy', 'Surgical antibiotic prophylaxis', ['surgical-prophylaxis']),
    t('nhls', 'Investigations', 'NHLS specimen requirements'),
    t('imaging', 'Investigations', 'CT and ultrasound requests'),
    t('ward-admission', 'Administration', 'Ward admission procedures'),
    t('discharge', 'Administration', 'Discharge procedures'),
    t('outpatients', 'Administration', 'Outpatient booking'),
    t('contacts', 'Emergency contacts', 'Departmental contacts'),
    t('intern-orientation', 'New to the hospital', 'New intern orientation'),
  ],
}];
export const hospitalById = (id) => HOSPITALS.find((h) => h.hospital.id === id) || null;
