import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { AmbientOrbs } from './MotionPrimitives';
import { EASE_OUT_EXPO, VIEWPORT_ONCE } from './motion-constants';

export default function CTASection() {
  return (
    <section className="py-24 bg-[#0f3d24] relative overflow-hidden">
      <AmbientOrbs variant="cta" />
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
        className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        <span className="inline-block px-4 py-1.5 bg-[#c9860a]/20 border border-[#c9860a]/30 text-[#edbc57] font-mono text-xs font-semibold rounded-full tracking-wider uppercase mb-6">
          Let&apos;s Work Together
        </span>
        <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
          Have a scientific, technological or commercial challenge?
        </h2>
        <p className="text-green-200 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
          Talk to Biosentials about technology development, local adaptation, validation, know-how transfer, operator readiness and enterprise capability.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
            <Link
              to="/contact"
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#c9860a] text-white font-semibold rounded-full hover:bg-[#b5780a] shadow-lg shadow-black/20 transition-all text-base"
            >
              Contact Biosentials
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
          <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
            <Link
              to="/solutions"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/15 text-white font-semibold rounded-full border border-white/25 hover:bg-white/25 transition-all text-base"
            >
              Explore Solutions
            </Link>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
