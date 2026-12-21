/** Content of the Plans page */

export const PLANS = [
  { tag: 'Free Trial', name: 'Try ANVIQ', seats: '1 Seat • 14 Days', button: 'Start Free Trial', buttonStyle: 'primary', features: ['AI Radiologist', 'Chest X-ray Analysis', 'AI Report Generation', '3 Languages', 'Email Support'] },
  { tag: 'Clinic', name: 'Clinic', seats: 'Up to 5 Seats', button: 'Contact Sales', features: ['Everything in Trial', 'AI Radiologist', 'DICOM Upload', '3 Languages', 'Email Support'] },
  { tag: 'Hospital', name: 'Hospital', seats: 'Minimum 20 Seats', button: 'Contact Sales', buttonStyle: 'white', featured: true, features: ['Everything in Clinic', 'PACS Integration', 'HIMS Integration', 'All Languages', 'Priority Support'] },
  { tag: 'Network', name: 'Network', seats: '100+ Seats', button: 'Contact Sales', features: ['Everything in Hospital', 'Dedicated Manager', 'Custom AI Models', 'SLA 99.9%', '24×7 Support'] },
];

export const COMPARISON_COLUMNS = ['Trial', 'Clinic', 'Hospital', 'Network'];
export const HOSPITAL_COLUMN = 2;

/** ✔ = included, — = not included, anything else is shown as text */
export const COMPARISON_ROWS = [
  ['AI Chest X-ray', '✔', '✔', '✔', '✔'],
  ['AI CT Scan', '—', '✔', '✔', '✔'],
  ['AI MRI', '—', '✔', '✔', '✔'],
  ['DICOM Support', '✔', '✔', '✔', '✔'],
  ['Heatmap Visualization', '—', '✔', '✔', '✔'],
  ['Confidence Score', '✔', '✔', '✔', '✔'],
  ['Report Generation', '✔', '✔', '✔', '✔'],
  ['PACS Integration', '—', '—', '✔', '✔'],
  ['HIMS Integration', '—', '—', '✔', '✔'],
  ['Dedicated Manager', '—', '—', '—', '✔'],
  ['Support', 'Email', 'Email', 'Priority', '24×7'],
];

export const RADIOLOGY_PLANS = [
  { name: 'Early Access', desc: 'Full beta access while we refine the platform with your feedback.', light: true, button: 'Request Early Access', plan: 'Early Access', features: ['CT & MRI analysis', 'Critical result alerting', 'Auto-report generation', 'DICOM & PACS integration', 'Direct line to our product team'] },
  { name: 'Pro', desc: 'For individual radiologists and small practices.', button: 'Request Access', plan: 'pro', features: ['Unlimited studies', 'All modalities', 'Longitudinal comparison', 'Priority support'] },
  { name: 'Department', desc: 'For hospital radiology departments and health systems.', button: 'Request Access', plan: 'department', features: ['Everything in Pro', 'On-premise deployment', 'HL7 / FHIR integration'] },
];

export const ENTERPRISE_FEATURES = [
  { title: 'Custom BAA', text: 'Full DPDP Business Associate Agreement tailored to your org.' },
  { title: 'On-Premise Option', text: 'Deploy within your own infrastructure for maximum data control.' },
  { title: 'Named CSM', text: 'Dedicated Customer Success Manager and implementation team.' },
  { title: 'Volume Pricing', text: 'Significant per-seat discounts at 50+, 200+, and 1000+ physicians.' },
];

export const FAQS = [
  { q: 'Is there really no credit card required for the free trial?', a: "Correct. The 14-day trial is fully functional with no payment information required. You'll be prompted to choose a plan only when the trial ends." },
  { q: 'How does EHR integration work?', a: "We integrate via certified FHIR APIs and EHR App Marketplace listings. Setup typically takes under 48 hours with our integration team's support." },
  { q: 'Can I cancel anytime?', a: 'Yes. Monthly plans can be cancelled at any time. Annual plans are refundable on a pro-rated basis within the first 90 days.' },
];
