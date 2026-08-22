import { Link } from 'react-router-dom';
import { Mail, MapPin } from 'lucide-react';
import logo from '../assets/logo1.png';

export default function Footer() {
  return (
    <footer className="bg-[#0f3d24] text-white">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="mb-5">
              <img
                src={logo}
                alt="Biosentials Global Services Ltd"
                className="h-12 w-auto object-contain brightness-0 invert"
              />
            </div>
            <p className="text-green-200 text-sm leading-relaxed mb-5">
              Science-led agrifood biotechnology for a more productive, resilient and circular Africa.
            </p>
            <div className="space-y-2 text-sm text-green-200">
              <div className="flex items-start gap-2">
                <MapPin size={14} className="mt-0.5 flex-shrink-0 text-[#c9860a]" />
                <span>No. 254 Danhassan Street, Off Zaria Road, Kano, Kano State, Nigeria</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={14} className="flex-shrink-0 text-[#c9860a]" />
                <a href="mailto:biosentials@gmail.com" className="hover:text-white transition-colors">
                  biosentials@gmail.com
                </a>
              </div>
            </div>
            <p className="text-green-300 text-xs mt-4">CAC Reg. No.: 1303133</p>
          </div>

          {/* Company links */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Company</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'About Biosentials', to: '/about' },
                { label: 'Solutions', to: '/solutions' },
                { label: 'Partners', to: '/partners' },
                { label: 'Insights', to: '/insights' },
                { label: 'Contact Us', to: '/contact' },
              ].map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="text-green-200 hover:text-white text-sm transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Platforms links */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Platforms</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Biofactory', to: '/biofactory' },
                { label: 'Technology & Innovation', to: '/technology' },
                { label: 'GreenPulse Concept', to: '/projects' },
                { label: 'Date Palm Platform', to: '/projects' },
              ].map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    className="text-green-200 hover:text-white text-sm transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Partnership</h4>
            <p className="text-green-200 text-sm mb-4 leading-relaxed">
              Have a scientific, technological or commercial challenge? Talk to Biosentials.
            </p>
            <Link
              to="/contact"
              className="inline-block px-5 py-2.5 bg-[#c9860a] text-white text-sm font-semibold rounded-full hover:bg-[#b5780a] transition-colors"
            >
              Partnership Enquiries
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-green-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-green-300 text-xs">
            © 2026 Biosentials Global Services Ltd. All rights reserved.
          </p>
          <p className="text-green-400 text-xs">
            CAC Registration No. 1303133 · Nigeria
          </p>
        </div>
      </div>
    </footer>
  );
}
