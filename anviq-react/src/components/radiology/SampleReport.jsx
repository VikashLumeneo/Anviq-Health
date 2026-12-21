import Container from '../ui/Container';
import { REPORT_ORGANS, REPORT_STATS } from '../../data/radiology';
import { cn } from '../../lib/cn';

/** "See what the AI generates" – example radiology report card */
export default function SampleReport() {
  return (
    <section className="bg-surface py-[120px]">
      <Container className="max-768:px-[18px] max-480:px-[18px]">
        <div className="mx-auto -mt-[70px] mb-[60px] max-w-[760px] text-center">
          <div className="inline-flex items-center justify-center rounded-btn bg-primary-soft px-[18px] py-2 text-[14px] font-semibold text-primary">Sample Output</div>
          <h2 className="mb-4 mt-5 text-[48px] font-bold max-768:text-[34px]">See what the AI generates</h2>
          <p className="text-[18px] leading-[1.7] text-muted">
            Every report includes structured findings, organ status, and a flagged alert for any abnormal results requiring action.
          </p>
        </div>

        <div className="mx-auto max-w-[1000px] overflow-hidden rounded-lg border border-line bg-white">
          {/* header */}
          <div className="flex flex-wrap items-center justify-between gap-4 bg-onyx px-8 py-[26px] max-768:px-[18px]">
            <div className="flex items-center gap-3.5">
              <span className="grid h-[46px] w-[46px] place-items-center rounded-[14px] border border-white/20 bg-white/[.12] text-[.85rem] text-white/65">
                <i className="bi bi-activity" aria-hidden="true" />
              </span>
              <div>
                <h3 className="text-[1.2rem] font-extrabold text-white">ANVIQ Radiologist</h3>
                <span className="text-[.85rem] text-white/65">AI Radiology Report</span>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-btn border border-white/[.18] bg-white/10 px-3.5 py-[7px] text-[.82rem] font-bold text-white">
                <i className="bi bi-person-bounding-box" aria-hidden="true" /> Abdominal CT
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-btn border border-primary-on-dark/40 bg-primary-on-dark/[.18] px-3.5 py-[7px] text-[.82rem] font-bold text-primary-on-dark">
                <i className="bi bi-stars" aria-hidden="true" /> AI-generated
              </span>
            </div>
          </div>

          {/* body */}
          <div className="grid grid-cols-[1fr_1fr] gap-6 px-8 py-[30px] max-768:grid-cols-1 max-768:px-[18px]">
            <div>
              <ReportTitle icon="bi-search">Key liver findings</ReportTitle>
              <div className="grid grid-cols-[1fr_1fr] gap-2.5">
                {REPORT_STATS.map((s) => (
                  <div
                    key={s.label}
                    className={cn(
                      'rounded-lg border px-4 py-3.5 transition-[transform,border-color] duration-[250ms] hover:-translate-y-0.5 hover:border-onyx/30',
                      s.hot ? 'border-primary-soft bg-primary-soft' : 'border-line bg-surface',
                      s.wide && 'col-span-2',
                    )}
                  >
                    <span className="block text-[.8rem] text-muted">{s.label}</span>
                    <strong className={cn('mt-1 block text-[1.2rem] font-black', s.hot ? 'text-primary-text' : 'text-ink')}>{s.value}</strong>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <ReportTitle icon="bi-heart-pulse">Organ status</ReportTitle>
              <ul className="overflow-hidden rounded-lg border border-line">
                {REPORT_ORGANS.map(([organ, status]) => (
                  <li key={organ} className="flex items-center justify-between gap-3 border-t border-line px-4 py-[11px] text-[.9rem] first:border-t-0 even:bg-surface">
                    <span className="text-muted">{organ}</span>
                    <b className="inline-flex items-center gap-2 font-bold text-onyx before:h-2 before:w-2 before:rounded-full before:bg-primary-on-dark before:content-['']">{status}</b>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 flex gap-4 rounded-lg border border-l-[5px] border-primary-soft border-l-primary bg-[linear-gradient(135deg,var(--color-action-primary-soft)_0%,#fff_100%)] px-[22px] py-5 max-768:col-auto max-768:flex-col">
              <div className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-btn bg-primary text-[1.1rem] text-white">
                <i className="bi bi-exclamation-triangle-fill" aria-hidden="true" />
              </div>
              <div>
                <div className="mb-1.5 font-black text-primary-text">Findings requiring action</div>
                <p className="text-[.95rem] leading-[1.7] text-muted">
                  Multiple liver lesions (~2–5 mm to <strong className="text-ink">7.2 cm dominant lesion</strong>). Heterogeneity
                  and ill-defined margins place <strong className="text-ink">metastatic disease high on the differential</strong>.
                  Multifocal HCC should also be considered.
                </p>
                <span className="mt-3 inline-flex items-center gap-2 rounded-btn bg-onyx px-3.5 py-[7px] text-[.82rem] font-extrabold text-white">
                  <i className="bi bi-arrow-right-circle" aria-hidden="true" /> Contrast-enhanced imaging recommended
                </span>
              </div>
            </div>
          </div>

          {/* footer */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line bg-surface px-8 py-4 text-[.8rem] text-subtle max-768:px-[18px]">
            <span className="inline-flex items-start gap-2">
              <i className="bi bi-info-circle" aria-hidden="true" /> AI-generated report for clinical correlation only. Not a substitute for professional medical judgment.
            </span>
            <strong className="text-onyx">ANVIQ Health · Built for radiologists</strong>
          </div>
        </div>
      </Container>
    </section>
  );
}

function ReportTitle({ icon, children }) {
  return (
    <h4 className="mb-3.5 flex items-center gap-2 text-[.78rem] font-extrabold uppercase text-primary-text">
      <i className={`bi ${icon}`} aria-hidden="true" /> {children}
    </h4>
  );
}
