import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { valueChain, developmentStages } from '../content/company';
import { AmbientOrbs, StaggerGroup, StaggerItem } from './MotionPrimitives';
import { EASE_OUT_EXPO, VIEWPORT_ONCE } from './motion-constants';

export default function ValuePathway({ development = false }) {
  const items = development ? developmentStages : valueChain;

  return (
    <section className="relative py-16 sm:py-24 bg-[#0f3d24] text-white overflow-hidden">
      <AmbientOrbs variant="cta" />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
          backgroundSize: '30px 30px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
        >
          <span className="inline-block px-4 py-1.5 bg-white/10 border border-white/15 text-[#edbc57] font-mono text-xs font-semibold rounded-full tracking-wider uppercase mb-4">
            {development ? 'Six-Stage Pathway' : 'Value Model'}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold mb-5">
            {development ? 'Technology Development Pathway' : 'From Knowledge to Enterprise Impact'}
          </h2>
          <p className="text-green-100 max-w-3xl leading-relaxed mb-10">
            {development
              ? 'Progression depends on evidence of technical performance, customer need, commercial viability, quality and transferability. This development process supports the broader knowledge-to-enterprise impact model.'
              : 'Partnerships support every stage, connecting scientific knowledge with independent enterprise capability and commercial outcomes.'}
          </p>
        </motion.div>

        <StaggerGroup as="ol" staggerDelay={0.07} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((item, index) => (
            <StaggerItem
              as="li"
              key={item.label}
              className={`group rounded-2xl bg-white/[0.08] backdrop-blur-sm border border-white/15 p-6 hover:bg-white/[0.14] hover:border-[#edbc57]/40 transition-all duration-300 ${
                !development && index === items.length - 1 ? 'sm:col-span-2 lg:col-span-3' : ''
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[#edbc57] text-sm font-bold tracking-wider">
                  {String(index + 1).padStart(2, '0')} <span aria-hidden="true">→</span>
                </span>
                <span className="w-2 h-2 rounded-full bg-[#edbc57]/50 group-hover:bg-[#edbc57] group-hover:scale-125 transition-all" />
              </div>
              <h3 className="font-display font-semibold text-lg mt-1 mb-2 text-white">{item.label}</h3>
              <p className="text-green-100 text-sm leading-relaxed">{item.desc}</p>
            </StaggerItem>
          ))}
        </StaggerGroup>

        {development && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Link
              to="/technology"
              className="group inline-flex items-center gap-2 mt-8 font-semibold text-[#edbc57] hover:text-white underline underline-offset-4 transition-colors"
            >
              Explore Technology &amp; Innovation
              <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        )}
      </div>
    </section>
  );
}
