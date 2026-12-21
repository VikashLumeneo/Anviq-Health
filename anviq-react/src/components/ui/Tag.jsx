import { cn } from '../../lib/cn';

/** Small secondary-coloured chip (e.g. "WhatsApp", "SMS") */
export default function Tag({ className, children }) {
  return (
    <span className={cn('rounded-tag bg-secondary-soft px-3 py-1.5 text-2xs font-bold tracking-[.01em] text-secondary-text', className)}>
      {children}
    </span>
  );
}
