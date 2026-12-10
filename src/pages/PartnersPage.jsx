import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Microscope, Building2, TrendingUp, Globe, ArrowRight, CheckCircle } from 'lucide-react';
import PageHero from '../components/PageHero';
import CTASection from '../components/CTASection';

const partnerTypes = [
  {
    icon: Microscope,
    title: 'Research Institutions',
    subtitle: 'Scientific collaboration & IP development',
    desc: 'Joint research, technology validation, IP development, laboratory services and technical collaboration with universities, research institutes and scientific organisations.',
    benefits: [
      'Joint research and development projects',
      'Technology validation and testing',
      'IP co-development and licensing',
      'Laboratory services and analytical support',
      'Technical capacity and knowledge exchange',
      'Co-authorship and publication opportunities',
    ],
    cta: 'Explore Research Partnership',
  },
  {
    icon: Building2,
    title: 'Industry & Private Sector',
    subtitle: 'Commercial partnerships & market access',
    desc: 'Product development, contract services, commercial partnerships, market access, licensing and scale-up — working with agribusiness, food companies, input suppliers and technology firms.',
    benefits: [
      'Contract research and development',
      'Technology licensing arrangements',
      'Commercial production partnerships',
      'Supply chain and market access linkages',
      'Product co-development and branding',
      'Scale-up and deployment support',
    ],
    cta: 'Explore Commercial Partnership',
  },
  {
    icon: TrendingUp,
    title: 'Investors & Development Partners',
    subtitle: 'Co-investment & catalytic finance',
    desc: 'Co-investment, catalytic finance, demonstration programmes and initiatives connecting innovation with measurable development outcomes for agriculture, food and nutrition.',
    benefits: [
      'Co-investment in technology platforms',
      'Catalytic and blended finance structures',
      'Demonstration and pilot programme funding',
      'Impact measurement and reporting',
      'Development programme co-design',
      'ESG and sustainability-aligned investments',
    ],
    cta: 'Explore Investment Partnership',
  },
  {
    icon: Globe,
    title: 'Global South Partnerships',
    subtitle: 'Technology & institutional linkages',
    desc: 'Business linkages, technology connections, institutional partnerships and researcher/investor connections across the Global South — focused on biotechnology and agrifood innovation.',
    benefits: [
      'Technology transfer and licensing',
      'South-South collaboration frameworks',
      'Researcher and expert exchange',
      'Institutional partnership facilitation',
      'Joint programme development',
      'Knowledge-sharing and capacity building',
    ],
    cta: 'Explore Global Partnership',
  },
];

const whyPartner = [
  'Science-led organisation with genuine technical depth',
  'Positioned across the full innovation-to-commercialisation value chain',
  'Strong local presence and networks in Kano and northern Nigeria',
  'Experience in institutional financial administration',
  'Credible, professionally managed organisation (CAC Reg. 1303133)',
  'Partnership-oriented culture and collaborative approach',
];

export default function PartnersPage() {
  return (
    <>
      <PageHero
        badge="Partners"
        title="Partnership for impact."
        subtitle="Built for collaboration."
        description="We work with businesses, research institutions, governments, investors and development partners to connect scientific knowledge with validation, technology transfer and enterprise capability. The engagement options below describe potential mechanisms, not confirmed transactions."
      />

      {/* Partner types */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0f3d24] mb-4">
              Partnership opportunities
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We welcome partnerships across research, industry, investment and institutional domains —
              tailored to the nature and objectives of each relationship.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {partnerTypes.map((pt, i) => (
              <motion.div
                key={pt.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ delay: (i % 2) * 0.1 }}
                className="group p-7 bg-[#f8f6f0] rounded-2xl border border-[#dce8df] hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex items-start gap-4 mb-5">
                  <div className="w-12 h-12 bg-[#e8f5ee] group-hover:bg-[#1a5c38] rounded-xl flex items-center justify-center flex-shrink-0 transition-colors">
                    <pt.icon size={22} className="text-[#1a5c38] group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#0f3d24] leading-tight">{pt.title}</h3>
                    <p className="text-[#c9860a] text-sm font-medium">{pt.subtitle}</p>
                  </div>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-5">{pt.desc}</p>
                <ul className="space-y-2 mb-6">
                  {pt.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm text-gray-700">
                      <CheckCircle size={14} className="text-[#1a5c38] mt-0.5 flex-shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-[#1a5c38] font-semibold text-sm hover:gap-3 transition-all"
                >
                  {pt.cta} <ArrowRight size={14} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why partner with Biosentials */}
      <section className="py-20 bg-[#f8f6f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block px-4 py-1.5 bg-[#1a5c38]/10 text-[#1a5c38] text-xs font-semibold rounded-full tracking-wider uppercase mb-5">
                Why Partner With Us
              </span>
              <h2 className="font-display text-3xl font-bold text-[#0f3d24] mb-5 leading-tight">
                A serious, science-led partner for Africa.
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Biosentials is built for partnership. Our value is not just technical expertise —
                it is our ability to connect science, technology and enterprise in a single,
                professionally managed organisation with strong local presence and global outlook.
              </p>
              <div className="space-y-3">
                {whyPartner.map((pt) => (
                  <div key={pt} className="flex items-start gap-3">
                    <CheckCircle size={17} className="text-[#1a5c38] mt-0.5 flex-shrink-0" />
                    <p className="text-gray-700 text-sm leading-relaxed">{pt}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-[#0f3d24] to-[#2d7a4f] rounded-3xl p-8 text-white"
            >
              <h3 className="font-display text-2xl font-bold mb-3 text-white">Partner With Biosentials</h3>
              <p className="text-green-200 leading-relaxed mb-8">
                Whether you are a research institution, an investor, an international organisation or a
                private company — we invite you to explore how we can work together to create real,
                scalable solutions for African agriculture, food and biotechnology.
              </p>
              <div className="space-y-3 mb-8">
                {[
                  'Technology development partnerships',
                  'Commercial and licensing arrangements',
                  'Co-investment and programme funding',
                  'Institutional and fiduciary support',
                  'Training and capacity development',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-green-100 text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#c9860a] flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#c9860a] text-white font-semibold rounded-full hover:bg-[#b5780a] transition-colors"
              >
                Start a Conversation
                <ArrowRight size={16} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
