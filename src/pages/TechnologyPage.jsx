import { motion } from 'framer-motion';
import PageHero from '../components/PageHero';
import CTASection from '../components/CTASection';
import { StaggerGroup, StaggerItem } from '../components/MotionPrimitives';
import { EASE_OUT_EXPO, VIEWPORT_ONCE } from '../components/motion-constants';
import { developmentStages } from '../content/company';

const technologyAreas = [
  'Plant Tissue Culture & Propagation',
  'Microbial Bioinput Development',
  'Cactus & Biomass Valorisation',
  'Functional Food Processing',
  'Biological Diagnostics',
  'Biopesticide Formulation',
];

export default function TechnologyPage() {
  return (
    <>
      <PageHero
        badge="Technology & Innovation"
        title="Developing Technology for Independent Enterprise Capability"
        description="Scientific knowledge, local adaptation and evidence guide the development of transferable technologies, know-how and production systems."
      />

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
          >
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0f3d24] mb-5">
              Technology Development Pathway
            </h2>
            <p className="text-gray-600 leading-relaxed max-w-3xl mb-10">
              Progression depends on evidence of technical performance, customer need, commercial viability, quality and transferability. This six-stage development pathway is distinct from the broader Knowledge → Technology → Validation → Transfer → Enterprise → Market → Impact model.
            </p>
          </motion.div>

          <StaggerGroup as="ol" staggerDelay={0.07} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {developmentStages.map((stage, index) => (
              <StaggerItem
                as="li"
                key={stage.label}
                className="group p-7 rounded-2xl bg-[#f8f6f0] border border-[#dce8df] hover:border-[#1a5c38]/40 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <span className="font-mono text-[#c9860a] font-bold text-sm tracking-wider">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="font-display text-xl font-bold text-[#0f3d24] mt-3 mb-3">{stage.label}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-5">{stage.desc}</p>
                <ul className="list-disc pl-5 space-y-2 text-gray-700 text-sm">
                  {stage.points.map(point => <li key={point}>{point}</li>)}
                </ul>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-[#f8f6f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
          >
            <h2 className="font-display text-3xl font-bold text-[#0f3d24] mb-5">Technology Areas</h2>
            <p className="text-gray-600 max-w-3xl leading-relaxed mb-8">
              These areas describe our technology interests and potential applications. Readiness and deployment scope depend on the evidence for each specific technology; inclusion here does not establish commercial availability.
            </p>
          </motion.div>

          <StaggerGroup as="ul" staggerDelay={0.06} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {technologyAreas.map((area, idx) => (
              <StaggerItem
                as="li"
                key={area}
                className="bg-white p-5 rounded-xl border border-[#dce8df] text-[#0f3d24] font-semibold flex items-center gap-3 hover:border-[#1a5c38]/40 hover:shadow-md transition-all"
              >
                <span className="font-mono text-xs text-[#c9860a] font-bold">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                {area}
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <CTASection />
    </>
  );
}
