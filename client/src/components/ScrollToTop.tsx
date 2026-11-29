import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Force scroll to the very top (0,0) whenever the route loads or changes
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}