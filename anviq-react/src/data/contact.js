/** Content of the Contact Support page */

export const CONTACT_HERO = {
  eyebrow: 'Support Center',
  title: 'How can we help you today?',
  subtitle:
    'Setting up ANVIQ, onboarding your clinical team, fixing a workflow, or planning a hospital rollout. Our team is here to help.',
  meta: [
    { icon: 'bi-lightning-charge', text: 'Replies within 24 hours' },
    { icon: 'bi-people', text: 'Real product specialists' },
    { icon: 'bi-shield-check', text: 'DPDP compliant' },
  ],
};

/** Cards under the hero: clicking one picks that topic in the form */
export const HELP_TOPICS = [
  { topic: 'Technical support', icon: 'bi-tools', title: 'Technical Support', text: 'Help with Scribe, Rx, Radiologist, Receptionist, integrations, access or unexpected issues.', cta: 'Ask a question' },
  { topic: 'Product onboarding', icon: 'bi-rocket-takeoff', title: 'Product Onboarding', text: 'Setup, team accounts, deployment planning, configuration and best practices.', cta: 'Get set up' },
  { topic: 'Enterprise & hospitals', icon: 'bi-hospital', title: 'Enterprise & Hospitals', text: 'Large rollouts, custom integrations, procurement, compliance reviews and licensing.', cta: 'Talk to us' },
  { topic: 'Billing & subscriptions', icon: 'bi-credit-card', title: 'Billing & Subscriptions', text: 'Invoices, renewals, payments, upgrades and account management.', cta: 'Billing help' },
];

/** Topic chips in the form, with quick suggestions that can be added to the message */
export const TOPICS = [
  { value: 'Technical support', label: 'Technical', icon: 'bi-tools', suggestions: ["I can't log in to my account", 'Recording is not starting', 'Report is not generating'] },
  { value: 'Product onboarding', label: 'Onboarding', icon: 'bi-rocket-takeoff', suggestions: ['How do I add my team?', 'Help me set up templates', 'Can we book a training session?'] },
  { value: 'Enterprise & hospitals', label: 'Enterprise', icon: 'bi-hospital', suggestions: ['We want to connect our PACS / HIMS', 'Pricing for 50+ doctors', 'Security & compliance review'] },
  { value: 'Billing & subscriptions', label: 'Billing', icon: 'bi-credit-card', suggestions: ['I need an invoice', 'Upgrade my plan', 'Cancel my subscription'] },
  { value: 'Security & privacy', label: 'Security', icon: 'bi-shield-lock', suggestions: ['Report a vulnerability', 'Request deletion of my data', 'Where is my data stored?'] },
  { value: 'Something else', label: 'Other', icon: 'bi-three-dots', suggestions: ['I have a partnership idea', 'Press / media enquiry', 'Feedback about ANVIQ'] },
];

export const MESSAGE_MAX = 2000;

export const NEXT_STEPS = [
  { icon: 'bi-inbox', title: 'We get your message', text: 'It goes straight to our support inbox.' },
  { icon: 'bi-person-check', title: 'A specialist picks it up', text: 'Matched to the topic you chose.' },
  { icon: 'bi-reply', title: 'You get a reply by email', text: 'Usually within 24 hours.', hot: true },
];

export const SUPPORT_EMAIL = 'solutions@arogyalabs.ai';

export const EMAIL_COVERS = [
  { icon: 'bi-headset', text: 'Support' },
  { icon: 'bi-briefcase', text: 'Partnerships' },
  { icon: 'bi-receipt', text: 'Billing' },
  { icon: 'bi-stars', text: 'Success' },
];

export const RESPONSE_TIMES = [
  { big: '24h', title: 'Technical requests', text: 'First response target for most support tickets.' },
  { big: '48h', title: 'Billing issues', text: 'Investigation and resolution response window.' },
  { big: 'Priority', title: 'Security reports', text: 'Immediate review and escalation.', hot: true },
];
