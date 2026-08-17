import { useEffect } from 'react';
import { useRouter } from 'next/router';
import '../styles/globals.css';

function useReliableHashScroll() {
  const router = useRouter();

  useEffect(() => {
    function scrollToHash(hash) {
      if (!hash) return;
      const id = hash.replace('#', '');
      const el = document.getElementById(id);
      if (!el) return;
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // Initial load: wait for fonts to finish loading (and settle) before
    // scrolling, since text reflow after font load shifts every section's
    // position and invalidates the browser's own initial jump.
    if (window.location.hash) {
      const settle = () => scrollToHash(window.location.hash);
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => setTimeout(settle, 50));
      } else {
        setTimeout(settle, 300);
      }
    }

    // Same-page hash clicks (e.g. nav links) after the initial load.
    function onHashChange() {
      scrollToHash(window.location.hash);
    }
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [router]);
}

export default function App({ Component, pageProps }) {
  useReliableHashScroll();
  return <Component {...pageProps} />;
}
