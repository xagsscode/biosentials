import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '../assets/logo1.png';
import { EASE_OUT_EXPO } from './motion-constants';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Solutions', to: '/solutions' },
  {
    label: 'Platforms & Initiatives',
    children: [
      { label: 'Biofactory', to: '/biofactory' },
      { label: 'Projects & Initiatives', to: '/projects' },
      { label: 'Training & Human Capital', to: '/training-human-capital' },
    ],
  },
  { label: 'Technology & Innovation', to: '/technology' },
  { label: 'Partnerships', to: '/partners' },
  { label: 'Insights', to: '/insights' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(() => window.scrollY > 20);
  const [dropdown, setDropdown] = useState(null);

  const [prevPathname, setPrevPathname] = useState(pathname);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setOpen(false);
    setDropdown(null);
  }

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const closeMenus = () => {
    setOpen(false);
    setDropdown(null);
  };

  return (
    <header
      onKeyDown={(event) => { if (event.key === 'Escape') closeMenus(); }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-gray-100'
          : 'bg-white/95 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 xl:px-8">
        <div className="flex items-center justify-between h-16 xl:h-20 gap-4">
          {/* Logo */}
          <Link to="/" onClick={closeMenus} className="flex items-center flex-shrink-0">
            <img
              src={logo}
              alt="Biosentials Global Services Ltd"
              className="h-10 xl:h-11 w-auto object-contain"
            />
          </Link>

          {/* Desktop nav (1280px+) */}
          <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-0.5">
            {navLinks.map((link) => {
              if (link.children) {
                const isChildActive = link.children.some((c) => pathname === c.to);
                const isOpen = dropdown === link.label;
                return (
                  <div
                    key={link.label}
                    className="relative"
                    onMouseEnter={() => setDropdown(link.label)}
                    onMouseLeave={() => setDropdown(null)}
                    onBlur={(event) => {
                      if (!event.currentTarget.contains(event.relatedTarget)) setDropdown(null);
                    }}
                    onKeyDown={(event) => {
                      if (event.key === 'Escape') {
                        setDropdown(null);
                        event.currentTarget.querySelector('button')?.focus();
                      }
                    }}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setDropdown(isOpen ? null : link.label)}
                      className={`relative flex items-center gap-1 px-2.5 py-2 text-[13px] font-medium rounded-lg transition-colors whitespace-nowrap ${
                        isChildActive
                          ? 'text-[#1a5c38] bg-[#e8f5ee]'
                          : 'text-gray-700 hover:text-[#1a5c38] hover:bg-[#e8f5ee]/70'
                      }`}
                    >
                      {link.label}
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </button>
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.97 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.97 }}
                          transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
                          className="absolute top-full left-0 mt-1.5 w-60 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden py-1"
                        >
                          {link.children.map((child) => (
                            <NavLink
                              key={child.to}
                              to={child.to}
                              onClick={closeMenus}
                              className={({ isActive }) =>
                                `block px-4 py-2.5 text-sm font-medium transition-colors ${
                                  isActive
                                    ? 'text-[#1a5c38] bg-[#e8f5ee]'
                                    : 'text-gray-700 hover:text-[#1a5c38] hover:bg-[#e8f5ee]/60'
                                }`
                              }
                            >
                              {child.label}
                            </NavLink>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={closeMenus}
                  className={({ isActive }) =>
                    `relative px-2.5 py-2 text-[13px] font-medium rounded-lg transition-colors whitespace-nowrap ${
                      isActive
                        ? 'text-[#1a5c38]'
                        : 'text-gray-700 hover:text-[#1a5c38] hover:bg-[#e8f5ee]/70'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <motion.span
                          layoutId="navbar-active-pill"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-lg bg-[#e8f5ee] -z-10"
                        />
                      )}
                      {link.label}
                    </>
                  )}
                </NavLink>
              );
            })}
            <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.97 }} className="ml-2">
              <Link
                to="/join-our-experts"
                onClick={closeMenus}
                className="inline-block px-4 py-2 bg-[#1a5c38] text-white text-[13px] font-semibold rounded-full hover:bg-[#0f3d24] transition-colors whitespace-nowrap shadow-sm"
              >
                Join Our Experts
              </Link>
            </motion.div>
          </nav>

          {/* Mobile / tablet hamburger */}
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="xl:hidden p-2 rounded-md text-gray-700 hover:text-[#1a5c38] hover:bg-[#e8f5ee] transition-colors"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-navigation"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
            id="mobile-navigation"
            className="xl:hidden bg-white border-t border-gray-100 overflow-y-auto max-h-[calc(100dvh-4rem)] shadow-lg"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) =>
                link.children ? (
                  <div key={link.label}>
                    <button
                      type="button"
                      aria-expanded={dropdown === link.label}
                      onClick={() =>
                        setDropdown(dropdown === link.label ? null : link.label)
                      }
                      className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-medium text-gray-700 hover:text-[#1a5c38] hover:bg-[#e8f5ee] rounded-md transition-colors"
                    >
                      {link.label}
                      <ChevronDown
                        size={14}
                        className={`transition-transform duration-200 ${
                          dropdown === link.label ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence>
                      {dropdown === link.label && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.18 }}
                          className="pl-4 overflow-hidden"
                        >
                          {link.children.map((child) => (
                            <NavLink
                              key={child.to}
                              to={child.to}
                              onClick={closeMenus}
                              className={({ isActive }) =>
                                `block px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                                  isActive
                                    ? 'text-[#1a5c38] bg-[#e8f5ee]'
                                    : 'text-gray-600 hover:text-[#1a5c38] hover:bg-[#e8f5ee]'
                                }`
                              }
                            >
                              {child.label}
                            </NavLink>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    end={link.to === '/'}
                    onClick={closeMenus}
                    className={({ isActive }) =>
                      `block px-3 py-2.5 text-sm font-medium rounded-md transition-colors ${
                        isActive
                          ? 'text-[#1a5c38] bg-[#e8f5ee]'
                          : 'text-gray-700 hover:text-[#1a5c38] hover:bg-[#e8f5ee]'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                )
              )}
              <div className="pt-3">
                <Link
                  to="/join-our-experts"
                  onClick={closeMenus}
                  className="block w-full text-center px-5 py-2.5 bg-[#1a5c38] text-white text-sm font-semibold rounded-full hover:bg-[#0f3d24] transition-colors"
                >
                  Join Our Experts
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
