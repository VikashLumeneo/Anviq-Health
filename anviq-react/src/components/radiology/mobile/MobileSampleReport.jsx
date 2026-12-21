import { useState } from 'react';
import AccordionItem from '../../mobile/Accordion';
import { MobileHeader, MobileSection } from '../../mobile/MobileSection';
import { REPORT_ORGANS, REPORT_STATS } from '../../../data/radiology';
import { cn } from '../../../lib/cn';

/** Sample report on phones: the alert first, key numbers in a grid, organ list folded away */
export default function MobileSampleReport() {
  const [organsOpen, setOrgansOpen] = useState(false);

  return (
    <MobileSection className="bg-surface">
      <MobileHeader
        eyebrow="Sample Output"
        title="See what the AI generates"
        text="Structured findings, organ status, and a flagged alert for any abnormal results."
      />

      <div className="overflow-hidden rounded-lg border border-line bg-white">
        <div className="flex items-center gap-3 bg-onyx px-4 py-4">
          <span className="grid h-10 w-10 place-items-center rounded-btn border border-white/20 bg-white/[.12] text-white/65">
            <i className="bi bi-activity" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <h3 className="text-[1.05rem] font-extrabold text-white">ANVIQ Radiologist</h3>
            <span className="text-[.78rem] text-white/65">Abdominal CT · AI-generated</span>
          </div>
        </div>

        <div className="flex flex-col gap-4 p-4">
          <div className="rounded-md border border-l-4 border-primary-soft border-l-primary bg-[linear-gradient(135deg,var(--color-action-primary-soft)_0%,#fff_100%)] p-4">
            <div className="mb-1.5 flex items-center gap-2 font-black text-primary-text">
              <i className="bi bi-exclamation-triangle-fill" aria-hidden="true" /> Findings requiring action
            </div>
            <p className="text-[.88rem] leading-[1.6] text-muted">
              Multiple liver lesions (~2–5 mm to <strong className="text-ink">7.2 cm dominant lesion</strong>). Ill-defined
              margins place <strong className="text-ink">metastatic disease high on the differential</strong>.
            </p>
            <span className="mt-3 inline-flex items-center gap-1.5 rounded-btn bg-onyx px-3 py-1.5 text-[.75rem] font-extrabold text-white">
              <i className="bi bi-arrow-right-circle" aria-hidden="true" /> Contrast-enhanced imaging recommended
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {REPORT_STATS.map((s) => (
              <div key={s.label} className={cn('rounded-md border px-3 py-2.5', s.hot ? 'border-primary-soft bg-primary-soft' : 'border-line bg-surface', s.wide && 'col-span-2')}>
                <span className="block text-[.72rem] text-muted">{s.label}</span>
                <strong className={cn('block text-[1.05rem] font-black', s.hot ? 'text-primary-text' : 'text-ink')}>{s.value}</strong>
              </div>
            ))}
          </div>

          <AccordionItem
            open={organsOpen}
            onToggle={() => setOrgansOpen((o) => !o)}
            title="Organ status"
            meta={`${REPORT_ORGANS.length} organs checked`}
            icon={<i className="bi bi-heart-pulse text-[1.2rem] text-primary-text" aria-hidden="true" />}
          >
            <ul className="overflow-hidden rounded-md border border-line">
              {REPORT_ORGANS.map(([organ, status]) => (
                <li key={organ} className="flex items-center justify-between gap-3 border-t border-line px-3 py-2 text-[.85rem] first:border-t-0 even:bg-surface">
                  <span className="text-muted">{organ}</span>
                  <b className="text-onyx">{status}</b>
                </li>
              ))}
            </ul>
          </AccordionItem>
        </div>

        <p className="border-t border-line bg-surface px-4 py-3 text-[.72rem] leading-[1.5] text-subtle">
          AI-generated report for clinical correlation only. Not a substitute for professional medical judgment.
        </p>
      </div>
    </MobileSection>
  );
}
