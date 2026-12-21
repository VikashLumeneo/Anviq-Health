import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import { UiProvider } from './context/UiContext';
import Home from './pages/Home';
import Scribe from './pages/Scribe';
import Rx from './pages/Rx';
import Radiology from './pages/Radiology';
import Receptionist from './pages/Receptionist';
import Pricing from './pages/Pricing';
import Resources from './pages/Resources';
import About from './pages/About';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import ContactSupport from './pages/ContactSupport';

/** Every page except Home (also the names used by the old /#page links) */
const PAGES = ['scribe', 'radiology', 'rx', 'receptionist', 'pricing', 'resources', 'about', 'privacy', 'terms', 'contact-support'];

/** Old links like /#scribe (from the previous site) → /scribe */
function LegacyHashRedirect() {
  const { hash } = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    const page = hash.replace('#', '');
    if (PAGES.includes(page)) navigate(`/${page}`, { replace: true });
  }, [hash, navigate]);
  return null;
}

export default function App() {
  return (
    <UiProvider>
      <LegacyHashRedirect />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="scribe" element={<Scribe />} />
          <Route path="rx" element={<Rx />} />
          <Route path="radiology" element={<Radiology />} />
          <Route path="receptionist" element={<Receptionist />} />
          <Route path="pricing" element={<Pricing />} />
          <Route path="resources" element={<Resources />} />
          <Route path="about" element={<About />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="terms" element={<Terms />} />
          <Route path="contact-support" element={<ContactSupport />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </UiProvider>
  );
}
