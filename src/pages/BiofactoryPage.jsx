import { motion } from 'framer-motion';
import { Leaf, FlaskConical, Factory, CheckCircle } from 'lucide-react';
import PageHero from '../components/PageHero';
import CTASection from '../components/CTASection';

const modules = [
  {
    icon: Leaf,
    number: '01',
    title: 'Clean Plant Factory',
    color: '#1a5c38',
    bgColor: '#e8f5ee',
    desc: 'Developing, validating and transferring tissue-culture, nursery and clean-plant protocols for client production systems.',
    points: [
      'Tissue-culture laboratory design and protocols',
      'Acclimatisation and hardening-system design',
      'Commercial propagation-system development',
      'Quality control and certification-readiness support',
      'Date palm, cactus and priority crops',
      'Clean-plant testing and propagation protocols',
    ],
  },
  {
    icon: FlaskConical,
    number: '02',
    title: 'Bioprocessing & Biological Inputs',
    color: '#c9860a',
    bgColor: '#fef3e2',
    desc: 'Microbial process development, biological-input validation, quality assurance and training for transfer to client enterprises.',
    points: [
      'Microbial fermentation and bioprocessing',
      'Biofertilizer and inoculant production',
      'Biostimulant formulation',
      'Soil-health biological solutions',
      'Quality assurance and testing',
      'Formulation and packaging systems',
    ],
  },
  {
    icon: Factory,
    number: '03',
    title: 'Biomass-to-Value',
    color: '#1a5c38',
    bgColor: '#e8f5ee',
    desc: 'Developing and validating processes to convert biomass and residues into useful products, with operator training and commissioning support.',
    points: [
      'Cactus-based feed and silage production',
      'Crop-residue upgrading and valorisation',
      'Feed-block and pellet-process development',
      'Bioconversion processes',
      'Multiple product streams from single feedstocks',
      'Circular production system design',
    ],
  },
];

const biofactoryBenefits = [
  'Integrated system design and technical assessment',
  'Business-model and value-stream assessment',
  'Circular use of biological resources',
  'Evidence-led progression from pilot to commercial application',
  'Partnership-ready platform for investors and industry',
  'Designed for Sahel and tropical African conditions',
];

export default function BiofactoryPage() {
  return (
    <>
      <PageHero
        badge="Biosentials Biofactory"
        title="A Platform for Biological Technology Development and Transfer"
        description="The Biofactory supports technology development, demonstration, validation, operator training, commissioning and transfer to client enterprises."
      />

      {/* Intro */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block px-4 py-1.5 bg-[#1a5c38]/10 text-[#1a5c38] text-xs font-semibold rounded-full tracking-wider uppercase mb-5">
                About the Biofactory
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0f3d24] mb-6 leading-tight">
                Building Transferable Biological Production Capability
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                The Biosentials Biofactory is a technology-development and transfer platform. It brings together clean-plant systems, microbial technologies and biomass valorisation to develop and demonstrate biological production capabilities.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                Validated biological production modules can be designed, commissioned and transferred to companies, investors, cooperatives and institutions. Transfer can include know-how, SOPs, quality procedures and operator training.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Physical production may support demonstration, validation, training and strategically justified commercial activity. The modules below describe capabilities to develop and transfer, not verified installed facilities or current commercial production capacity.
              </p>
              <div className="space-y-3">
                {biofactoryBenefits.map((b) => (
                  <div key={b} className="flex items-start gap-3">
                    <CheckCircle size={18} className="text-[#1a5c38] mt-0.5 flex-shrink-0" />
                    <p className="text-gray-700 text-sm">{b}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-[#0f3d24] to-[#1a5c38] rounded-3xl p-8 text-white"
            >
              <h3 className="font-display text-2xl font-bold mb-6 text-white">The Three Modules</h3>
              <div className="space-y-5">
                {modules.map((m) => (
                  <div key={m.title} className="flex gap-4 items-start p-4 bg-white/10 rounded-xl border border-white/15">
                    <div className="w-10 h-10 bg-[#c9860a]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <m.icon size={20} className="text-[#c9860a]" />
                    </div>
                    <div>
                      <span className="font-mono text-[#c9860a] text-xs font-bold">{m.number}</span>
                      <h4 className="font-semibold text-white text-sm">{m.title}</h4>
                      <p className="text-green-200 text-xs mt-1 leading-relaxed">{m.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Three modules detail */}
      <section className="py-20 bg-[#f8f6f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0f3d24] mb-4">
              Three Transferable Technology Modules
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Each module combines technical development with validation, operator readiness and transfer support. Deployment depends on the requirements and evidence for the client enterprise.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {modules.map((m, i) => (
              <motion.div
                key={m.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ delay: i * 0.15 }}
                className="bg-white rounded-2xl overflow-hidden shadow-sm border border-[#dce8df] hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div
                  className="p-6"
                  style={{ backgroundColor: m.bgColor }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-4xl font-mono font-bold text-gray-300">{m.number}</span>
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${m.color}20` }}
                    >
                      <m.icon size={24} style={{ color: m.color }} />
                    </div>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#0f3d24] mb-2">{m.title}</h3>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 text-sm leading-relaxed mb-5">{m.desc}</p>
                  <ul className="space-y-2">
                    {m.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2 text-sm text-gray-700">
                        <span
                          className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                          style={{ backgroundColor: m.color }}
                        />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
