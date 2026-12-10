import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { pageMetadata, applyMetadata } from '../content/seo';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { ScrollProgressBar, ScrollToTopButton } from '../components/MotionPrimitives';
import { EASE_OUT_EXPO } from '../components/motion-constants';

export default function PublicLayout() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const metadata = pageMetadata[pathname] || (pathname.startsWith('/insights/')
      ? pageMetadata['/insights']
      : {
          title: 'Page Not Found | Biosentials',
          description: 'Explore Biosentials science, technology and enterprise solutions.',
        });
    applyMetadata(metadata, pathname);
  }, [pathname]);

  useEffect(() => {
    let target;
    try {
      target = hash && document.getElementById(decodeURIComponent(hash.slice(1)));
    } catch {
      /* Ignore malformed fragment encoding. */
    }
    if (target) target.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return (
    <div className="min-h-screen flex flex-col">
      <ScrollProgressBar />
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1 min-w-0">
        <motion.div
          key={pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
        >
          <Outlet />
        </motion.div>
      </main>
      <Footer />
      <ScrollToTopButton />
    </div>
  );
}
