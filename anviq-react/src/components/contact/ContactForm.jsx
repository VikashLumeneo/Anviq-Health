import { forwardRef, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../ui/Button';
import { useUi } from '../../context/UiContext';
import { postForm } from '../../lib/api';
import { EMAIL_RE } from '../../lib/constants';
import { MESSAGE_MAX, TOPICS } from '../../data/contact';
import { cn } from '../../lib/cn';

const labelClass = 'mb-1.5 block text-sm font-bold leading-[1.5] text-white';
const inputClass =
  'w-full rounded-btn border border-transparent bg-white/[.08] px-4 py-[11px] text-[.9375rem] leading-[normal] text-white caret-white ' +
  'transition-[border-color,box-shadow,background] duration-200 placeholder:text-white/40 ' +
  'hover:border-white/20 focus:border-primary focus:bg-white/[.12] focus:outline-none ' +
  'autofill:shadow-[inset_0_0_0_1000px_#2B2A2B] autofill:[-webkit-text-fill-color:#fff]';

export const FormBadge = ({ icon, small, alert }) => (
  <span
    className={cn(
      'grid shrink-0 place-items-center',
      small ? 'h-10 w-10 rounded-btn text-[1.05rem]' : 'h-12 w-12 rounded-[14px] text-[1.3rem]',
      alert ? 'bg-primary text-white' : 'bg-primary-soft text-primary',
    )}
  >
    <i className={cn('bi', icon)} aria-hidden="true" />
  </span>
);

/** Text input with an icon on the left and (optionally) a green tick when the value is valid */
function Field({ id, label, optional, icon, ok, ...props }) {
  return (
    <div className="mb-5">
      <label className={labelClass} htmlFor={id}>
        {label} {optional && <span className="font-medium text-white/50">(optional)</span>}
      </label>
      <div className="group relative">
        <i className={cn('bi', icon, 'pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-base text-white/45 transition-colors duration-200 group-focus-within:text-white')} aria-hidden="true" />
        <input id={id} className={cn(inputClass, 'pl-[42px]', ok && 'pr-[42px]')} {...props} />
        {ok !== undefined && (
          <b
            className={cn(
              'pointer-events-none absolute right-3 top-1/2 grid h-[22px] w-[22px] -translate-y-1/2 place-items-center rounded-full bg-primary-on-dark text-[.8rem] text-white',
              'transition-transform duration-300 ease-[cubic-bezier(.3,1.6,.5,1)]',
              ok ? 'scale-100' : 'scale-0',
            )}
          >
            <i className="bi bi-check-lg" />
          </b>
        )}
      </div>
    </div>
  );
}

const EMPTY = { name: '', email: '', organisation: '', message: '', website: '' };

/** "Send us a message" form (dark Onyx card) → POST /api/contact */
const ContactForm = forwardRef(function ContactForm({ topic, onTopicChange, flashing }, ref) {
  const { showToast } = useUi();
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState('idle'); // idle | sending | flying | sent
  const [minHeight, setMinHeight] = useState();
  const messageRef = useRef(null);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  const suggestions = TOPICS.find((t) => t.value === topic)?.suggestions || [];

  const addSuggestion = (text) => {
    setForm((f) => ({ ...f, message: f.message.trim() ? `${f.message.trim()}\n${text}` : text }));
    messageRef.current?.focus();
  };

  const submit = async (e) => {
    e.preventDefault();
    const data = {
      name: form.name.trim(),
      email: form.email.trim(),
      organisation: form.organisation.trim(),
      topic,
      message: form.message.trim(),
      website: form.website,
    };
    if (!data.name) return showToast('⚠️ Please enter your name', 'warning');
    if (!EMAIL_RE.test(data.email)) return showToast('⚠️ Please enter a valid work email address', 'warning');
    if (data.message.length < 10) return showToast('⚠️ Please write a short message (at least 10 characters)', 'warning');

    setStatus('sending');
    try {
      await postForm('contact', data);
      setStatus('flying'); // paper plane flies off
      await new Promise((r) => setTimeout(r, 650));
      setMinHeight(ref.current?.offsetHeight); // keep the same size so the page doesn't jump
      setStatus('sent');
      showToast("🎉 Message sent! We'll reply within 24 hours.");
    } catch (err) {
      setStatus('idle');
      showToast('⚠️ ' + err.message, 'warning');
    }
  };

  const reset = () => {
    setForm(EMPTY);
    onTopicChange(TOPICS[0].value);
    setStatus('idle');
    setMinHeight(undefined);
  };

  const sent = status === 'sent';

  return (
    <form
      ref={ref}
      id="csForm"
      onSubmit={submit}
      noValidate
      style={{ minHeight }}
      className={cn(
        'relative flex scroll-mt-[110px] flex-col overflow-hidden rounded-lg border border-onyx bg-onyx px-[34px] pb-7 pt-[34px]',
        'transition-[box-shadow,border-color] duration-[400ms] max-768:px-[18px] max-768:py-6',
        flashing && 'border-primary',
        sent && 'grid place-items-center',
      )}
    >
      {sent ? (
        <div className="animate-cs-pop px-5 py-[30px] text-center" aria-live="polite">
          <i className="bi bi-check2 inline-grid h-[76px] w-[76px] place-items-center rounded-full bg-white text-[2.2rem] text-onyx" aria-hidden="true" />
          <h3 className="mb-2 mt-6 text-[1.6rem] font-black leading-[1.25] text-white">Message sent!</h3>
          <p className="text-base text-white/70">Thanks for reaching out. We'll reply to your email within 24 hours.</p>
          <Button variant="secondary" className="mt-[22px]" onClick={reset}>Send another message</Button>
        </div>
      ) : (
        <>
          <div className="mb-[22px] flex items-start gap-3.5 [@media(max-width:560px)]:flex-wrap">
            <FormBadge icon="bi-chat-dots" />
            <div>
              <h2 className="text-[1.5rem] font-extrabold leading-[1.25] text-white">Send us a message</h2>
              <p className="mt-1 text-white/65">Tell us what you need and we'll get back to you by email.</p>
            </div>
            <span className="ml-auto inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-btn border border-primary/40 bg-primary/15 px-3 py-1.5 text-[.75rem] font-extrabold leading-[1.5] text-primary-on-dark [@media(max-width:560px)]:ml-0">
              <i className="bi bi-lightning-charge-fill" aria-hidden="true" /> Reply in 24h
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3.5 max-480:grid-cols-1 max-480:gap-0">
            <Field id="csName" label="Full name" icon="bi-person" placeholder="Dr. Jane Smith" autoComplete="name" value={form.name} onChange={set('name')} ok={form.name.trim().length > 1} />
            <Field id="csEmail" label="Work email" icon="bi-envelope" type="email" placeholder="jane@clinic.com" autoComplete="email" value={form.email} onChange={set('email')} ok={EMAIL_RE.test(form.email.trim())} />
          </div>
          <Field id="csOrg" label="Clinic / hospital" optional icon="bi-hospital" placeholder="City Care Clinic" autoComplete="organization" value={form.organisation} onChange={set('organisation')} />

          <div className="mb-5">
            <span className={labelClass} id="csTopicLabel">What's it about?</span>
            <div className="flex flex-wrap gap-2" role="radiogroup" aria-labelledby="csTopicLabel">
              {TOPICS.map((t) => {
                const on = t.value === topic;
                return (
                  <button
                    key={t.value}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    onClick={() => onTopicChange(t.value)}
                    className={cn(
                      'inline-flex cursor-pointer items-center gap-[7px] rounded-btn border-[1.5px] px-3.5 py-[9px] text-[.85rem] font-bold leading-[1.5] transition-all duration-200',
                      on
                        ? 'border-white bg-white text-onyx'
                        : 'border-white/20 bg-transparent text-white/75 hover:-translate-y-px hover:border-white hover:text-white',
                    )}
                  >
                    <i className={cn('bi', t.icon, 'text-[.95rem]')} /> {t.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mb-5">
            <label className={labelClass} htmlFor="csMessage">How can we help?</label>
            <div className="mb-2.5 mt-0.5 flex flex-wrap gap-1.5" aria-label="Quick suggestions">
              {suggestions.map((s, i) => (
                <button
                  key={topic + s}
                  type="button"
                  onClick={() => addSuggestion(s)}
                  style={{ animationDelay: `${i * 60}ms` }}
                  className="animate-cs-sug-in cursor-pointer rounded-btn border border-dashed border-white/25 bg-white/[.06] px-3 py-1.5 text-[.78rem] font-bold leading-[1.5] text-white transition-[background,border-color,transform] duration-200 before:font-black before:text-primary-on-dark before:content-['+_'] hover:-translate-y-px hover:border-solid hover:border-white"
                >
                  {s}
                </button>
              ))}
            </div>
            <textarea
              ref={messageRef}
              id="csMessage"
              rows={5}
              maxLength={MESSAGE_MAX}
              placeholder="Describe your question or issue. For bugs, tell us which product and what happened."
              className={cn(inputClass, 'min-h-[130px] resize-y leading-[1.6]')}
              value={form.message}
              onChange={set('message')}
            />
            <div className="mt-2 h-[3px] overflow-hidden rounded-btn bg-white/10">
              <span
                className="block h-full bg-[linear-gradient(90deg,var(--color-on-dark-accent),var(--color-action-primary))] transition-[width] duration-200"
                style={{ width: `${Math.min(100, form.message.length / 20)}%` }}
              />
            </div>
            <span className="mt-1.5 block text-right text-[.75rem] leading-[1.5] text-white/45">
              {form.message.length} / {MESSAGE_MAX}
            </span>
          </div>

          {/* honeypot: real people never fill this in */}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-px w-px opacity-0" value={form.website} onChange={set('website')} />

          <Button type="submit" disabled={status !== 'idle'} className="group/send mt-1 w-full rounded-[14px]">
            {status === 'sending' ? (
              'Sending…'
            ) : (
              <>
                <span>Send message</span>{' '}
                <i
                  className={cn(
                    'bi bi-send inline-block transition-transform duration-300 group-hover/send:translate-x-1 group-hover/send:-translate-y-[3px] group-hover/send:-rotate-[10deg]',
                    status === 'flying' && 'animate-cs-fly',
                  )}
                  aria-hidden="true"
                />
              </>
            )}
          </Button>
          <p className="mt-3 text-center text-[.8rem] leading-[1.5] text-white/55">
            By sending, you agree to our{' '}
            <Link to="/privacy" className="font-bold text-primary-on-dark">Privacy Policy</Link>. Please don't include patient
            details in this form.
          </p>
        </>
      )}
    </form>
  );
});

export default ContactForm;
