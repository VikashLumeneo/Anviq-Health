import { Link } from 'react-router-dom';
import Container from '../ui/Container';
import Logo from '../ui/Logo';

const COLUMNS = [
  {
    title: 'Products',
    links: [
      { to: '/scribe', label: 'ANVIQ Scribe' },
      { to: '/rx', label: 'ANVIQ Rx' },
      { to: '/radiology', label: 'ANVIQ Radiologist' },
      { to: '/receptionist', label: 'ANVIQ Receptionist' },
    ],
  },
  {
    title: 'Legal & Support',
    links: [
      { to: '/about', label: 'About Us' },
      { to: '/privacy', label: 'Privacy Policy' },
      { to: '/terms', label: 'Terms of Service' },
      { to: '/contact-support', label: 'Contact Support' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-onyx pb-8 pt-16 text-white/60">
      <Container>
        {/* 4th column is intentionally empty: it keeps the original spacing on the right */}
        <div className="mb-12 grid grid-cols-[1fr_auto_auto_auto] items-start gap-x-[100px] max-1024:grid-cols-2 max-1024:gap-8 max-768:grid-cols-1">
          <div className="max-w-[420px]">
            <Link to="/" className="mb-4 flex cursor-pointer items-center gap-2.5">
              <Logo className="text-[1.5rem] text-white" />
            </Link>
            <p className="mt-3 text-sm leading-[1.8] text-white/55">
              AI Clinical Intelligence Platform giving physicians time back, improving diagnostic accuracy, and
              reducing administrative burden across healthcare.
            </p>
          </div>
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="mb-[18px] whitespace-nowrap text-[.95rem] font-bold text-white">{col.title}</h4>
              {col.links.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="block cursor-pointer py-1.5 text-sm text-white/55 transition-all duration-200 hover:text-white"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between border-t border-white/10 pt-6 text-[.8125rem] max-768:flex-col max-768:gap-4 max-768:text-center">
          <span>© 2025 ANVIQ, Inc. All rights reserved.</span>
        </div>
      </Container>
    </footer>
  );
}
