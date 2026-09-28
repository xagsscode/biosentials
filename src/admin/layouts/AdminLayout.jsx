import { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, FileText, MessageSquare, Image, Settings,
  LogOut, Menu, X, Lightbulb, Layers, ExternalLink, ChevronRight, UserCheck,
} from 'lucide-react';
import { logout } from '../../firebase/auth';
import { useAuth } from '../../context/auth-context';
import logo from '../../assets/logo1.png';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', to: '/admin' },
  { icon: FileText, label: 'Articles', to: '/admin/articles' },
  { icon: Layers, label: 'Solutions', to: '/admin/solutions' },
  { icon: Lightbulb, label: 'Projects', to: '/admin/projects' },
  { icon: MessageSquare, label: 'Enquiries', to: '/admin/contacts' },
  { icon: UserCheck, label: 'Expert Registry', to: '/admin/experts' },
  { icon: Image, label: 'Media', to: '/admin/media' },
  { icon: Settings, label: 'Settings', to: '/admin/settings' },
];

function Sidebar({ open, onClose }) {
  const navigate = useNavigate();
  const { user } = useAuth();

  async function handleLogout() {
    await logout();
    navigate('/admin/login');
  }

  return (
    <>
      {/* Overlay for mobile */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-[#0f3d24] flex flex-col z-50 transition-transform duration-300
          ${open ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-5 h-16 border-b border-white/10">
          <div className="flex items-center gap-2">
            <img
              src={logo}
              alt="Biosentials"
              className="h-8 w-auto object-contain brightness-0 invert"
            />
            <span className="text-green-400 text-[10px] font-medium">Admin</span>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden text-green-300 hover:text-white p-1"
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 overflow-y-auto">
          <p className="text-green-500 text-[10px] font-semibold uppercase tracking-widest px-3 mb-3">
            Navigation
          </p>
          <ul className="space-y-1">
            {navItems.map(({ icon: Icon, label, to }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={to === '/admin'}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-white/15 text-white'
                        : 'text-green-200 hover:bg-white/10 hover:text-white'
                    }`
                  }
                >
                  <Icon size={17} />
                  {label}
                  <ChevronRight size={13} className="ml-auto opacity-40" />
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="mt-6 pt-4 border-t border-white/10">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-green-300 hover:bg-white/10 hover:text-white transition-all"
            >
              <ExternalLink size={17} />
              View Website
              <ChevronRight size={13} className="ml-auto opacity-40" />
            </a>
          </div>
        </nav>

        {/* User + logout */}
        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3 px-2 mb-3">
            <div className="w-8 h-8 rounded-full bg-[#c9860a]/20 flex items-center justify-center flex-shrink-0">
              <span className="text-[#c9860a] font-bold text-xs">
                {user?.email?.[0]?.toUpperCase() || 'A'}
              </span>
            </div>
            <div className="min-w-0">
              <p className="text-white text-xs font-semibold truncate">{user?.email || 'Admin'}</p>
              <p className="text-green-400 text-[10px]">Administrator</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-300 hover:bg-red-500/15 hover:text-red-200 transition-all"
          >
            <LogOut size={17} />
            Sign Out
          </button>
        </div>
      </aside>
    </>
  );
}

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main area */}
      <div className="lg:ml-64">
        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-white border-b border-gray-200 h-16 flex items-center px-4 sm:px-6 gap-4 shadow-sm">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden p-2 rounded-lg text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-colors"
            aria-label="Open sidebar"
          >
            <Menu size={20} />
          </button>
          <div className="flex-1">
            <p className="text-gray-800 font-semibold text-sm">Biosentials CMS</p>
          </div>
          <span className="text-xs text-gray-400 hidden sm:block">
            biosentials.com.ng — Admin
          </span>
        </header>

        {/* Page content */}
        <main className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
