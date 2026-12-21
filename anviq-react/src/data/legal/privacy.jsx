/** Content of the Privacy Policy page (rendered by components/legal) */
import { Link } from 'react-router-dom';
import { Chips, ContactGrid, List, Note, Rights, Table } from '../../components/legal/LegalBlocks';

export const PRIVACY = {
  hero: {
    "eyebrow": "Legal · Privacy",
    "title": "Privacy Policy",
    "subtitle": "How ANVIQ collects, uses, stores and protects information when you visit this website, fill in a form, or use our AI healthcare products.",
    "meta": [
      {
        "icon": "bi-calendar3",
        "text": "Last updated: 28 September 2026"
      },
      {
        "icon": "bi-shield-check",
        "text": "Built for India's DPDP Act, 2023"
      },
      {
        "icon": "bi-clock",
        "text": "6 min read"
      }
    ]
  },
  glance: [
    {
      "icon": "bi-ban",
      "title": "We never sell your data",
      "text": "Personal and clinical data is never sold or used for advertising."
    },
    {
      "icon": "bi-envelope-check",
      "title": "Forms go only to our team",
      "text": "Early Access and Notify details are emailed to ANVIQ and used only to reply to you."
    },
    {
      "icon": "bi-cookie",
      "title": "No tracking cookies",
      "text": "This website does not use advertising or analytics cookies."
    },
    {
      "icon": "bi-person-check",
      "title": "You stay in control",
      "text": "Ask us any time to see, correct or delete your information."
    }
  ],
  sections: [
    {
      id: 'pp-collect',
      title: "Information we collect",
      toc: "Information we collect",
      body: (
        <>
        <p>We collect only what we need to run our services and reply to you:</p>
        <List><li><strong>Information you give us:</strong> your name, work email, specialty, organisation and the plan you are interested in, when you fill in a form, request a demo, contact support or create an account.</li><li><strong>Account and product data:</strong> login details and the content you create while using ANVIQ products (see section 3).</li><li><strong>Technical data:</strong> your IP address and basic browser information, which our hosting provider records in standard server logs, and which we use briefly to block spam.</li></List>
        </>
      ),
    },
    {
      id: 'pp-forms',
      title: "Website forms",
      toc: "Website forms",
      body: (
        <>
        <p>This website has two forms. Here is exactly what happens when you submit them:</p>
        <Table head={["Form", "What we collect", "What happens"]} rows={[[<><strong>Request Early Access</strong></>, <>First and last name, work email, specialty, selected plan, the page you were on</>, <>Sent by email to the ANVIQ team so we can contact you. You receive a confirmation email.</>], [<><strong>Notify me</strong> (Resources)</>, <>Work email, the page you were on</>, <>Added to our list to tell you when the Resources Hub launches. You receive a confirmation email.</>]]} />
        <Note icon="bi-info-circle">To stop automated spam, our server briefly keeps the number of requests from each IP address in memory (for about 10 minutes). It is not stored or linked to your profile.</Note>
        </>
      ),
    },
    {
      id: 'pp-clinical',
      title: "Healthcare & clinical data",
      toc: "Healthcare & clinical data",
      body: (
        <>
        <p>ANVIQ products (Scribe, Rx, Radiologist and Receptionist) may process clinical notes, audio transcripts, prescriptions, imaging and related patient information on behalf of clinics and hospitals. For this data, the healthcare organisation decides what is collected and why. ANVIQ processes it only on their instructions, to deliver the service, and under a separate agreement with that organisation.</p>
        <p>Patient data is never used for advertising and is never sold.</p>
        </>
      ),
    },
    {
      id: 'pp-use',
      title: "How we use information",
      toc: "How we use information",
      body: (
        <>
        <List check><li>Reply to early access, demo and support requests</li><li>Tell you about launches you asked to hear about</li><li>Provide, maintain and improve ANVIQ products</li><li>Keep the website and platform secure and prevent misuse</li><li>Meet our legal and regulatory obligations</li></List>
        <p>We will not send you marketing emails you did not ask for. Every launch email lets you unsubscribe.</p>
        </>
      ),
    },
    {
      id: 'pp-share',
      title: "Sharing & service providers",
      toc: "Sharing & service providers",
      body: (
        <>
        <p>We do not sell personal information. We share it only with providers that help us run our services, and only as much as they need:</p>
        <Chips items={[{"icon": "bi-hdd-network", "text": "Vercel: website hosting"}, {"icon": "bi-envelope", "text": "Google Workspace: email delivery"}, {"icon": "bi-cloud", "text": "Cloud infrastructure for ANVIQ products"}]} />
        <p>We may also share information when the law requires it, or to protect the safety and rights of our users and company.</p>
        </>
      ),
    },
    {
      id: 'pp-cookies',
      title: "Cookies & third-party content",
      toc: "Cookies & third-party content",
      body: (
        <>
        <p>This website does not set advertising or analytics cookies. To show fonts and icons, pages load files from Google Fonts and cdnjs (Cloudflare). When your browser downloads these files, those providers can see your IP address, as with any website request. If we add analytics in future, we will update this policy first.</p>
        </>
      ),
    },
    {
      id: 'pp-security',
      title: "Security",
      toc: "Security",
      body: (
        <>
        <p>Information is sent over encrypted HTTPS connections. Email passwords and keys are stored as protected server settings and never in the website code. Access to form submissions and product data is limited to people who need it. We review our safeguards regularly, but no system is completely risk-free.</p>
        </>
      ),
    },
    {
      id: 'pp-retention',
      title: "Data retention",
      toc: "Data retention",
      body: (
        <>
        <p>We keep form details only as long as we need them to respond to you and follow up on your request, or until you ask us to delete them. Product and clinical data is kept for as long as our agreement with the healthcare organisation and the law require.</p>
        </>
      ),
    },
    {
      id: 'pp-rights',
      title: "Your rights",
      toc: "Your rights",
      body: (
        <>
        <p>Under India's Digital Personal Data Protection Act, 2023 and other laws that apply to you, you can:</p>
        <Rights items={[{"icon": "bi-eye", "title": "Access", "text": "Know what data we hold about you"}, {"icon": "bi-pencil-square", "title": "Correct", "text": "Fix details that are wrong or incomplete"}, {"icon": "bi-trash3", "title": "Delete", "text": "Ask us to erase your information"}, {"icon": "bi-x-circle", "title": "Withdraw consent", "text": "Stop us contacting you at any time"}]} />
        <p>Email <a href="mailto:support@arogyalabs.ai">support@arogyalabs.ai</a> and we will reply within 30 days.</p>
        </>
      ),
    },
    {
      id: 'pp-transfer',
      title: "Where data is processed",
      toc: "Where data is processed",
      body: (
        <>
        <p>Our service providers may process information in India and other countries where they operate. When data is transferred, we rely on providers that use appropriate safeguards and follow the rules that apply under Indian law.</p>
        </>
      ),
    },
    {
      id: 'pp-children',
      title: "Children",
      toc: "Children",
      body: (
        <>
        <p>This website and our products are for healthcare professionals and organisations. We do not knowingly collect personal information from children through this website.</p>
        </>
      ),
    },
    {
      id: 'pp-changes',
      title: "Changes to this policy",
      toc: "Changes to this policy",
      body: (
        <>
        <p>We may update this policy when our services or the law change. The "Last updated" date at the top shows the latest version. For important changes, we will make it clear on this page.</p>
        </>
      ),
    },
    {
      id: 'pp-contact',
      title: "Contact & grievances",
      toc: "Contact & grievances", contact: true,
      body: (
        <>
        <p>Questions, requests or complaints about your data? We're here to help.</p>
        <ContactGrid items={[{"icon": "bi-envelope", "label": "Email", "value": "support@arogyalabs.ai", "href": "mailto:support@arogyalabs.ai"}, {"icon": "bi-globe", "label": "Website", "value": "arogyalabs.ai", "href": "https://arogyalabs.ai"}, {"icon": "bi-building", "label": "Company", "value": "ANVIQ", "href": null}]} />
        <Note icon="bi-info-circle">If you are not satisfied with our response, you may contact the Data Protection Board of India.</Note>
        </>
      ),
    },
  ],
};
