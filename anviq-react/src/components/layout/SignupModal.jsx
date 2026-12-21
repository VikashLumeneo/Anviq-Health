import { useEffect, useRef, useState } from 'react';
import Button from '../ui/Button';
import { useUi } from '../../context/UiContext';
import { postForm } from '../../lib/api';
import { EMAIL_RE } from '../../lib/constants';

const SPECIALTIES = [
  'Family Medicine', 'Internal Medicine', 'Cardiology', 'Radiology', 'Pediatrics',
  'Orthopedics', 'Psychiatry', 'Emergency Medicine', 'Other',
];

const EMPTY = { firstName: '', lastName: '', email: '', specialty: '', website: '' };

const inputClass =
  'w-full rounded-sm border-[1.5px] border-line bg-white px-4 py-[11px] text-[.9375rem] text-ink transition-[border-color] duration-200 ' +
  'placeholder:text-subtle focus:border-primary focus:outline-none short:px-3.5 short:py-[9px]';
const labelClass = 'mb-1.5 block text-sm font-bold text-ink short:mb-1';
const groupClass = 'mb-[clamp(10px,2vh,18px)]';

/** "Request Early Access" popup → POST /api/early-access */
export default function SignupModal({ plan, onClose }) {
  const { showToast } = useUi();
  const [form, setForm] = useState(EMPTY);
  const [sending, setSending] = useState(false);
  const firstRef = useRef(null);
  const overlayRef = useRef(null);
  const open = plan !== null;

  useEffect(() => {
    if (!open) return undefined;
    document.documentElement.style.overflow = 'hidden'; // stop the page behind from scrolling
    overlayRef.current.scrollTop = 0;
    firstRef.current?.focus({ preventScroll: true });
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  async function submit() {
    if (!form.firstName.trim()) return showToast('⚠️ Please enter your first name', 'warning');
    if (!EMAIL_RE.test(form.email.trim())) return showToast('⚠️ Please enter a valid work email address', 'warning');
    setSending(true);
    try {
      await postForm('early-access', {
        firstName: form.firstName.trim(),
        lastName: form.lastName.trim(),
        email: form.email.trim(),
        specialty: form.specialty,
        plan,
        website: form.website, // honeypot
      });
      onClose();
      setForm(EMPTY);
      showToast("🎉 Thanks! We've received your request and will contact you soon.");
    } catch (err) {
      showToast(`⚠️ ${err.message}`, 'warning');
    } finally {
      setSending(false);
    }
    return undefined;
  }

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[6000] flex items-center justify-center overflow-y-auto overscroll-contain bg-onyx/70 px-4 py-[clamp(12px,3vh,32px)]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalTitle"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="relative m-auto max-h-[calc(100dvh-2*clamp(12px,3vh,32px))] w-full max-w-[520px] animate-modal-in overflow-y-auto rounded-md border border-line bg-white px-[clamp(20px,4vw,40px)] py-[clamp(24px,4vh,44px)]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-[1.1rem] text-muted transition-all duration-200 hover:bg-primary-soft hover:text-ink"
        >
          ✕
        </button>
        <span className="mb-4 inline-block rounded-tag bg-primary-soft px-3 py-1 text-xs font-extrabold uppercase tracking-[.06em] text-primary-text short:mb-2.5">
          {plan}
        </span>
        <h2 id="modalTitle" className="mb-[clamp(10px,2vh,18px)] text-heading-2 text-[clamp(1.4rem,3.2vw,2rem)]">
          Request Early Access
        </h2>

        <div className="grid grid-cols-2 gap-3.5 max-480:grid-cols-1 max-480:gap-0">
          <div className={groupClass}>
            <label className={labelClass} htmlFor="signupFirst">First Name</label>
            <input ref={firstRef} id="signupFirst" className={inputClass} placeholder="Jane" autoComplete="given-name" value={form.firstName} onChange={set('firstName')} />
          </div>
          <div className={groupClass}>
            <label className={labelClass} htmlFor="signupLast">Last Name</label>
            <input id="signupLast" className={inputClass} placeholder="Smith" autoComplete="family-name" value={form.lastName} onChange={set('lastName')} />
          </div>
        </div>
        <div className={groupClass}>
          <label className={labelClass} htmlFor="signupEmail">Work Email</label>
          <input type="email" id="signupEmail" className={inputClass} placeholder="jane@clinic.com" autoComplete="email" value={form.email} onChange={set('email')} />
        </div>
        <div className={groupClass}>
          <label className={labelClass} htmlFor="signupSpecialty">Specialty</label>
          <select id="signupSpecialty" className={`${inputClass} cursor-pointer`} value={form.specialty} onChange={set('specialty')}>
            <option value="">Select your specialty...</option>
            {SPECIALTIES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        {/* honeypot: hidden from people, bots fill it in */}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-px w-px opacity-0" value={form.website} onChange={set('website')} />
        <Button className="w-full p-3.5 text-base" onClick={submit} disabled={sending}>
          {sending ? 'Sending…' : 'Request Early Access ➟'}
        </Button>
      </div>
    </div>
  );
}
