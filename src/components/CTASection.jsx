import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function CTASection() {
  return (
    <section className="py-24 bg-[#0f3d24] relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-[#c9860a]/10 -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-60 h-60 rounded-full bg-white/5 translate-y-1/2 -translate-x-1/4" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        <span className="inline-block px-4 py-1.5 bg-[#c9860a]/20 text-[#c9860a] text-xs font-semibold rounded-full tracking-wider uppercase mb-6">
          Let's Work Together
        </span>
        <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
          Have a scientific, technological or commercial challenge?
        </h2>
        <p className="text-green-200 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
          Talk to Biosentials about technology development, clean planting materials, biological solutions,
          food and nutrition innovation, Biofactory development or strategic partnerships.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#c9860a] text-white font-semibold rounded-full hover:bg-[#b5780a] transition-colors text-base"
          >
            Contact Biosentials
            <ArrowRight size={18} />
          </Link>
          <Link
            to="/solutions"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/15 text-white font-semibold rounded-full hover:bg-white/25 transition-colors text-base"
          >
            Explore Solutions
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
