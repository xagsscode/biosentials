import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '../assets/logo1.png';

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
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(() => window.scrollY > 20);
  const [dropdown, setDropdown] = useState(null);


  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <header
      onKeyDown={(event) => { if (event.key === 'Escape') setOpen(false); }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md' : 'bg-white/95 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 2xl:px-8">
        <div className="flex items-center justify-between h-16 2xl:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center flex-shrink-0">
            <img
              src={logo}
              alt="Biosentials Global Services Ltd"
              className="h-10 2xl:h-12 w-auto object-contain"
            />
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Main navigation" className="hidden 2xl:flex items-center gap-1">
            {navLinks.map((link) =>
              link.children ? (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => setDropdown(link.label)}
                  onMouseLeave={() => setDropdown(null)}
                  onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setDropdown(null); }}
                  onKeyDown={(event) => { if (event.key === 'Escape') { setDropdown(null); event.currentTarget.querySelector('button').focus(); } }}
                >
                  <button aria-expanded={dropdown === link.label} onClick={() => setDropdown(dropdown === link.label ? null : link.label)} className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-gray-700 hover:text-[#1a5c38] transition-colors rounded-md hover:bg-[#e8f5ee]">
                    {link.label}
                    <ChevronDown size={14} />
                  </button>
                  <AnimatePresence>
                    {dropdown === link.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.15 }}
                        className="absolute top-full left-0 w-56 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden"
                      >
                        {link.children.map((child) => (
                          <NavLink
                            key={child.to}
                            to={child.to}
                            className={({ isActive }) =>
                              `block px-4 py-3 text-sm font-medium transition-colors ${
                                isActive
                                  ? 'text-[#1a5c38] bg-[#e8f5ee]'
                                  : 'text-gray-700 hover:text-[#1a5c38] hover:bg-[#e8f5ee]'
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
                  className={({ isActive }) =>
                    `px-3 py-2 text-sm font-medium rounded-md transition-colors ${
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
            <Link
              to="/join-our-experts"
              className="ml-3 px-5 py-2 bg-[#1a5c38] text-white text-sm font-semibold rounded-full hover:bg-[#0f3d24] transition-colors whitespace-nowrap"
            >
              Join Our Experts
            </Link>
          </nav>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="2xl:hidden p-2 rounded-md text-gray-700 hover:text-[#1a5c38] hover:bg-[#e8f5ee] transition-colors"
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
            transition={{ duration: 0.2 }}
            id="mobile-navigation"
            className="2xl:hidden bg-white border-t border-gray-100 overflow-y-auto max-h-[calc(100dvh-4rem)]"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) =>
                link.children ? (
                  <div key={link.label}>
                    <button
                      aria-expanded={dropdown === link.label}
                      onClick={() =>
                        setDropdown(dropdown === link.label ? null : link.label)
                      }
                      className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-medium text-gray-700 hover:text-[#1a5c38] hover:bg-[#e8f5ee] rounded-md transition-colors"
                    >
                      {link.label}
                      <ChevronDown
                        size={14}
                        className={`transition-transform ${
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
                          className="pl-4 overflow-hidden"
                        >
                          {link.children.map((child) => (
                            <NavLink
                              key={child.to}
                              to={child.to}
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
