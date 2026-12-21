import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react';
import Toaster from '../components/layout/Toaster';
import SignupModal from '../components/layout/SignupModal';

const UiContext = createContext(null);

/**
 * Site-wide UI: toasts and the "Request Early Access" modal.
 *   const { showToast, openSignup } = useUi();
 *   showToast('Saved!')               // success
 *   showToast('Check the email', 'warning')
 *   openSignup('ANVIQ Radiologist')   // opens the modal with that plan badge
 */
export function UiProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const [signupPlan, setSignupPlan] = useState(null); // null = closed
  const nextId = useRef(0);

  const showToast = useCallback((message, type = 'success') => {
    const id = nextId.current++;
    setToasts((list) => [...list, { id, message, type, leaving: false }]);
    setTimeout(() => setToasts((list) => list.map((t) => (t.id === id ? { ...t, leaving: true } : t))), 3500);
    setTimeout(() => setToasts((list) => list.filter((t) => t.id !== id)), 3800);
  }, []);

  const openSignup = useCallback((plan) => setSignupPlan(plan || 'Free Trial'), []);
  const closeSignup = useCallback(() => setSignupPlan(null), []);

  const value = useMemo(() => ({ showToast, openSignup, closeSignup }), [showToast, openSignup, closeSignup]);

  return (
    <UiContext.Provider value={value}>
      {children}
      <SignupModal plan={signupPlan} onClose={closeSignup} />
      <Toaster toasts={toasts} />
    </UiContext.Provider>
  );
}

export const useUi = () => useContext(UiContext);
