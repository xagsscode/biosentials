import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { company } from '../content/company';
import { COMPANY_ADDRESS } from '../site';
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
              {company.seoDescription}
            </p>
            <p className="font-semibold text-white text-sm mb-2">{company.name}</p>
            <p className="text-green-100 text-sm mb-2">{company.tagline}</p>
            <p className="font-mono text-green-100 text-xs mb-5">CAC Registration No. 1303133</p>
            <p className="text-green-100 text-sm mb-3 break-all">
              <a className="underline underline-offset-4 hover:text-white transition-colors" href="mailto:biosentials@biosentials.com.ng">
                biosentials@biosentials.com.ng
              </a>
            </p>
            <p className="text-green-100 text-sm mb-5">
              <a className="underline underline-offset-4 hover:text-white transition-colors" href="https://biosentials.com.ng">
                biosentials.com.ng
              </a>
            </p>
            <address className="text-green-100 text-sm leading-relaxed not-italic mb-5">{COMPANY_ADDRESS}</address>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 px-5 py-2.5 bg-[#c9860a] text-white text-sm font-semibold rounded-full hover:bg-[#b5780a] transition-all hover:-translate-y-0.5"
            >
              Get In Touch
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Company links */}
          <div>
            <h2 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Company</h2>
            <ul className="space-y-2.5">
              {[
                { label: 'About Biosentials', to: '/about' },
                { label: 'Solutions', to: '/solutions' },
                { label: 'Training & Human Capital', to: '/training-human-capital' },
                { label: 'Partners', to: '/partners' },
                { label: 'Insights', to: '/insights' },
                { label: 'Contact Us', to: '/contact' },
              ].map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="inline-block text-green-200 hover:text-white hover:translate-x-1 text-sm transition-all"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Platforms links */}
          <div>
            <h2 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Platforms</h2>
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
                    className="inline-block text-green-200 hover:text-white hover:translate-x-1 text-sm transition-all"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Join Experts CTA */}
          <div>
            <h2 className="font-semibold text-white mb-4 text-sm uppercase tracking-wider">Expert Network</h2>
            <p className="text-green-200 text-sm mb-4 leading-relaxed">
              Are you a researcher, specialist or technical expert? Join our growing network of professionals.
            </p>
            <Link
              to="/join-our-experts"
              className="group inline-flex items-center gap-2 px-5 py-2.5 bg-white/15 text-white text-sm font-semibold rounded-full hover:bg-white/25 transition-all border border-white/20 hover:-translate-y-0.5"
            >
              Join Our Experts
              <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-green-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-green-300 text-xs">
            © {new Date().getFullYear()} Biosentials Global Services Ltd. All rights reserved.
          </p>
          <p className="text-green-100 text-xs max-w-lg leading-relaxed">{company.closing}</p>
        </div>
      </div>
    </footer>
  );
}
