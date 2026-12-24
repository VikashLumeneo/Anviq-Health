import Section from '../ui/Section';
import Eyebrow from '../ui/Eyebrow';
import { CONFIRM_ROWS, REVIEW_FIELDS } from '../../data/receptionist';
import { cn } from '../../lib/cn';

/* ---------- phone frame ---------- */
function StepPhone({ step, title, children }) {
  return (
    <div className="relative w-[260px] max-w-full rounded-lg bg-white p-2 max-768:max-w-[260px] max-768:overflow-hidden">
      <div className="flex min-h-[496px] flex-col overflow-hidden rounded-lg bg-surface">
        <div className="flex items-center gap-2 bg-onyx px-4 py-3.5 text-[13px] font-bold text-white">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[11px] font-extrabold text-white">{step}</span>
          {title}
        </div>
        <div className="flex flex-1 flex-col p-4 max-768:p-3">{children}</div>
      </div>
    </div>
  );
}

const mockButton = 'pointer-events-none mt-auto flex items-center justify-center gap-2 rounded-btn p-3 text-center text-[13px] font-bold';
const valueClass = 'max-768:overflow-hidden max-768:text-ellipsis max-768:whitespace-nowrap max-768:text-right max-768:text-[10px]';

function ScanStep() {
  return (
    <StepPhone step={1} title="Take Photo">
      <div className="relative m-auto flex h-[190px] w-[190px] items-center justify-center overflow-hidden rounded-sm border-2 border-dashed border-primary bg-primary/[.04] p-[18px] text-center after:absolute after:-left-full after:top-0 after:h-full after:w-full after:animate-scan-move after:bg-[linear-gradient(90deg,transparent,color-mix(in_srgb,var(--color-action-primary)_22%,transparent),transparent)] after:content-['']">
        <div className="rounded-[8px] bg-primary px-3 py-2.5 text-left text-[9px] text-white">
          <div className="mb-1.5 flex items-start justify-between">
            <div className="text-[8px] font-bold tracking-[.05em] opacity-80">GOVERNMENT OF INDIA</div>
            <div className="text-[8px] opacity-60">AADHAAR</div>
          </div>
          <div className="mb-0.5 mt-1 text-[12px] font-bold">Aarush Deo</div>
          <div className="text-[9px] opacity-70">DOB: 13/03/2003 • Male</div>
          <div className="text-[10px] tracking-[.15em] opacity-75">XXXX XXXX 4560</div>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-center gap-1.5 text-[11px] font-semibold text-primary">
        <i className="bi bi-arrow-repeat" /> Reading card automatically...
      </div>
      <div className={cn(mockButton, 'border-[1.5px] border-line bg-white text-muted')}>Enter manually instead</div>
    </StepPhone>
  );
}

function ReviewStep() {
  return (
    <StepPhone step={2} title="Review & Submit">
      <div className="mb-3 text-[11px] font-bold">Review patient details</div>
      {REVIEW_FIELDS.map(([label, value]) => (
        <div key={label} className="mb-2 flex items-center justify-between rounded-tag border border-line bg-white px-3 py-[9px] text-[11px] max-768:gap-1 max-768:overflow-hidden max-768:px-2.5 max-768:py-2">
          <span className="text-subtle">{label}</span>
          <span className={cn('font-semibold text-ink', valueClass)}>{value}</span>
        </div>
      ))}
      <div className={cn(mockButton, 'bg-primary-hover text-white')}>Submit &amp; Register</div>
    </StepPhone>
  );
}

function ConfirmStep() {
  return (
    <StepPhone step={3} title="Registration Complete">
      <div className="text-center">
        <div className="mx-auto mb-2.5 flex h-10 w-10 items-center justify-center rounded-full bg-[color-mix(in_srgb,#2E7D5B_14%,#fff)] text-[18px] text-success">
          <i className="bi bi-check-lg" />
        </div>
        <div className="mb-2 text-[11px] font-bold uppercase text-success">Patient Registered</div>
        <div className="mb-0.5 text-[15px] font-bold">Aarush Deo</div>
        <div className="text-[11px] text-muted">Male • 13/03/2003</div>
      </div>
      <div>
        {CONFIRM_ROWS.map(([label, value]) => (
          <div key={label} className="flex justify-between border-b border-line py-[9px] last:border-b-0 max-768:gap-1 max-768:overflow-hidden max-768:px-2.5 max-768:py-2">
            <span className="text-[10px] uppercase tracking-[.06em] text-subtle">{label}</span>
            <span className={cn('text-[12px] font-bold text-ink', valueClass)}>{value}</span>
          </div>
        ))}
      </div>
      <div className={cn(mockButton, 'bg-primary-hover text-white')}>
        <i className="bi bi-plus-lg" /> Register Next Patient
      </div>
    </StepPhone>
  );
}

const STEPS = [
  { phone: <ScanStep />, title: 'Open the app. Take a photo.', text: "Point the camera at the patient's Aadhaar card, ABHA card, or driving license. ANVIQ reads the card automatically." },
  { phone: <ReviewStep />, title: 'All fields auto-filled.', text: 'Every field is pre-populated from the card. Edit anything if needed, then tap Register.' },
  { phone: <ConfirmStep />, title: 'Patient ID created instantly.', text: 'A new encounter is opened in your HIS/EMR, a token is assigned, and the patient is added to the OPD queue automatically.' },
];

function Arrow({ empty }) {
  return (
    <div className="mt-[220px] flex shrink-0 items-center justify-center text-[28px] text-primary max-992:hidden">
      {!empty && <i className="bi bi-arrow-right" />}
    </div>
  );
}

/** "From card scan to queue in 3 steps" – three phone screens (swipeable row on phones) */
export default function HowItWorksSteps() {
  return (
    <Section aria-label="How ANVIQ Receptionist works" className="bg-fade max-768:py-[60px]" containerClassName="max-768:px-4">
      <div className="mx-auto -mt-[50px] mb-14 max-w-[680px] text-center max-768:mb-7 max-768:mt-0">
        <Eyebrow>How It Works</Eyebrow>
        <h2 className="text-heading-1">
          From card scan to queue in <br />
          <span className="text-primary">3 steps</span>
        </h2>
        <p className="mx-auto mt-3 max-w-[640px] text-body-lg">The simplest patient registration workflow your front desk will ever use.</p>
      </div>

      <div className="flex w-full flex-nowrap items-start justify-center gap-7 max-992:flex-wrap max-768:flex-nowrap max-768:snap-x max-768:snap-mandatory max-768:items-stretch max-768:justify-start max-768:gap-4 max-768:overflow-x-auto max-768:overflow-y-hidden max-768:px-4 max-768:pb-6 max-768:pt-3 max-768:[scrollbar-width:none] max-768:[&::-webkit-scrollbar]:hidden">
        {STEPS.map((s, i) => (
          <div key={s.title} className="contents">
            <div className="flex w-[260px] min-w-[260px] shrink-0 flex-col items-center max-768:max-w-[260px] max-768:flex-[0_0_260px] max-768:snap-center">
              {s.phone}
              <div className="mt-[22px] max-w-[260px] text-center max-768:mt-3.5 max-768:max-w-full">
                <h3 className="mb-1.5 text-[15px] font-bold text-ink max-768:text-[.95rem]">{s.title}</h3>
                <p className="text-[13px] leading-[1.6] text-muted max-768:text-[.82rem]">{s.text}</p>
              </div>
            </div>
            {/* the original layout has an arrow plus an empty spacer between steps */}
            {i < STEPS.length - 1 && (
              <>
                <Arrow />
                <Arrow empty />
              </>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}
