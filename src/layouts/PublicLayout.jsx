import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function PublicLayout() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const label = pathname === '/' ? 'Science into practical solutions' : pathname.slice(1).split('/')[0].replaceAll('-', ' ');
    document.title = `${label.charAt(0).toUpperCase() + label.slice(1)} | Biosentials`;
  }, [pathname]);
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
