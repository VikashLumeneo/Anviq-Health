/** Content of the Terms & Conditions page (rendered by components/legal) */
import { Link } from 'react-router-dom';
import { Chips, ContactGrid, List, Note, Rights, Table } from '../../components/legal/LegalBlocks';

export const TERMS = {
  hero: {
    "eyebrow": "Legal · Terms",
    "title": "Terms & Conditions",
    "subtitle": "The rules for using the ANVIQ website and our AI clinical intelligence platform: ANVIQ Scribe, Rx, Radiologist and Receptionist.",
    "meta": [
      {
        "icon": "bi-calendar3",
        "text": "Last updated: 28 September 2026"
      },
      {
        "icon": "bi-geo-alt",
        "text": "Governed by the laws of India"
      },
      {
        "icon": "bi-clock",
        "text": "7 min read"
      }
    ]
  },
  glance: [
    {
      "icon": "bi-hospital",
      "title": "For healthcare professionals",
      "text": "ANVIQ is built for clinicians, clinics and hospitals, not for personal medical use."
    },
    {
      "icon": "bi-person-check",
      "title": "AI assists, doctors decide",
      "text": "Every AI note, report or prescription must be reviewed by a qualified professional."
    },
    {
      "icon": "bi-shield-lock",
      "title": "Keep your account safe",
      "text": "You are responsible for your login and for activity under your account."
    },
    {
      "icon": "bi-file-earmark-lock",
      "title": "Your data stays yours",
      "text": "Clinical data you enter belongs to your organisation. See our Privacy Policy."
    }
  ],
  sections: [
    {
      id: 'tc-accept',
      title: "Acceptance of terms",
      toc: "Acceptance of terms",
      body: (
        <>
        <p>By visiting this website, filling in a form, or using any ANVIQ product, you agree to these Terms & Conditions. If you use ANVIQ on behalf of a clinic or hospital, you confirm that you are allowed to accept these terms for that organisation. If you do not agree, please do not use the website or the platform.</p>
        </>
      ),
    },
    {
      id: 'tc-services',
      title: "Our services",
      toc: "Our services",
      body: (
        <>
        <p>ANVIQ provides AI tools that support clinical work:</p>
        <Chips items={[{"icon": "bi-mic", "text": "ANVIQ Scribe: ambient clinical notes"}, {"icon": "bi-capsule", "text": "ANVIQ Rx: e-prescriptions"}, {"icon": "bi-lungs", "text": "ANVIQ Radiologist: imaging AI"}, {"icon": "bi-person-badge", "text": "ANVIQ Receptionist: patient registration"}]} />
        <p>Some products or features may be in early access or "coming soon" and can change before full release.</p>
        </>
      ),
    },
    {
      id: 'tc-eligibility',
      title: "Who can use ANVIQ",
      toc: "Who can use ANVIQ",
      body: (
        <>
        <p>The platform is for licensed healthcare professionals, healthcare organisations and staff they authorise. You must be at least 18 years old and follow all laws, regulations and professional standards that apply to your practice.</p>
        </>
      ),
    },
    {
      id: 'tc-accounts',
      title: "Accounts & trials",
      toc: "Accounts & trials",
      body: (
        <>
        <List check><li>Give accurate details when you sign up or request early access</li><li>Keep your password private and tell us straight away if you think your account is misused</li><li>You are responsible for everything done through your account</li><li>Free trials (for example, 14 days) are for evaluation. At the end, you can choose a paid plan or stop</li><li>Plan details and pricing for Clinic, Hospital and Network are agreed separately with our team</li></List>
        </>
      ),
    },
    {
      id: 'tc-ai',
      title: "AI-generated content",
      toc: "AI-generated content",
      body: (
        <>
        <p>ANVIQ uses artificial intelligence to draft clinical notes, prescriptions, ICD codes, reports, alerts and summaries. AI can make mistakes or miss information.</p>
        <Note icon="bi-exclamation-triangle">All AI output must be reviewed, corrected where needed, and approved by a qualified healthcare professional before it is used for patient care, shared with a patient, or submitted for billing.</Note>
        </>
      ),
    },
    {
      id: 'tc-medical',
      title: "Medical disclaimer",
      toc: "Medical disclaimer",
      body: (
        <>
        <p>ANVIQ is a support tool. It does not give medical advice, diagnose conditions, or replace clinical judgement, and it is not an emergency service. All clinical decisions remain the responsibility of the treating healthcare professional.</p>
        </>
      ),
    },
    {
      id: 'tc-data',
      title: "Data & privacy",
      toc: "Data & privacy",
      body: (
        <>
        <p>Patient and clinical data entered into ANVIQ belongs to your organisation, and we process it only to provide the service. You are responsible for having the right consent to record and process patient information. How we handle personal data, including website form details, is explained in our <Link to="/privacy">Privacy Policy</Link>.</p>
        </>
      ),
    },
    {
      id: 'tc-acceptable',
      title: "Acceptable use",
      toc: "Acceptable use",
      body: (
        <>
        <p>You agree not to:</p>
        <List><li>Try to access accounts, systems or data you are not authorised to use</li><li>Copy, reverse-engineer or resell the platform or its AI models</li><li>Upload malware or interfere with how the service works</li><li>Send spam or automated submissions through our website forms</li><li>Use ANVIQ in any way that breaks the law or harms patients' privacy</li></List>
        </>
      ),
    },
    {
      id: 'tc-ip',
      title: "Intellectual property",
      toc: "Intellectual property",
      body: (
        <>
        <p>The ANVIQ name, logo, software, AI models, designs and website content belong to ANVIQ and are protected by law. You receive a limited right to use the platform for your organisation's work while your account is active.</p>
        </>
      ),
    },
    {
      id: 'tc-availability',
      title: "Availability & changes",
      toc: "Availability & changes",
      body: (
        <>
        <p>We work to keep ANVIQ available and reliable, but we cannot promise it will never be interrupted. We may update, improve or change features, and carry out maintenance. Where possible, we will give notice of changes that affect you. Uptime commitments (for example, 99.9% SLA on the Network plan) apply only when agreed in writing.</p>
        </>
      ),
    },
    {
      id: 'tc-liability',
      title: "Limitation of liability",
      toc: "Limitation of liability",
      body: (
        <>
        <p>As far as the law allows, ANVIQ is not liable for indirect or consequential losses, such as lost profits, business interruption or data loss, or for clinical outcomes that result from using the platform. Nothing in these terms limits liability that cannot be limited under Indian law.</p>
        </>
      ),
    },
    {
      id: 'tc-termination',
      title: "Suspension & termination",
      toc: "Suspension & termination",
      body: (
        <>
        <p>You can stop using ANVIQ at any time. We may suspend or close an account if these terms are broken, or if continued access creates a legal, security or operational risk. After closure, we handle your organisation's data as described in our agreement and Privacy Policy.</p>
        </>
      ),
    },
    {
      id: 'tc-updates',
      title: "Updates to these terms",
      toc: "Updates to these terms",
      body: (
        <>
        <p>We may update these terms from time to time. The "Last updated" date at the top shows the latest version. If you keep using ANVIQ after an update, you accept the new terms.</p>
        </>
      ),
    },
    {
      id: 'tc-law',
      title: "Governing law",
      toc: "Governing law",
      body: (
        <>
        <p>These terms are governed by the laws of India. Any dispute will be handled by the competent courts of India.</p>
        </>
      ),
    },
    {
      id: 'tc-contact',
      title: "Contact",
      toc: "Contact", contact: true,
      body: (
        <>
        <p>Questions about these terms? Get in touch.</p>
        <ContactGrid items={[{"icon": "bi-envelope", "label": "Email", "value": "support@arogyalabs.ai", "href": "mailto:support@arogyalabs.ai"}, {"icon": "bi-globe", "label": "Website", "value": "arogyalabs.ai", "href": "https://arogyalabs.ai"}, {"icon": "bi-building", "label": "Company", "value": "ANVIQ", "href": null}]} />
        </>
      ),
    },
  ],
};
