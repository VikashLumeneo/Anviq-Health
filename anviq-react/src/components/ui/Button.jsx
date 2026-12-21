import { Link } from 'react-router-dom';
import { cn } from '../../lib/cn';

const base =
  'relative inline-flex items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-btn border font-bold ' +
  'cursor-pointer transition-[filter,background-color,border-color,color] duration-fast ' +
  'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-[3px] focus-visible:outline-primary';

const variants = {
  primary: 'border-primary bg-primary text-white hover:brightness-[.92] active:brightness-[.82]',
  secondary:
    'border-line-strong bg-transparent text-ink hover:border-primary hover:bg-primary-soft hover:text-primary-text',
  ghost: 'border-white/[.28] bg-transparent text-white hover:border-white/50 hover:bg-white/[.08]',
};

const sizes = {
  md: 'px-5 py-[11px] text-sm',
  lg: 'px-6 py-3.5 text-[.9375rem]',
};

/**
 * DS button. Renders a <button>, an <a href>, a router <Link to> or a <span>.
 *   <Button onClick={…}>Save</Button>
 *   <Button to="/pricing" variant="secondary">See plans</Button>
 *   <Button href={SIGNUP_URL} size="lg">Start Free Trial</Button>
 */
export default function Button({
  variant = 'primary',
  size = 'md',
  to,
  href,
  as,
  disabled,
  className,
  children,
  ...props
}) {
  const classes = cn(
    base,
    variants[variant],
    sizes[size],
    disabled && 'pointer-events-none cursor-default opacity-40',
    className,
  );

  if (to) return <Link to={to} className={classes} {...props}>{children}</Link>;
  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...props}>
        {children}
      </a>
    );
  }
  const Tag = as || 'button';
  return (
    <Tag
      className={cn(classes, Tag === 'button' && 'leading-[normal]')}
      {...(Tag === 'button' ? { type: 'button', disabled } : {})}
      {...props}
    >
      {children}
    </Tag>
  );
}
