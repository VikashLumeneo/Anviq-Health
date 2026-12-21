import { useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import Button from '../ui/Button';
import { SIGNUP_URL } from '../../lib/constants';

const LINKS = [
  { to: '/', label: 'Overview' },
  { to: '/scribe', label: 'ANVIQ Scribe' },
  { to: '/rx', label: 'ANVIQ Rx' },
  { to: '/radiology', label: 'ANVIQ Radiologist' },
  { to: '/receptionist', label: 'ANVIQ Receptionist' },
  { to: '/pricing', label: 'Plans' },
  { to: '/resources', label: 'Resources' },
  { to: '/about', label: 'About' },
];

/** Full-screen menu for tablet / phone (≤768px) */
export default function MobileNav({ open, onClose }) {
  // lock the page behind while the menu is open, then restore the scroll position
  useEffect(() => {
    if (!open) return undefined;
    const y = window.scrollY;
    const { style } = document.body;
    Object.assign(style, { position: 'fixed', top: `-${y}px`, width: '100%' });
    const onResize = () => window.innerWidth >= 768 && onClose();
    window.addEventListener('resize', onResize);
    return () => {
      Object.assign(style, { position: '', top: '', width: '' });
      window.scrollTo(0, y);
      window.removeEventListener('resize', onResize);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[4999] flex flex-col gap-2 overflow-y-auto bg-white p-6 pt-[88px]"
      role="dialog"
      aria-label="Mobile navigation"
    >
      {LINKS.map((l) => (
        <NavLink
          key={l.to}
          to={l.to}
          end
          onClick={onClose}
          className="cursor-pointer rounded-sm border-b border-line px-4 py-3.5 text-[1.1rem] font-bold text-ink hover:bg-primary-soft"
        >
          {l.label}
        </NavLink>
      ))}
      <div className="mt-4 flex flex-wrap gap-3">
        <Button href={SIGNUP_URL} className="w-full text-center" onClick={onClose}>
          Start Free
        </Button>
      </div>
    </div>
  );
}
