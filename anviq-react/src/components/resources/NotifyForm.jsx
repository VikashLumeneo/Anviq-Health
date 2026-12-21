import { useState } from 'react';
import { useUi } from '../../context/UiContext';
import { postForm } from '../../lib/api';
import { EMAIL_RE } from '../../lib/constants';
import { cn } from '../../lib/cn';

/** "Notify me" email form → POST /api/notify */
export default function NotifyForm() {
  const { showToast } = useUi();
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState(''); // honeypot
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);

  async function submit(e) {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) {
      showToast('⚠️ Please enter a valid work email address', 'warning');
      return;
    }
    setSending(true);
    try {
      await postForm('notify', { email: email.trim(), website });
      setDone(true);
      setEmail('');
      showToast("🎉 Thanks! We'll let you know when the Resources Hub launches.");
    } catch (err) {
      showToast(`⚠️ ${err.message}`, 'warning');
    } finally {
      setSending(false);
    }
  }

  return (
    <form
      onSubmit={submit}
      noValidate
      className={cn(
        'relative mt-8 flex max-w-[520px] items-center gap-2 rounded-btn border bg-white/10 p-1.5 focus-within:border-primary-on-dark/60 max-768:flex-col max-768:items-stretch max-768:rounded-lg max-768:p-2',
        done ? 'border-primary-on-dark/70' : 'border-white/[.22]',
      )}
    >
      <label className="sr-only" htmlFor="rhEmail">Work email</label>
      <input
        id="rhEmail"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={done ? "You're on the list!" : 'Enter your work email'}
        autoComplete="email"
        className="min-w-0 flex-1 rounded-sm border border-line-strong bg-transparent px-[18px] py-3 text-[.98rem] text-white outline-none placeholder:text-white/55 caret-white autofill:shadow-[inset_0_0_0_1000px_#2B2A2B] autofill:[-webkit-text-fill-color:#fff]"
      />
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={website} onChange={(e) => setWebsite(e.target.value)} className="absolute -left-[9999px] h-px w-px opacity-0" />
      <button
        type="submit"
        disabled={sending}
        className="shrink-0 cursor-pointer rounded-btn bg-primary px-[22px] py-3 font-extrabold text-white transition-[background] duration-200 hover:bg-primary-hover max-768:w-full"
      >
        {sending ? 'Sending…' : <>Notify me <span aria-hidden="true">&rarr;</span></>}
      </button>
    </form>
  );
}
