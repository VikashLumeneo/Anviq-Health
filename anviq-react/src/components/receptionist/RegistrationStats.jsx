import { INTEGRATIONS, STATS } from '../../data/receptionist';

/** Dark "Registration Time: 10 min → 60 sec" section */
export default function RegistrationStats() {
  return (
    <section className="relative overflow-hidden bg-onyx px-6 py-[88px] text-white max-768:px-5 max-768:py-14">
      <div className="mx-auto grid max-w-[1120px] grid-cols-2 items-center gap-16 max-768:grid-cols-1 max-768:gap-9">
        <div className="max-768:text-center">
          <h2 className="mb-4 text-[clamp(22px,2.5vw,30px)] font-bold uppercase text-primary">Registration Time</h2>
          <div className="mb-5 flex items-center gap-5 max-768:justify-center max-768:gap-3.5">
            <div className="text-[clamp(40px,5vw,60px)] font-extrabold leading-none text-white/40 line-through max-768:text-[38px]">10 min</div>
            <div className="text-[32px] text-white/40 max-768:text-[24px]">
              <i className="bi bi-arrow-right" />
            </div>
            <div className="text-[clamp(40px,5vw,60px)] font-extrabold leading-none text-primary max-768:text-[38px]">60 sec</div>
          </div>
          <div className="mb-8 text-[20px] font-bold text-white max-768:mb-6 max-768:text-[18px]">
            <span className="text-primary">Zero typing.</span> Zero forms. Zero wait.
          </div>
          <div className="mb-3.5 text-[12px] font-semibold uppercase tracking-[.08em] text-white/45">Integrates with your existing systems</div>
          <div className="flex flex-wrap gap-2 max-768:justify-center">
            {INTEGRATIONS.map((p) => (
              <div key={p} className="rounded-lg border border-white/20 bg-white/10 px-3.5 py-1.5 text-[13px] font-semibold text-white/85">{p}</div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-5 max-768:gap-3.5">
          {STATS.map((s) => (
            <div key={s.value} className="rounded-btn border border-white/[.12] bg-white/[.08] px-5 py-6 text-center max-768:px-3.5 max-768:py-5">
              <div className="mb-2 text-[40px] font-extrabold leading-none text-primary max-768:text-[32px]">{s.value}</div>
              <div className="text-[13px] leading-[1.5] text-white/65">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
