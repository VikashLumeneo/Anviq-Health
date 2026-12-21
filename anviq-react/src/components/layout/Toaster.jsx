import { cn } from '../../lib/cn';

/** Messages may start with their own emoji (⚠️ / 🎉); the toast already shows an icon, so drop it */
const stripIcon = (text) => String(text).replace(/^\p{Extended_Pictographic}\uFE0F?\s*/u, '');

export default function Toaster({ toasts }) {
  return (
    <div className="fixed bottom-6 right-6 z-[3000] flex flex-col gap-2" aria-live="polite">
      {toasts.map((t) => (
        <div
          key={t.id}
          className={cn(
            'flex min-w-[280px] animate-toast-in items-center gap-3 rounded-md border border-line bg-white px-[18px] py-3.5 text-sm font-semibold transition-all duration-300',
            t.type === 'success' && 'border-l-[3px] border-l-success',
            t.leaving && 'translate-x-5 opacity-0',
          )}
        >
          <span className="text-[1.1rem]">{t.type === 'success' ? '✅' : '⚠️'}</span>
          <span>{stripIcon(t.message)}</span>
        </div>
      ))}
    </div>
  );
}
