import SwipeRow from '../../mobile/SwipeRow';
import { MobileHeader, MobileSection } from '../../mobile/MobileSection';
import { BENEFITS } from '../../../data/receptionist';

/** "Why ANVIQ Receptionist" on phones: short intro, the 6 benefits swipe sideways */
export default function MobileWhyReceptionist() {
  return (
    <MobileSection className="bg-surface">
      <MobileHeader
        eyebrow="Why ANVIQ Receptionist?"
        title={<>The bottleneck that slows every OPD, <span className="text-primary">eliminated.</span></>}
      />
      <p className="mb-6 rounded-md border border-l-4 border-line border-l-primary bg-white px-4 py-3.5 text-[.9rem] leading-[1.65] text-muted">
        <strong className="text-ink">Every morning, the queue builds before the doors open.</strong> Receptionists type ID
        details one field at a time while patients wait. ANVIQ removes that bottleneck.
      </p>
      <SwipeRow label="Benefits">
        {BENEFITS.map((b) => (
          <div key={b.title} className="flex h-full flex-col rounded-md border border-line bg-white p-5">
            <span className="mb-4 grid h-11 w-11 place-items-center rounded-[14px] bg-primary-soft">
              <i className={`bi ${b.icon} text-[19px] text-primary`} aria-hidden="true" />
            </span>
            <h3 className="mb-2 text-[1.05rem] font-extrabold leading-[1.3] text-ink">{b.title}</h3>
            <p className="text-[.88rem] leading-[1.65] text-muted">{b.text}</p>
          </div>
        ))}
      </SwipeRow>
    </MobileSection>
  );
}
