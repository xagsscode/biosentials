import { greenPulseTargets, targetDisclaimer } from '../content/company';
import { motion } from 'framer-motion';
import { AlertTriangle, Leaf, Users, Sprout, CheckCircle } from 'lucide-react';
import PageHero from '../components/PageHero';
import CTASection from '../components/CTASection';

const programmeAreas = [
  {
    icon: Users,
    title: 'Livestock Upgrading',
    desc: 'Programme design and implementation for improved livestock production, feed systems, breeding and associated biotechnology applications.',
    points: ['Feed system development', 'Breed improvement programmes', 'Biotechnology applications for livestock', 'Production system optimisation'],
  },
  {
    icon: Sprout,
    title: 'Seedling & Nursery Development',
    desc: 'Integrated programmes covering planting-material development, nursery establishment, propagation, hardening, field establishment and technical support.',
    points: ['Planting material sourcing and development', 'Nursery design and establishment', 'Propagation and hardening protocols', 'Field establishment and follow-up'],
  },
  {
    icon: Leaf,
    title: 'Plantation & Contract Farming',
    desc: 'End-to-end production programmes linking planting material, farmer organisation, technical assistance, plantation establishment, aggregation and market linkages.',
    points: ['Plantation design and establishment', 'Farmer organisation and training', 'Technical assistance delivery', 'Aggregation and market linkage'],
  },
];

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        badge="Projects & Initiatives"
        title="Building solutions for scale."
        description="Our initiatives connect technology development, validation and transfer with enterprise opportunities. Programme targets and development pathways are distinguished from achieved results."
      />

      {/* Disclaimer banner */}
      <div className="bg-amber-50 border-b border-amber-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-start gap-3">
            <AlertTriangle size={18} className="text-amber-600 flex-shrink-0 mt-0.5" />
            <p className="text-amber-800 text-sm">
              <strong>Important:</strong> Numerical targets and ambitions presented on this page represent
              concept-stage goals and development ambitions, not current achievements. They are clearly
              labelled as targets or ambitions.
            </p>
          </div>
        </div>
      </div>

      {/* Sahel GreenPulse */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="inline-block px-4 py-1.5 bg-[#1a5c38]/10 text-[#1a5c38] text-xs font-semibold rounded-full tracking-wider uppercase">
                  Integrated Bioeconomy Concept
                </span>
                <span className="inline-block px-3 py-1 bg-amber-100 text-amber-700 text-xs font-semibold rounded-full">
                  Programme Concept
                </span>
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0f3d24] mb-5 leading-tight">
                Sahel GreenPulse
              </h2>
              <h3 className="font-display text-xl font-semibold text-[#1a5c38] mb-4">An Integrated Bioeconomy Programme Concept for Kano and the Wider Sahel</h3>
              <p className="text-gray-600 leading-relaxed mb-5">
                An integrated bioeconomy concept for Kano and the wider Sahel, linking clean planting
                materials, cactus-based feed, biological solutions, biomass valorisation and agrifood
                enterprise — designed to create multiple interconnected value chains for farmers,
                processors and enterprises.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                GreenPulse envisions a networked system of biological production, processing and
                commercialisation — where clean inputs feed improved production, improved production
                generates biomass, and biomass is converted into feed, fuel and further products.
              </p>

              <h4 className="font-semibold text-[#0f3d24] mb-4 text-sm uppercase tracking-wide">Key Components</h4>
              <div className="space-y-3">
                {[
                  'Clean planting material supply (date palm, cactus, priority crops)',
                  'Cactus-based feed system for dryland livestock',
                  'Biological inputs for soil health and productivity',
                  'Biomass valorisation and circular production',
                  'Agrifood enterprise and processing development',
                  'Youth employment and capacity building',
                ].map((pt) => (
                  <div key={pt} className="flex items-start gap-2.5">
                    <CheckCircle size={15} className="text-[#1a5c38] mt-0.5 flex-shrink-0" />
                    <p className="text-gray-700 text-sm">{pt}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              {/* Target callout */}
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 mb-6">
                <div className="flex items-center gap-2 mb-4">
                  <AlertTriangle size={16} className="text-amber-600" />
                  <span className="text-amber-700 text-xs font-bold uppercase tracking-wider">
                    GreenPulse Concept — Targets & Ambitions Only
                  </span>
                </div>
                <p className="text-amber-800 text-xs mb-5 leading-relaxed">
                  {targetDisclaimer}
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {greenPulseTargets.map((t) => (
                    <div key={t.label} className="bg-white rounded-xl p-4 border border-amber-100 text-center">
                      <p className="font-mono font-bold text-2xl text-[#0f3d24] mb-1">{t.value}</p>
                      <p className="text-gray-600 text-xs leading-tight">{t.label} — {t.status}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Scope note */}
              <div className="bg-[#f8f6f0] rounded-2xl p-5 border border-gray-100">
                <h4 className="font-semibold text-[#0f3d24] mb-2 text-sm">Geographic Focus</h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Initially focused on Kano State and the immediate Sahel region of northern Nigeria,
                  with an ambition to extend the model to other Sahel countries where similar
                  agro-ecological and market conditions apply.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Date Palm Platform */}
      <section className="py-20 bg-[#f8f6f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-[#0f3d24] to-[#2d7a4f] rounded-3xl p-8 text-white"
            >
              <div className="w-16 h-16 bg-white/15 rounded-2xl flex items-center justify-center mb-5">
                <Leaf size={28} className="text-[#c9860a]" />
              </div>
              <span className="inline-block px-3 py-1 bg-white/15 text-green-100 text-xs font-semibold rounded-full mb-4">
                In Development
              </span>
              <h2 className="font-display text-3xl font-bold text-white mb-4">Developing an Integrated Date Palm Technology Pathway</h2>
              <p className="text-green-200 leading-relaxed mb-6">
                A developing pathway for clean date-palm planting material, nursery establishment,
                acclimatisation, future commercial propagation, plantation development and market opportunities. Not every stage is operational; deployment depends on validation and enterprise readiness.
              </p>
              <div className="space-y-3">
                {[
                  'Tissue culture and in vitro propagation development',
                  'Acclimatisation and nursery hardening protocols',
                  'Variety selection and source material assessment',
                  'Nursery establishment pathways',
                  'Commercial propagation scale-up planning',
                  'Plantation development planning',
                  'Market and partnership development',
                ].map((pt) => (
                  <div key={pt} className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#c9860a] mt-2 flex-shrink-0" />
                    <p className="text-green-200 text-sm">{pt}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block px-4 py-1.5 bg-[#1a5c38]/10 text-[#1a5c38] text-xs font-semibold rounded-full tracking-wider uppercase mb-5">
                Strategic Context
              </span>
              <h3 className="font-display text-2xl font-bold text-[#0f3d24] mb-4">
                A high-value crop with significant market opportunity
              </h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Date palm (Phoenix dactylifera) is a strategic crop for northern Nigeria and the Sahel —
                combining high commercial value, food security importance, cultural significance and
                climate resilience.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                Access to certified, disease-free planting material is a major constraint to expanding
                quality date palm production. Biosentials is developing a tissue-culture-based propagation
                pathway to address this gap.
              </p>
              <p className="text-gray-600 leading-relaxed">
                This platform connects directly to the Biofactory model and the broader GreenPulse
                bioeconomy concept for Kano and the Sahel.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Programme Development */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="inline-block px-4 py-1.5 bg-[#1a5c38]/10 text-[#1a5c38] text-xs font-semibold rounded-full tracking-wider uppercase mb-4">
              Programme Development
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0f3d24] mb-4">
              From concept to implementation.
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Biosentials can design, coordinate and implement complete biotechnology and agrifood
              programmes — bringing together technical expertise, training, production systems,
              partnerships and field delivery.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {programmeAreas.map((prog, i) => (
              <motion.div
                key={prog.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ delay: i * 0.1 }}
                className="group p-7 bg-[#f8f6f0] rounded-2xl border border-[#dce8df] hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-[#e8f5ee] group-hover:bg-[#1a5c38] rounded-xl flex items-center justify-center mb-5 transition-colors">
                  <prog.icon size={22} className="text-[#1a5c38] group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#0f3d24] mb-3">{prog.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-5">{prog.desc}</p>
                <ul className="space-y-2">
                  {prog.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2 text-sm text-gray-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1a5c38] mt-2 flex-shrink-0" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
