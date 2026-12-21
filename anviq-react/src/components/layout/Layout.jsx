import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import { PRODUCT_THEME } from '../../lib/constants';

/** Navbar + page + footer. Sets the product colour theme and scrolls to the top on every page change. */
export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.body.dataset.product = PRODUCT_THEME[pathname] || 'hero';
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
