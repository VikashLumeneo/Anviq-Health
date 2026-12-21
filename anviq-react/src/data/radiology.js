/** Content of the ANVIQ Radiologist page */

export const CAPABILITIES = [
  { title: 'CT, X-ray & MRI Processing', text: 'Abdominal organ analysis (liver, kidney, pancreas, colon), X-ray fracture detection across ribcage, pelvis, and tibia, and MRI-based knee ligament assessment (ACL/MCL), at sub-specialist grade accuracy.' },
  { title: 'Critical Finding Alerts', text: 'Every AI-generated report automatically includes a Findings Requiring Action section, highlighting abnormal results that need radiologist review before sign-off.' },
  { title: 'Auto-Report Generation', text: 'ACR-template-compliant reports pre-populated with AI findings. Radiologist edits and signs in minutes, not 30.' },
  { title: 'DICOM & PACS Native', text: 'Integrates directly into your existing PACS workflow as an AI overlay. No data migration required.' },
  { title: 'Longitudinal Comparison', text: 'Automatically compare to prior studies in PACS and highlight interval changes, nodule growth, lesion resolution, and disease progression.' },
];

export const REPORT_STATS = [
  { label: 'Total lesions', value: '20' },
  { label: 'Largest lesion', value: '7.2 cm', hot: true },
  { label: 'Small range', value: '~2–5 mm' },
  { label: 'Morphology', value: 'Heterogeneous' },
  { label: 'Margins', value: 'Ill-defined', wide: true },
];

export const REPORT_ORGANS = [
  ['Lymph nodes', 'No adenopathy'],
  ['Pancreas', 'Normal'],
  ['Kidneys', 'Normal bilateral'],
  ['Ascites', 'None'],
  ['Gallbladder', 'Unremarkable'],
  ['Spleen', 'Normal'],
  ['Lung bases', 'Clear'],
  ['Bones', 'Unremarkable'],
];

/** status: 'available' | 'new' */
export const MODALITIES = [
  {
    id: 'ct',
    label: 'CT Scan',
    items: [
      { status: 'available', title: 'Abdominal Organ', text: 'Liver, Pancreas, Kidney, and Colon analysis including HCC, hemangioma, renal cell carcinoma, pancreatic IPMN, and colorectal cancer detection.' },
      { status: 'new', title: 'Ribcage Fractures', text: 'Hairline and compound fracture detection across the ribcage.' },
      { status: 'new', title: 'Pelvic Fractures', text: 'Hairline and compound fracture detection across the pelvis.' },
      { status: 'new', title: 'Tibia Fractures', text: 'Hairline and compound fracture detection of the tibia.' },
    ],
  },
  {
    id: 'ultrasound',
    label: 'ULTRASOUND',
    items: [
      { status: 'available', title: 'Fatty Liver', text: 'Hepatic steatosis grading and liver fat assessment.' },
      { status: 'available', title: 'Kidney Stones', text: 'Nephrolithiasis detection and stone localization.' },
      { status: 'available', title: 'Gallbladder', text: 'Cholelithiasis detection and gallbladder evaluation.' },
    ],
  },
  {
    id: 'xray',
    label: 'X-Ray',
    isNew: true,
    items: [{ status: 'new', title: 'Bones / Joints', text: 'Basic fracture detection across bones and joints.' }],
  },
  {
    id: 'mri',
    label: 'MRI',
    items: [{ status: 'new', title: 'Knee MRI', text: 'ACL and MCL tear detection.' }],
  },
];
