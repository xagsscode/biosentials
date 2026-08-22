import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Microscope, Globe, ShieldCheck, Users, Sprout, TrendingUp, ArrowRight, Award } from 'lucide-react';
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

const scienceChain = [
  { step: '01', label: 'Science', desc: 'Biological knowledge, research and scientific expertise.' },
  { step: '02', label: 'Technology', desc: 'Applied technology, process development and platform building.' },
  { step: '03', label: 'Product Development', desc: 'Transforming science into practical products and services.' },
  { step: '04', label: 'Commercialisation', desc: 'Bringing solutions to market through partnerships and licensing.' },
  { step: '05', label: 'Impact', desc: 'Creating lasting change for farmers, communities and the environment.' },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        badge="About Biosentials"
        title="A science-led African company."
        subtitle="Connecting research, technology and enterprise."
        description="Biosentials Global Services Ltd is an innovation-driven company focused on developing and translating bioscience solutions into products, services and scalable enterprises across Nigeria and the wider African continent."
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
                Our Mission
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0f3d24] mb-6 leading-tight">
                Translating bioscience into real, scalable solutions.
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Our work sits at the intersection of plant biotechnology, biological inputs, food and nutrition,
                diagnostics, circular bioeconomy and climate-smart agriculture.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                We do not simply conduct research — we take science through the full development pathway, from
                laboratory and pilot environments, through validation and product development, to commercial
                deployment and enterprise creation.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Biosentials is headquartered in Kano, Kano State, Nigeria — positioned at the heart of the
                Sahel region's agricultural transformation.
              </p>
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
                  { label: 'Website', value: 'biosentials.ng' },
                  { label: 'Email', value: 'biosentials@gmail.com' },
                  { label: 'Address', value: 'No. 254 Danhassan Street, Off Zaria Road, Kano, Kano State, Nigeria' },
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

      {/* Science to Impact chain */}
      <section className="py-20 bg-[#f8f6f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0f3d24] mb-4">
              Science → Technology → Impact
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We position ourselves across the full value chain — from scientific research to commercial deployment.
            </p>
          </motion.div>
          <div className="flex flex-col lg:flex-row gap-4">
            {scienceChain.map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex-1 relative"
              >
                <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm h-full">
                  <span className="text-[#c9860a] font-bold text-sm mb-3 block">{item.step}</span>
                  <h3 className="font-semibold text-[#0f3d24] text-lg mb-2">{item.label}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
                {i < scienceChain.length - 1 && (
                  <div className="hidden lg:flex absolute top-1/2 -right-2 z-10 items-center justify-center w-4 h-4 bg-[#c9860a] rounded-full">
                    <ArrowRight size={10} className="text-white" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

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
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="p-6 bg-[#f8f6f0] rounded-2xl border border-gray-100"
              >
                <div className="w-12 h-12 bg-[#e8f5ee] rounded-xl flex items-center justify-center mb-4">
                  <v.icon size={22} className="text-[#1a5c38]" />
                </div>
                <h3 className="font-semibold text-[#0f3d24] text-lg mb-2">{v.title}</h3>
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
                  Recent Experience
                </span>
                <h3 className="font-display text-2xl font-bold text-[#0f3d24] mb-3">
                  FARA AASW9 — 9th Africa Agriculture Science Week
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Biosentials recently served as a local financial platform supporting the Forum for Agricultural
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
