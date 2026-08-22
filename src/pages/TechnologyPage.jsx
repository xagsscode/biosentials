import { motion } from 'framer-motion';
import { Microscope, Cog, TrendingUp, ArrowRight, CheckCircle, FlaskConical } from 'lucide-react';
import PageHero from '../components/PageHero';
import CTASection from '../components/CTASection';

const pillars = [
  {
    icon: Microscope,
    number: '01',
    title: 'Research & Development',
    subtitle: 'Scientific exploration and laboratory work',
    desc: 'Scientific research, laboratory work and technology exploration — building the knowledge base that underpins every solution Biosentials develops.',
    points: [
      'Applied biological and agricultural research',
      'Technology scouting and assessment',
      'Laboratory method development',
      'Scientific validation and data generation',
      'Collaboration with research institutions',
      'Literature and IP landscape analysis',
    ],
  },
  {
    icon: Cog,
    number: '02',
    title: 'Process & Product Development',
    subtitle: 'From science to practical products',
    desc: 'Transforming scientific knowledge into practical products and processes that are reproducible, scalable and market-ready.',
    points: [
      'Process design and optimisation',
      'Product formulation and development',
      'Pilot and prototype production',
      'Quality control system development',
      'Regulatory and standards assessment',
      'Scale-up pathway planning',
    ],
  },
  {
    icon: TrendingUp,
    number: '03',
    title: 'Scale & Commercialisation',
    subtitle: 'Bringing solutions to market',
    desc: 'Validation, partnerships, licensing, market development and commercial deployment — connecting innovation with real-world economic value.',
    points: [
      'Commercial validation and demonstration',
      'Market analysis and entry strategy',
      'Partnership and licensing development',
      'Technology transfer frameworks',
      'Business model development',
      'Investment readiness support',
    ],
  },
];

const techAreas = [
  { label: 'Plant Tissue Culture & Propagation', status: 'Active' },
  { label: 'Microbial Bioinput Development', status: 'Active' },
  { label: 'Cactus & Biomass Valorisation', status: 'Active' },
  { label: 'Functional Food Processing', status: 'Development' },
  { label: 'Biological Diagnostics', status: 'Exploration' },
  { label: 'Biopesticide Formulation', status: 'Exploration' },
];

const statusColors = {
  Active: { bg: '#e8f5ee', text: '#1a5c38' },
  Development: { bg: '#fef3e2', text: '#c9860a' },
  Exploration: { bg: '#f3f4f6', text: '#6b7280' },
};

export default function TechnologyPage() {
  return (
    <>
      <PageHero
        badge="Technology & Innovation"
        title="Where science becomes useful."
        description="A portfolio of biological technologies and product opportunities being assessed and developed according to scientific merit, market need, feasibility and scalability."
      />

      {/* Three pillars */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="inline-block px-4 py-1.5 bg-[#1a5c38]/10 text-[#1a5c38] text-xs font-semibold rounded-full tracking-wider uppercase mb-4">
              Our Innovation Framework
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0f3d24] mb-4">
              Three pillars of technology development
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We move science through a structured development pathway — from initial research
              through to commercial deployment and enterprise creation.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {pillars.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="relative"
              >
                <div className="bg-[#f8f6f0] rounded-2xl p-7 border border-gray-100 h-full hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-5xl font-display font-bold text-gray-100">{p.number}</span>
                    <div className="w-12 h-12 bg-[#e8f5ee] rounded-xl flex items-center justify-center">
                      <p.icon size={24} className="text-[#1a5c38]" />
                    </div>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#0f3d24] mb-1">{p.title}</h3>
                  <p className="text-[#c9860a] text-sm font-medium mb-4">{p.subtitle}</p>
                  <p className="text-gray-600 text-sm leading-relaxed mb-5">{p.desc}</p>
                  <ul className="space-y-2">
                    {p.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2 text-sm text-gray-700">
                        <CheckCircle size={14} className="text-[#1a5c38] mt-0.5 flex-shrink-0" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
                {i < pillars.length - 1 && (
                  <div className="hidden md:flex absolute top-1/2 -right-4 z-10 w-8 h-8 bg-white rounded-full border border-gray-200 shadow-sm items-center justify-center">
                    <ArrowRight size={14} className="text-[#c9860a]" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology portfolio */}
      <section className="py-20 bg-[#f8f6f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="inline-block px-4 py-1.5 bg-[#1a5c38]/10 text-[#1a5c38] text-xs font-semibold rounded-full tracking-wider uppercase mb-5">
                Technology Portfolio
              </span>
              <h2 className="font-display text-3xl font-bold text-[#0f3d24] mb-5 leading-tight">
                Technology development across multiple domains
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Our portfolio spans plant biotechnology, microbial technologies, food processing and
                beyond — each assessed according to scientific merit, market need, technical feasibility
                and potential for scale.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We work with research institutions, technology developers and industry partners to
                accelerate the development pathway from promising science to commercially viable solutions.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
            >
              <h3 className="font-semibold text-[#0f3d24] mb-5 flex items-center gap-2">
                <FlaskConical size={18} className="text-[#1a5c38]" />
                Current Technology Areas
              </h3>
              <div className="space-y-3">
                {techAreas.map((area) => {
                  const colors = statusColors[area.status];
                  return (
                    <div
                      key={area.label}
                      className="flex items-center justify-between py-3 px-4 bg-[#f8f6f0] rounded-xl"
                    >
                      <span className="text-gray-700 text-sm font-medium">{area.label}</span>
                      <span
                        className="text-xs font-semibold px-3 py-1 rounded-full"
                        style={{ backgroundColor: colors.bg, color: colors.text }}
                      >
                        {area.status}
                      </span>
                    </div>
                  );
                })}
              </div>
              <div className="mt-5 pt-5 border-t border-gray-100 flex gap-4 text-xs text-gray-500">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#1a5c38]" /> Active
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#c9860a]" /> Development
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-gray-300" /> Exploration
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
