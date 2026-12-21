import { useEffect, useRef, useState } from 'react';
import { LegalHero } from '../components/legal/PageIntro';
import HelpTopics from '../components/contact/HelpTopics';
import ContactForm from '../components/contact/ContactForm';
import ContactSidebar from '../components/contact/ContactSidebar';
import ResponseTimes from '../components/contact/ResponseTimes';
import ContactFaq from '../components/contact/ContactFaq';
import Section from '../components/ui/Section';
import { CONTACT_HERO, TOPICS } from '../data/contact';
import { MobileLegalHero } from '../components/legal/mobile/MobileLegalPage';
import { MobileHelpTopics, MobileResponseTimes } from '../components/contact/mobile/MobileContactParts';
import { useIsMobile } from '../hooks/useIsMobile';

export default function ContactSupport() {
  const isMobile = useIsMobile();
  const [topic, setTopic] = useState(TOPICS[0].value);
  const [flashing, setFlashing] = useState(false);
  const formRef = useRef(null);
  const timers = useRef([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // topic card clicked: pick that topic, scroll to the form, flash its border, focus the name field
  const pickTopic = (value) => {
    setTopic(value);
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setFlashing(true);
    timers.current.push(
      setTimeout(() => setFlashing(false), 1200),
      setTimeout(() => document.getElementById('csName')?.focus({ preventScroll: true }), 500),
    );
  };

  return (
    <>
      {isMobile ? <MobileLegalHero {...CONTACT_HERO} /> : <LegalHero {...CONTACT_HERO} />}
      {isMobile ? <MobileHelpTopics onPick={pickTopic} /> : <HelpTopics onPick={pickTopic} />}
      <Section id="csFormSection" containerClassName="grid grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] items-stretch gap-7 max-1024:grid-cols-1">
        <ContactForm ref={formRef} topic={topic} onTopicChange={setTopic} flashing={flashing} />
        <ContactSidebar />
      </Section>
      {isMobile ? <MobileResponseTimes /> : <ResponseTimes />}
      <ContactFaq />
    </>
  );
}
