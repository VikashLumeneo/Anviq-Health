/** The animated phone contents for each product hero */
import PhoneMock, { Appear, PmButton, PmRow, PmText, Waveform } from './PhoneMock';

const glassCard = 'rounded-btn border border-white/[.16] bg-white/[.09] text-white';

export function ScribeMock() {
  return (
    <PhoneMock title="Live Consultation" meta="04:12" live>
      <div className="rounded-btn border border-white/10 bg-black/35 px-3.5 py-3">
        <Waveform className="h-[34px]" />
        <div className="mt-2 flex justify-between text-[.66rem] font-semibold text-white/65">
          <span>Recording</span>
          <span>हिंदी + English</span>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <Appear step={1} className="flex items-end gap-1.5 text-[.74rem] font-semibold">
          <b className="grid h-[22px] w-[22px] flex-none place-items-center rounded-full bg-muted text-[.6rem] text-white">Dr</b>
          <span className="rounded-[12px_12px_12px_3px] border border-white/[.16] bg-white/[.09] px-[11px] py-[7px] text-white">Kab se khansi hai?</span>
        </Appear>
        <Appear step={2} className="flex items-end gap-1.5 self-end text-[.74rem] font-semibold">
          <span className="rounded-[12px_12px_3px_12px] bg-primary-on-dark/[.22] px-[11px] py-[7px] text-surface">Paanch din se, raat ko zyada</span>
          <b className="grid h-[22px] w-[22px] flex-none place-items-center rounded-full bg-primary text-[.6rem] text-white">Pt</b>
        </Appear>
      </div>

      <div className={`${glassCard} flex flex-col gap-[7px] p-3`}>
        <div className="flex items-center justify-between text-[.78rem] font-extrabold">
          <span>SOAP Note</span>
          <em className="inline-flex items-center gap-1 text-[.66rem] not-italic text-primary-on-dark">
            Generating<i className="h-1.5 w-1.5 animate-[pm-blink_1s_infinite] rounded-full bg-primary-on-dark" />
          </em>
        </div>
        {[
          ['S', 'Cough × 5 days, worse at night'],
          ['O', 'Temp 99.1°F · SpO₂ 97%'],
          ['A', 'Acute bronchitis'],
          ['P', 'Rx + follow-up in 5 days'],
        ].map(([letter, text], i) => (
          <Appear key={letter} step={i + 3} className="flex items-center gap-2 text-[.72rem] text-white/[.66]">
            <u className="grid h-5 w-5 flex-none place-items-center rounded-tag bg-primary/[.22] text-[.66rem] font-extrabold text-primary-on-dark no-underline">
              {letter}
            </u>
            {text}
          </Appear>
        ))}
      </div>

      <PmButton>Review &amp; Send</PmButton>
    </PhoneMock>
  );
}

const MEDS = [
  ['Aspirin 75mg', '1-0-0 · After food · 30 days'],
  ['Atorvastatin 40mg', '0-0-1 · Bedtime · 30 days'],
  ['Metoprolol 25mg', '1-0-1 · 30 days'],
];

export function RxMock() {
  return (
    <PhoneMock title="e-Prescription" meta="Rx">
      <PmRow className="rounded-btn px-3 py-2.5">
        <span className="grid h-[34px] w-[34px] flex-none place-items-center rounded-full bg-primary-on-dark/25 text-[.72rem] font-extrabold text-white">RK</span>
        <PmText title="Ramesh Kumar, 58M" sub="Allergy: Penicillin" />
      </PmRow>
      {MEDS.map(([name, dose], i) => (
        <Appear key={name} step={i + 1}>
          <PmRow>
            <span className="grid h-[22px] w-[22px] flex-none place-items-center rounded-tag bg-primary-on-dark/25 text-[.68rem] font-extrabold text-white">{i + 1}</span>
            <PmText title={name} sub={dose} />
          </PmRow>
        </Appear>
      ))}
      <Appear step={4} className="flex items-center gap-[7px] rounded-sm border-l-[3px] border-primary bg-primary/[.18] px-[11px] py-[7px] text-[.7rem] font-bold text-primary-on-dark">
        <i className="bi bi-exclamation-triangle-fill" /> Avoid grapefruit with Atorvastatin
      </Appear>
      <Appear step={5} className="flex items-center gap-[7px] rounded-sm bg-primary-on-dark/[.16] px-[11px] py-[7px] text-[.7rem] font-bold text-primary-on-dark">
        <i className="bi bi-check-circle-fill" /> Interaction check complete
      </Appear>
      <div className="flex gap-1.5">
        {['PDF', 'WhatsApp', 'SMS'].map((c) => (
          <span key={c} className="rounded-btn border border-white/[.16] bg-white/[.09] px-2.5 py-1 text-[.66rem] font-bold text-white">{c}</span>
        ))}
      </div>
      <PmButton>Send to Patient</PmButton>
    </PhoneMock>
  );
}

const FINDINGS = [
  { title: 'Pulmonary nodule', sub: 'Right upper lobe', conf: '94%', tone: 'hot' },
  { title: 'Mild pleural effusion', sub: 'Left base', conf: '81%' },
  { title: 'Heart & mediastinum', sub: 'Within normal limits', conf: 'Normal', tone: 'normal' },
];
const CONF_TONE = {
  hot: 'bg-primary/25 text-primary-on-dark',
  normal: 'bg-white/[.12] text-white/80',
  default: 'bg-primary-on-dark/20 text-primary-on-dark',
};

export function RadiologyMock() {
  return (
    <PhoneMock title="Chest CT · AI Analysis">
      {/* simplified chest scan with a sweeping AI line */}
      <div className="relative h-[140px] overflow-hidden rounded-btn border border-white/10 bg-black/35">
        <span className="absolute left-[12%] top-[22px] h-[76%] w-[34%] rounded-[55%_40%_45%_60%/45%_45%_60%_60%] border border-white/[.18] bg-[radial-gradient(ellipse_at_50%_40%,rgba(255,255,255,.28),rgba(20,19,20,.08)_70%)]" />
        <span className="absolute right-[12%] top-[22px] h-[76%] w-[34%] rounded-[40%_55%_60%_45%/45%_45%_60%_60%] border border-white/[.18] bg-[radial-gradient(ellipse_at_50%_40%,rgba(255,255,255,.28),rgba(20,19,20,.08)_70%)]" />
        <span className="absolute bottom-2.5 left-1/2 top-3.5 -ml-[5px] w-2.5 rounded-md bg-[repeating-linear-gradient(180deg,rgba(255,255,255,.35)_0_9px,transparent_9px_13px)]" />
        <span className="absolute inset-x-0 top-0 h-9 animate-pm-sweep border-b border-primary-on-dark/80 bg-[linear-gradient(180deg,transparent,color-mix(in_srgb,var(--color-on-dark-accent)_35%,transparent),transparent)]" />
        <span className="absolute right-[22%] top-[38px]">
          <i className="block h-[26px] w-[26px] rounded-full border-2 border-primary" />
          <em className="absolute left-8 top-[3px] whitespace-nowrap rounded-tag bg-primary px-[7px] py-0.5 text-[.62rem] font-extrabold not-italic text-white">8 mm</em>
        </span>
        <span className="absolute bottom-[9px] left-2.5 rounded-btn border border-primary-on-dark/40 bg-primary-on-dark/[.16] px-[9px] py-[3px] text-[.62rem] font-bold text-primary-on-dark">
          AI scanning…
        </span>
      </div>

      {FINDINGS.map((f, i) => (
        <Appear key={f.title} step={i + 1}>
          <PmRow className="justify-between">
            <PmText title={f.title} sub={f.sub} />
            <span className={`flex-none rounded-btn px-[9px] py-[3px] text-[.66rem] font-extrabold ${CONF_TONE[f.tone || 'default']}`}>{f.conf}</span>
          </PmRow>
        </Appear>
      ))}
      <Appear step={4} className="flex items-center gap-[7px] rounded-sm border-l-[3px] border-primary bg-primary/[.18] px-[11px] py-[7px] text-[.7rem] font-bold text-primary-on-dark">
        <i className="bi bi-bell-fill" /> Abnormal finding flagged for review
      </Appear>
      <PmButton>Generate Report</PmButton>
    </PhoneMock>
  );
}

const ID_FIELDS = [
  ['First Name', 'Aarush'],
  ['Date of Birth', '13/03/2003'],
  ['Gender', 'Male'],
  ['Aadhaar No.', 'XXXX XXXX 4560'],
];

export function ReceptionistMock() {
  return (
    <PhoneMock title="New Patient Registration" meta="OPD">
      {/* Aadhaar card being scanned */}
      <div className="relative overflow-hidden rounded-btn border-2 border-dashed border-primary bg-primary/[.08] p-3.5">
        <div className="rounded-[9px] bg-primary px-[13px] py-[11px] text-white">
          <div className="mb-1.5 flex justify-between text-[.56rem] font-bold tracking-[.06em] opacity-80">
            <span>GOVERNMENT OF INDIA</span>
            <span>AADHAAR</span>
          </div>
          <strong className="block text-[.85rem]">Aarush Deo</strong>
          <small className="mt-0.5 block text-[.64rem] opacity-80">DOB: 13/03/2003 · Male</small>
          <small className="mt-1 block text-[.64rem] tracking-[.15em] opacity-80">XXXX XXXX 4560</small>
        </div>
        <span className="absolute inset-x-2 top-2 h-0.5 animate-pm-id-scan bg-primary" />
        <span className="mt-[9px] inline-block rounded-btn border border-primary/35 bg-primary/20 px-[9px] py-[3px] text-[.62rem] font-bold text-primary-on-dark">
          Reading card…
        </span>
      </div>

      {ID_FIELDS.map(([label, value], i) => (
        <Appear key={label} step={i + 1}>
          <PmRow className="justify-between rounded-sm px-3 py-2 text-[.72rem]">
            <span className="text-white/[.66]">{label}</span>
            <strong className="text-[.75rem] text-white">{value}</strong>
          </PmRow>
        </Appear>
      ))}
      <Appear step={5} className="flex items-center gap-[7px] rounded-sm bg-primary-on-dark/[.16] px-[11px] py-[7px] text-[.7rem] font-bold text-primary-on-dark">
        <i className="bi bi-check-circle-fill" /> Added to OPD queue · Token #14
      </Appear>
      <PmButton>Submit &amp; Register</PmButton>
    </PhoneMock>
  );
}
