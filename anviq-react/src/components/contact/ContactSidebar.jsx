import { useEffect, useRef, useState } from 'react';
import { FormBadge } from './ContactForm';
import { useIsMobile } from '../../hooks/useIsMobile';
import { EMAIL_COVERS, NEXT_STEPS, SUPPORT_EMAIL } from '../../data/contact';
import { cn } from '../../lib/cn';

const card = 'rounded-lg border border-line bg-white p-6 transition-[border-color] duration-fast';

function CardHead({ icon, alert, title, text, dark }) {
  return (
    <div className="mb-4 flex items-start gap-3">
      <FormBadge icon={icon} small alert={alert} />
      {text ? (
        <div>
          <h3 className={cn('text-[1.08rem] font-extrabold leading-[1.25]', dark ? 'text-white' : 'text-ink')}>{title}</h3>
          <p className={cn('mt-[3px] text-[.86rem] leading-[1.5]', dark ? 'text-white/[.72]' : 'text-muted')}>{text}</p>
        </div>
      ) : (
        <h3 className="self-center text-[1.08rem] font-extrabold leading-[1.25] text-ink">{title}</h3>
      )}
    </div>
  );
}

function NextSteps() {
  return (
    <div className={cn(card, 'flex flex-1 flex-col max-1024:flex-none')}>
      <CardHead icon="bi-signpost-split" title="What happens next" />
      <ol className="relative flex flex-1 flex-col justify-around before:absolute before:bottom-[18px] before:left-[17px] before:top-[18px] before:w-0.5 before:bg-[linear-gradient(180deg,var(--color-on-dark-accent),#141314_60%,var(--color-action-primary))] before:opacity-[.35] before:content-['']">
        {NEXT_STEPS.map((s) => (
          <li key={s.title} className="group relative flex gap-3.5 py-1.5">
            <span
              className={cn(
                'relative z-[1] grid h-9 w-9 shrink-0 place-items-center rounded-full border-[3px] border-white transition-[transform,background,color] duration-300 group-hover:scale-110 group-hover:text-white',
                s.hot ? 'bg-primary-soft text-primary-text group-hover:bg-primary' : 'bg-primary-soft text-primary group-hover:bg-primary',
              )}
            >
              <i className={cn('bi', s.icon)} />
            </span>
            <div>
              <strong className="block text-[.92rem] leading-[1.5] text-ink">{s.title}</strong>
              <p className="mt-0.5 text-[.83rem] leading-[1.5] text-muted">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Email address with a "Copy" button that briefly turns into "Copied!" */
function CopyButton({ text }) {
  const isMobile = useIsMobile(); // phones: icon only, so the email address gets the room
  const [copied, setCopied] = useState(false);
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const t = document.createElement('textarea');
      t.value = text;
      document.body.appendChild(t);
      t.select();
      document.execCommand('copy');
      t.remove();
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? 'Email address copied' : 'Copy email address'}
      className={cn(
        'inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-[10px] px-3 py-2 text-[.78rem] font-extrabold leading-[1.5] transition-[background,transform] duration-200 hover:-translate-y-px',
        isMobile && 'h-9 w-9 justify-center p-0 text-[.95rem]',
        copied ? 'bg-primary-on-dark text-onyx' : 'bg-onyx text-white',
      )}
    >
      <i className={cn('bi', copied ? 'bi-check2' : 'bi-clipboard')} aria-hidden="true" />
      {!isMobile && <span>{copied ? 'Copied!' : 'Copy'}</span>}
    </button>
  );
}

function DirectEmail() {
  return (
    <div className={card}>
      <CardHead icon="bi-envelope-paper" title="Prefer email?" text="Write to us directly, any topic." />
      <div className="flex items-center gap-2.5 rounded-[14px] border border-transparent bg-surface py-1.5 pl-3.5 pr-1.5 transition-[border-color,background] duration-200 hover:border-onyx hover:bg-white">
        <i className="bi bi-at text-[1.1rem] text-primary" aria-hidden="true" />
        <a href={`mailto:${SUPPORT_EMAIL}`} className="min-w-0 flex-1 text-[.92rem] font-extrabold leading-[1.5] text-ink no-underline [overflow-wrap:anywhere]">
          {SUPPORT_EMAIL}
        </a>
        <CopyButton text={SUPPORT_EMAIL} />
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {EMAIL_COVERS.map((c) => (
          <span key={c.text} className="inline-flex items-center gap-1.5 rounded-btn border border-line bg-surface px-2.5 py-[5px] text-[.75rem] font-bold leading-[1.5] text-muted">
            <i className={cn('bi', c.icon, 'text-primary')} /> {c.text}
          </span>
        ))}
      </div>
    </div>
  );
}

function SecurityReport() {
  return (
    <div className={cn(card, 'flex flex-none flex-col border-transparent bg-onyx')}>
      <CardHead icon="bi-shield-exclamation" alert dark title="Report a security issue" text="Vulnerability or privacy concern? Reports get priority review." />
      <a
        href={`mailto:${SUPPORT_EMAIL}?subject=Security%20report`}
        className="group flex items-center gap-2.5 rounded-btn border border-white/[.18] bg-white/[.08] px-4 py-3 font-bold text-white no-underline transition-[background] duration-200 [overflow-wrap:anywhere] hover:bg-white/[.16]"
      >
        <i className="bi bi-envelope text-primary-on-dark" aria-hidden="true" /> Email security team{' '}
        <i className="bi bi-arrow-right ml-auto text-primary-on-dark transition-transform duration-[250ms] group-hover:translate-x-1" aria-hidden="true" />
      </a>
    </div>
  );
}

/** Right column next to the form */
export default function ContactSidebar() {
  return (
    <aside className="flex h-full flex-col gap-[18px] max-1024:h-auto">
      <NextSteps />
      <DirectEmail />
      <SecurityReport />
    </aside>
  );
}
