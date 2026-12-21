/**
 * Small animated pictures inside the "How it works" cards.
 * Each takes `play` (true once the section is in view) so the loops start together.
 */
import { Waveform } from './PhoneMock';
import { cn } from '../../lib/cn';

/** Recording: REC badge, audio bars, languages */
export function RecordVisual() {
  return (
    <>
      <span className="flex items-center gap-[7px] self-start text-[.72rem] font-extrabold tracking-[.08em] text-white">
        <i className="h-2 w-2 animate-sf-blink rounded-full bg-primary" /> REC 04:12
      </span>
      <Waveform bars={18} className="h-11" fast=".9s" extra={(n) => (n % 5 === 0 ? { animationDuration: '1.35s' } : {})} />
      <span className="text-[.74rem] text-white/60">हिंदी · English · தமிழ்</span>
    </>
  );
}

/** Document building itself line by line. rows: [{ tag, width }] */
export function DocVisual({ play, rows }) {
  return (
    <div className="flex flex-col gap-[9px]">
      {rows.map((r, i) => {
        const delay = { animationDelay: `${i * 0.35}s` };
        return (
          <div key={i} className="flex items-center gap-2.5">
            <em className="grid h-5 min-w-8 flex-none place-items-center rounded-tag bg-primary/[.18] px-[5px] text-[.7rem] font-extrabold not-italic text-primary-on-dark">
              {r.tag}
            </em>
            <span className={cn('h-[7px] w-0 rounded bg-white/35', play && 'animate-sf-line')} style={{ '--w': r.width, ...delay }} />
            <i className={cn('bi bi-check2 ml-auto text-primary-on-dark opacity-0', play && 'animate-sf-tick')} style={delay} />
          </div>
        );
      })}
      <span className="mt-0.5 flex items-center gap-1.5 self-start rounded-btn bg-primary-soft px-2.5 py-[3px] text-[.7rem] font-bold text-primary-text">
        <i className="bi bi-exclamation-triangle-fill" /> 1 drug interaction flagged
      </span>
    </div>
  );
}

/** WhatsApp-style message delivered to the patient */
export function SendVisual({ play, icon, text }) {
  return (
    <>
      <div className="flex flex-col items-end gap-[5px]">
        <span className={cn('flex origin-bottom-right items-center gap-2 rounded-[14px_14px_4px_14px] bg-[#DCF8C6] px-3.5 py-2.5 text-[.8rem] font-bold text-onyx', play && 'animate-sf-pop')}>
          <i className={cn('bi', icon, 'text-base text-success')} /> {text}
        </span>
        <span className={cn('text-[.7rem] text-white/65', play && 'animate-sf-fade')}>
          Delivered <i className="bi bi-check2-all text-[.9rem] text-[#53BDEB]" />
        </span>
      </div>
      <div className="flex gap-2">
        <span className="flex items-center gap-[5px] rounded-btn bg-white/[.08] px-2.5 py-[3px] text-[.7rem] font-bold text-white/80">
          <i className="bi bi-whatsapp text-[#25D366]" /> WhatsApp
        </span>
        <span className="flex items-center gap-[5px] rounded-btn bg-white/[.08] px-2.5 py-[3px] text-[.7rem] font-bold text-white/80">
          <i className="bi bi-chat-dots-fill" /> SMS
        </span>
      </div>
    </>
  );
}

/** Doctor / patient conversation being captured (Rx) */
export function TalkVisual({ play }) {
  return (
    <div className="flex flex-col gap-[7px] pt-3.5">
      <span className="absolute right-3.5 top-3 flex items-center gap-1.5 text-[.66rem] font-extrabold uppercase tracking-[.08em] text-primary-on-dark">
        <i className="h-2 w-2 rounded-full bg-primary-on-dark" /> Listening
      </span>
      <div className={cn('flex items-end gap-[7px] opacity-0', play && 'animate-sf-msg-l')}>
        <b className="grid h-6 w-6 flex-none place-items-center rounded-full bg-muted text-[.62rem] font-extrabold text-white">Dr</b>
        <span className="rounded-[12px_12px_12px_3px] bg-white/[.12] px-[11px] py-1.5 text-[.74rem] font-semibold leading-[1.3] text-white">Kab se bukhar hai?</span>
      </div>
      <div className={cn('flex items-end gap-[7px] self-end opacity-0', play && 'animate-sf-msg-r')}>
        <span className="rounded-[12px_12px_3px_12px] bg-primary-on-dark/[.18] px-[11px] py-1.5 text-[.74rem] font-semibold leading-[1.3] text-surface">Teen din se, sar dard bhi</span>
        <b className="grid h-6 w-6 flex-none place-items-center rounded-full bg-primary text-[.62rem] font-extrabold text-white">Pt</b>
      </div>
      <span className={cn('flex items-center gap-1.5 self-start rounded-btn border border-primary-on-dark/35 bg-primary-on-dark/[.16] px-2.5 py-[3px] text-[.68rem] font-bold text-primary-on-dark opacity-0', play && 'animate-sf-catch')}>
        <i className="bi bi-magic" /> Fever · 3 days · Headache
      </span>
    </div>
  );
}
