import Button from '../../ui/Button';
import MobileProductHero from '../../mobile/MobileProductHero';
import { ReceptionistMock } from '../../product/mocks';
import { openSignupTab } from '../../../lib/constants';
import { HERO_TRUST } from '../../../data/receptionist';

/** Receptionist hero for phones (extra top space for the free-trial banner above the navbar) */
export default function MobileReceptionistHero({ onDemo }) {
  return (
    <MobileProductHero
      className="pt-[180px]"
      badge="✦ Patient Registration · Powered by AI"
      title="Register walk-in patients in seconds."
      subtitle="One photo of the patient’s Aadhaar, ABHA or License. No forms, no manual entry: registered in your HIS/EMR and in the queue before the next patient steps forward."
      actions={
        <>
          <Button size="lg" onClick={openSignupTab}>Start Free Trial ➟</Button>
          <Button size="lg" variant="ghost" onClick={onDemo} className="border-white/25 bg-white/5">Request a Demo</Button>
        </>
      }
      trust={HERO_TRUST}
      visual={<ReceptionistMock />}
    />
  );
}
