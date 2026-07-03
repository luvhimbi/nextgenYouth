import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToHash = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // If there is no hash, but we just navigated to a new route without a hash, scroll to top.
    // Except if we already have logic for scrolling to top in AboutPage, but doing it globally is better.
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }

    // Give the page a tiny bit of time to render the target component
    setTimeout(() => {
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  }, [pathname, hash]);

  return null;
};

export default ScrollToHash;
