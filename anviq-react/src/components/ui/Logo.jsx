import { cn } from '../../lib/cn';

/** ANVIQ wordmark – "IQ" takes the current product colour */
export default function Logo({ className }) {
  return (
    <span className={cn('font-extrabold text-ink', className)}>
      ANV<span className="text-primary">IQ</span>
    </span>
  );
}
