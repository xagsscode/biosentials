import { motion } from 'framer-motion';
import { AmbientOrbs } from './MotionPrimitives';
import { EASE_OUT_EXPO } from './motion-constants';

export default function PageHero({ title, subtitle, description, badge, imageUrl }) {
  return (
    <section
      className="relative pt-32 pb-20 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #072918 0%, #0f3d24 45%, #1a5c38 100%)',
      }}
    >
      {imageUrl && <img src={imageUrl} alt="" className="absolute inset-0 w-full h-full object-cover opacity-20" />}
      <AmbientOrbs variant="hero" />

      {/* Decorative rings */}
      <div aria-hidden="true" className="absolute top-0 right-0 w-96 h-96 rounded-full border border-white/10 -translate-y-1/2 translate-x-1/3 animate-pulse-ring pointer-events-none" />
      <div aria-hidden="true" className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-white/5 translate-y-1/2 -translate-x-1/4 pointer-events-none" />

      {/* Dot pattern */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {badge && (
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
              className="inline-block px-4 py-1.5 bg-white/15 backdrop-blur-sm border border-white/15 text-green-100 font-mono text-xs font-semibold rounded-full tracking-wider uppercase mb-5"
            >
              {badge}
            </motion.span>
          )}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-5"
          >
            {title}
          </motion.h1>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.55, delay: 0.2, ease: EASE_OUT_EXPO }}
            className="w-16 h-1 bg-[#c9860a] rounded-full mb-5 origin-left"
          />
          {subtitle && (
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: EASE_OUT_EXPO }}
              className="text-green-100 text-xl font-medium mb-4"
            >
              {subtitle}
            </motion.p>
          )}
          {description && (
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: EASE_OUT_EXPO }}
              className="text-green-200 text-lg leading-relaxed"
            >
              {description}
            </motion.p>
          )}
        </div>
      </div>
    </section>
  );
}
