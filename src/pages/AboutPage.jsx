import { company } from '../content/company';
import ValuePathway from '../components/ValuePathway';
import { COMPANY_ADDRESS } from '../site';
import { motion } from 'framer-motion';
import { Microscope, Globe, ShieldCheck, Users, Sprout, TrendingUp, Award } from 'lucide-react';
import PageHero from '../components/PageHero';
import CTASection from '../components/CTASection';

const values = [
  { icon: Microscope, title: 'Science-Led', desc: 'Every solution is grounded in rigorous scientific knowledge and evidence.' },
  { icon: TrendingUp, title: 'Commercially Focused', desc: 'We connect science to markets, ensuring solutions are viable and scalable.' },
  { icon: Globe, title: 'African Enterprise', desc: 'Built for Africa, by Africa — rooted in local context and global ambition.' },
  { icon: Users, title: 'Partnership-Oriented', desc: 'We grow through collaboration with research institutions, industry and investors.' },
  { icon: Sprout, title: 'Sustainability-Driven', desc: 'Our work supports circular bioeconomy and climate-smart agriculture.' },
  { icon: ShieldCheck, title: 'Institutionally Trusted', desc: 'Professional financial and operational support trusted by international organisations.' },
];


export default function AboutPage() {
  return (
    <>
      <PageHero
        badge="About Biosentials"
        title="A Knowledge and Technology Enterprise"
        subtitle="Solutions in Science & Technology"
        description={company.proposition}
      />

      {/* Mission section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1.5 bg-[#1a5c38]/10 text-[#1a5c38] text-xs font-semibold rounded-full tracking-wider uppercase mb-5">
                Our Purpose
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0f3d24] mb-6 leading-tight">
                Science, Technology and Enterprise Capability
              </h2>
              <h3 className="font-semibold text-[#0f3d24] mb-2">Vision</h3>
              <p className="text-gray-600 leading-relaxed mb-5">{company.vision}</p>
              <h3 className="font-semibold text-[#0f3d24] mb-2">Mission</h3>
              <p className="text-gray-600 leading-relaxed mb-5">{company.mission}</p>
              <h3 className="font-semibold text-[#0f3d24] mb-2">Core Objective</h3>
              <p className="text-gray-600 leading-relaxed mb-5">{company.objective}</p>
              <p className="text-gray-600 leading-relaxed">Our geographic focus is Nigeria, Ghana, Kenya and Africa, supported by Global South technology partnerships. This focus does not imply offices, active contracts or established operations in each country.</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-[#f8f6f0] rounded-3xl p-8 border border-gray-100"
            >
              <h3 className="font-display text-xl font-bold text-[#0f3d24] mb-6">Company Details</h3>
              <dl className="space-y-4">
                {[
                  { label: 'Full Name', value: 'Biosentials Global Services Ltd' },
                  { label: 'CAC Registration', value: '1303133' },
                  { label: 'Website', value: 'biosentials.com.ng' },
                  { label: 'Email', value: 'biosentials@biosentials.com.ng' },
                  { label: 'Address', value: COMPANY_ADDRESS },
                ].map((item) => (
                  <div key={item.label} className="flex flex-col sm:flex-row sm:gap-4">
                    <dt className="text-sm font-semibold text-[#1a5c38] sm:w-36 flex-shrink-0">{item.label}</dt>
                    <dd className="text-gray-600 text-sm">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </motion.div>
          </div>
        </div>
      </section>

      <ValuePathway />

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0f3d24] mb-4">
              What drives us
            </h2>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ delay: i * 0.08 }}
                className="group p-6 bg-[#f8f6f0] rounded-2xl border border-[#dce8df] hover:border-[#1a5c38]/35 hover:shadow-md hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-[#e8f5ee] group-hover:bg-[#1a5c38] rounded-xl flex items-center justify-center mb-4 transition-colors">
                  <v.icon size={22} className="text-[#1a5c38] group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-display font-semibold text-[#0f3d24] text-lg mb-2">{v.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FARA experience */}
      <section className="py-16 bg-[#f8f6f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl p-8 md:p-10 border border-gray-100 shadow-sm"
          >
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-[#e8f5ee] rounded-2xl flex items-center justify-center">
                  <Award size={28} className="text-[#1a5c38]" />
                </div>
              </div>
              <div>
                <span className="text-[#c9860a] text-xs font-semibold uppercase tracking-wider mb-2 block">
                  Institutional Support Experience
                </span>
                <h3 className="font-display text-2xl font-bold text-[#0f3d24] mb-3">
                  FARA AASW9 — 9th Africa Agriculture Science Week
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Biosentials served as a local financial platform supporting the Forum for Agricultural
                  Research in Africa (FARA) during the 9th Africa Agriculture Science Week and 10th FARA General
                  Assembly held in Nigeria. Our role encompassed local financial administration, approved payment
                  execution, transaction recording and local operational support — demonstrating our institutional
                  credibility and operational capacity.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
