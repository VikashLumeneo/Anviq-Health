/** "Quick answers" on the Contact Support page (answers contain links, so this is a .jsx file) */
import { Link } from 'react-router-dom';

export const CONTACT_FAQ = [
  {
    q: 'How do I start a free trial?',
    a: <>Click <strong>Start Free Trial</strong> at the top of any page. The 14-day trial needs no credit card.</>,
  },
  {
    q: 'Which languages does ANVIQ Scribe support?',
    a: 'Scribe supports 10+ Indian languages for ambient documentation. Contact us if you need a specific language.',
  },
  {
    q: 'Can ANVIQ connect to our EHR / HIMS / PACS?',
    a: 'Yes. The Hospital and Network plans include PACS and HIMS integration. Choose "Enterprise & hospitals" in the form and our team will plan it with you.',
  },
  {
    q: 'Is patient data safe?',
    a: (
      <>
        ANVIQ is built for India's DPDP Act. Patient data belongs to your organisation and is never sold. Read the{' '}
        <Link to="/privacy">Privacy Policy</Link> for details.
      </>
    ),
  },
  {
    q: 'How do I change or cancel my plan?',
    a: 'Send us a message with the topic "Billing & subscriptions" and we\'ll help you upgrade, downgrade or cancel.',
  },
];
