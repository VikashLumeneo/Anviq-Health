/** Content of the Resources page */

export const HERO_CHIPS = ['Articles & Guides', 'Webinars', 'Industry Research', 'Product Updates'];

/** words that cycle in the "Now preparing: …" pill */
export const PREPARING_WORDS = ['Guides', 'Webinars', 'Research', 'Updates'];

export const CONTENT_TYPES = [
  {
    icon: 'guide',
    title: 'Articles & Guides',
    text: 'Step-by-step guides on ambient documentation, e-prescriptions and imaging AI, from setup to daily use.',
    tags: ['How-to', 'Best practices'],
  },
  {
    icon: 'webinar',
    title: 'Webinars',
    text: 'Live sessions and recordings with our product team and clinicians sharing how they use ANVIQ.',
    tags: ['Live', 'On-demand'],
  },
  {
    icon: 'research',
    title: 'Industry Research',
    text: 'Reports on AI adoption, documentation burden and digital health policy in Indian healthcare.',
    tags: ['Reports', 'Insights'],
  },
  {
    icon: 'updates',
    title: 'Product Updates',
    text: 'Release notes and new features across Scribe, Rx, Radiologist and Receptionist, in one place.',
    tags: ['Releases', 'Changelog'],
  },
];

export const EXPLORE_LINKS = [
  { to: '/scribe', tag: 'Available now', name: 'ANVIQ Scribe', text: 'Ambient AI that writes structured SOAP notes.' },
  { to: '/rx', tag: 'Available now', name: 'ANVIQ Rx', text: 'Complete, compliant e-prescriptions in seconds.' },
  { to: '/radiology', tag: 'Early access', name: 'ANVIQ Radiologist', text: 'Imaging AI that flags findings and drafts reports.' },
];
