/** Content of the Home page */

export const JOURNEY = [
  {
    title: 'Before the Visit',
    icon: 'before-the-visit',
    cards: [
      { title: 'AI symptom triage chat', text: 'Patients describe symptoms via SMS or WhatsApp. Our AI helps determine the right level of care and whether they should see a doctor.', tags: ['WhatsApp', 'SMS', 'AI Triage'] },
      { title: 'Book with the right doctor', text: 'Patient selects a doctor from an available list and books an appointment, all within the same WhatsApp or SMS conversation.', tags: ['In-chat booking', 'Specialty matching'] },
      { title: 'Appointment reminders', text: 'Automated reminders sent via WhatsApp or SMS so visits are kept and fewer appointments are missed.', tags: ['WhatsApp', 'SMS', 'Automated'] },
    ],
  },
  {
    title: 'At the Clinic',
    icon: 'at-the-clinic',
    cards: [
      { title: 'Aadhaar card check-in', text: "We scan the patient's Aadhaar card to automatically pre-fill registration details, dramatically speeding up clinic check-in.", tags: ['Card scan', 'Auto-fill', 'Faster registration'] },
      { title: 'Ambient documentation', text: 'Add a patient and record their visit in a single click. Our AI listens in the background: hands-free, no typing, 10+ Indian languages available.', tags: ['Ambient AI', '10+ Languages', 'Hands-free'] },
      { title: 'Live clinical guidance', text: 'During the visit, the app surfaces contextual follow-up questions the clinician may want to ask, helping ensure a more complete clinical picture.', tags: ['Real-time AI', 'Contextual Prompts'] },
    ],
  },
  {
    title: 'Faster Prescriptions. Safer Patients.',
    icon: 'at-the-end-of-the-visit',
    twoColumns: true, // 2×2 grid with aligned rows
    cards: [
      { title: 'Electronic prescription', text: 'A Ministry of Health-compliant e-prescription in seconds, with generic names, dosage, route, duration and instructions. Sent as PDF or SMS and saved to the patient record.', tags: ['MoH Compliant', 'Full Rx History', 'PDF + SMS'] },
      { title: 'Drug interaction alerts', text: 'Before a prescription is issued, ANVIQ automatically flags conflicts between new and existing medications, catching risks before they reach the patient.', tags: ['Safety Check', 'Auto-flagged', 'Medication History'] },
      { title: 'SOAP note generation', text: 'The moment the visit ends, a structured SOAP note is ready for review and sign-off, no dictation, no typing. Keeps your clinic audit-ready without adding work.', tags: ['Auto-generated', '<2 min', 'Audit-ready'] },
      { title: 'ICD-10 auto-coding', text: 'Every encounter is automatically mapped to the correct ICD codes, reducing claim denials and speeding up reimbursements, with no extra effort from your team.', tags: ['ICD-10', 'Fewer Denials', 'Auto-coded'] },
    ],
  },
  {
    title: 'Patient at Home',
    icon: 'patient-at-home',
    cards: [
      { title: 'Patient portal', text: 'Patients access their prescriptions, visit notes, lab results and care history in a secure mobile app built for India.', tags: ['Patient Portal', 'India-built', 'Secure Access'] },
      { title: 'Medication & follow-up reminders', text: 'Proactive reminders to take medicines, complete lab work or imaging and book follow-up appointments sent via WhatsApp or SMS.', tags: ['WhatsApp', 'SMS', 'Adherence'] },
    ],
  },
  {
    title: 'Radiology AI Intelligence',
    icon: 'radiology-ai-intelligence',
    cards: [
      { title: 'AI-Assisted lesion & tumor detection', text: 'Our radiology AI analyzes CT scans, MRIs and other imaging to surface findings, flag critical results and generate structured reports.', tags: ['CT + MRI', 'Critical Alerts', 'Auto-report'] },
      { title: 'Longitudinal imaging comparison', text: 'Automatically compares current imaging against prior studies to highlight interval changes, disease progression and treatment response.', tags: ['PACS Native', 'DICOM', 'Trend Tracking'] },
    ],
  },
];

/**
 * Product cards.
 * action: 'trial' → opens the signup site · 'request' → early-access modal · null → disabled "Join Waitlist"
 */
export const PRODUCTS = [
  {
    to: '/scribe',
    name: 'ANVIQ Scribe',
    text: 'Ambient AI that listens to your patient conversation and auto-generates structured SOAP notes.',
    features: ['Real-time ambient transcription', 'SOAP note auto-generation', 'EHR push in one click'],
    action: 'trial',
  },
  {
    to: '/rx',
    name: 'ANVIQ Rx',
    text: 'Electronic prescriptions that meet Ministry of Health guidelines, with drug interaction checks, generic names, and multi-channel patient delivery.',
    features: ['MoH-compliant Rx format', 'Drug interaction auto-flagging', 'PDF + SMS delivery to patient', 'Usable at pharmacy, lab & imaging'],
    action: 'trial',
  },
  {
    to: '/radiology',
    name: 'ANVIQ Radiologist',
    text: 'Advanced computer vision models that analyze CTs and MRIs to surface findings, flag critical results, and generate structured radiology reports.',
    features: ['Critical finding alerts', 'Structured report generation', 'DICOM native integration'],
    action: 'request',
  },
  {
    to: '/receptionist',
    name: 'ANVIQ Receptionist',
    text: 'Scan an Aadhaar, ABHA or driving license and the patient is registered and in the OPD queue in under 60 seconds.',
    features: ['Under 60 s from card scan to queue', 'Zero manual data entry', 'Live HIS/EMR & OPD queue integration', 'Aadhaar, ABHA & driving license'],
    action: 'trial',
  },
  {
    name: 'Patient Portal',
    soon: true,
    text: 'A secure mobile app where patients access their Rx, visit notes, labs, and reminders, built for India.',
    features: ['View Rx, SOAP notes, lab results', 'Medication adherence reminders', 'Follow-up appointment booking', 'WhatsApp & SMS notifications'],
  },
  {
    name: 'AI Pharmacist',
    soon: true,
    text: 'Real-time drug interaction checking, dose optimization, formulary guidance, and medication reconciliation powered by the latest clinical pharmacology models.',
    features: ['Drug interaction alerts', 'Dosage optimization', 'Formulary compliance', 'Patient medication counseling'],
  },
];

export const TRUST_STATS = [
  { value: '73%', label: 'Reduction in admin time' },
  { value: '99.1%', label: 'Transcription accuracy' },
  { value: '10+', label: 'Indian languages supported' },
];

export const TRUST_BADGES = ['DPDP Compliant', 'MoH Rx Guidelines', 'Privacy by Design', 'EHR / HIMS Integrated'];
