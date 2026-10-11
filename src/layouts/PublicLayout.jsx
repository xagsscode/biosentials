import { pageMetadata, applyMetadata } from '../content/seo';
import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function PublicLayout() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const metadata = pageMetadata[pathname] || (pathname.startsWith('/insights/') ? pageMetadata['/insights'] : { title: 'Page Not Found | Biosentials', description: 'Explore Biosentials science, technology and enterprise solutions.' });
    applyMetadata(metadata, pathname);
  }, [pathname]);
  useEffect(() => {
    let target;
    try { target = hash && document.getElementById(decodeURIComponent(hash.slice(1))); } catch { /* Ignore malformed fragment encoding. */ }
    if (target) target.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);
  return (
    <div className="min-h-screen flex flex-col">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Navbar key={pathname} />
      <main id="main-content" tabIndex={-1} className="flex-1 min-w-0">
        <Outlet key={pathname} />
      </main>
      <Footer />
    </div>
  );
}
