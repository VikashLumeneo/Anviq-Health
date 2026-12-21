import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import Container from '../ui/Container';
import Logo from '../ui/Logo';
import MobileNav from './MobileNav';
import { SIGNUP_URL } from '../../lib/constants';
import { cn } from '../../lib/cn';

export const PRODUCTS = [
  { to: '/scribe', name: 'ANVIQ Scribe', desc: 'Clinical documentation' },
  { to: '/rx', name: 'ANVIQ Rx', desc: 'Prescription intelligence' },
  { to: '/radiology', name: 'ANVIQ Radiologist', desc: 'Diagnostic imaging AI' },
  { to: '/receptionist', name: 'ANVIQ Receptionist', desc: 'Patient management AI' },
];

const linkClass = ({ isActive }) =>
  cn(
    'relative cursor-pointer rounded-sm px-3.5 py-2 text-sm font-semibold text-ink transition-[background-color,color] duration-fast',
    'hover:bg-primary-soft hover:text-primary-text max-1100:px-[13px] max-1100:text-[.9rem]',
    isActive && 'bg-primary text-white hover:bg-primary hover:text-white',
  );

function ProductsDropdown() {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  // close on any click outside
  useEffect(() => {
    const close = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <span
        className={linkClass({ isActive: false })}
        role="menuitem"
        tabIndex={0}
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setOpen((o) => !o))}
      >
        Products ▾
      </span>
      <div
        role="menu"
        aria-label="Products submenu"
        className={cn(
          'absolute left-1/2 top-[calc(100%+18px)] min-w-[220px] origin-top -translate-x-1/2 rounded-md border border-line bg-white p-2 transition-all duration-200',
          open ? 'pointer-events-auto translate-y-0 scale-100 opacity-100' : 'pointer-events-none -translate-y-2 scale-[.97] opacity-0',
        )}
      >
        {PRODUCTS.map((p) => (
          <Link key={p.to} to={p.to} role="menuitem" className={dropdownItem} onClick={() => setOpen(false)}>
            <div>
              <div className="text-sm text-ink">{p.name}</div>
              <div className="text-xs font-normal text-subtle">{p.desc}</div>
            </div>
          </Link>
        ))}
        <div className={cn(dropdownItem, 'cursor-default opacity-60')}>
          <div>
            <div className="text-sm text-ink">
              ANVIQ Pharmacist{' '}
              <span className="ml-1 rounded px-1.5 py-px text-[.65rem] text-onyx bg-surface">SOON</span>
            </div>
            <div className="text-xs font-normal text-subtle">Medication intelligence</div>
          </div>
        </div>
      </div>
    </div>
  );
}

const dropdownItem =
  'flex cursor-pointer items-center gap-2.5 rounded-sm px-3 py-2.5 text-sm font-semibold text-muted transition-all duration-150 hover:bg-primary-soft hover:text-ink';

export default function Navbar() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // close the mobile menu when the page changes
  useEffect(() => setMenuOpen(false), [pathname]);

  const showBanner = pathname === '/receptionist' && !scrolled;

  return (
    <>
      <nav className="fixed inset-x-0 top-0 z-[5000] transition-all duration-300" aria-label="Main navigation">
        {showBanner && (
          <div className="bg-primary px-4 py-2 text-center text-sm font-semibold text-white">
            <Container>
              Free Trial Available — Try ANVIQ AI Receptionist free for 14 days. No credit card required.{' '}
              <a href={SIGNUP_URL} target="_blank" rel="noopener noreferrer" className="ml-1.5 font-bold underline hover:no-underline hover:opacity-90">
                Start free trial ➟
              </a>
            </Container>
          </div>
        )}

        <Container>
          <div
            className={cn(
              'mt-3 flex h-16 items-center rounded-lg border bg-white pl-6 pr-2.5 transition-[border-color] duration-fast',
              'max-768:mt-2.5 max-768:h-[58px] max-768:pl-[18px] max-768:pr-2',
              scrolled ? 'border-line-strong' : 'border-line',
            )}
          >
            <Link to="/" aria-label="ANVIQ Home" className="flex items-center gap-2.5">
              <Logo className="text-[26px] leading-none" />
            </Link>

            <div className="ml-auto mr-3.5 flex items-center gap-1 font-semibold max-768:hidden" role="menubar">
              <NavLink to="/" end className={linkClass} role="menuitem">Overview</NavLink>
              <ProductsDropdown />
              <NavLink to="/pricing" className={linkClass} role="menuitem">Plans</NavLink>
              <NavLink to="/resources" className={linkClass} role="menuitem">Resources</NavLink>
              <NavLink to="/about" className={linkClass} role="menuitem">About</NavLink>
            </div>

            <div className="flex items-center gap-3 max-768:ml-auto">
              <a
                href={SIGNUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 whitespace-nowrap rounded-btn bg-primary px-4 py-2.5 text-sm font-bold text-white transition-[filter] duration-fast hover:brightness-[.92] active:brightness-[.82] max-1100:hidden"
              >
                <span>Start Free Trial</span>
                <span className="text-base transition-transform duration-base group-hover:translate-x-[3px]" aria-hidden="true">
                  &#10149;
                </span>
              </a>
              <button
                type="button"
                onClick={() => setMenuOpen((o) => !o)}
                aria-label="Toggle menu"
                aria-expanded={menuOpen}
                className="relative z-[5001] hidden h-10 w-10 shrink-0 cursor-pointer flex-col items-center justify-center gap-[5px] rounded-sm border border-line bg-white max-768:flex"
              >
                {[0, 1, 2].map((i) => (
                  <span key={i} className="h-0.5 w-5 rounded-sm bg-onyx-2 transition-all duration-300" />
                ))}
              </button>
            </div>
          </div>
        </Container>
      </nav>

      <MobileNav open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
