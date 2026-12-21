import { cn } from '../../lib/cn';
import Container from './Container';

/** Page section: 96px vertical padding (64px on tablet/phone) + container */
export default function Section({ className, containerClassName, children, ...props }) {
  return (
    <section className={cn('py-24 max-768:py-16', className)} {...props}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
