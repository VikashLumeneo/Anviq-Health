import { cn } from '../../lib/cn';

/** 1200px centred column with 24px side padding (16px on phones) */
export default function Container({ as: Tag = 'div', className, children, ...props }) {
  return (
    <Tag className={cn('mx-auto max-w-container px-6 max-480:px-4', className)} {...props}>
      {children}
    </Tag>
  );
}
