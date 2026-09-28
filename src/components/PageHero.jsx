import { motion } from 'framer-motion';

export default function PageHero({ title, subtitle, description, badge, imageUrl }) {
  return (
    <section
      className="relative pt-32 pb-20 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0f3d24 0%, #1a5c38 50%, #2d7a4f 100%)',
      }}
    >
      {imageUrl && <img src={imageUrl} alt="" className="absolute inset-0 w-full h-full object-cover opacity-20" />}
      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-white/5 -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-white/5 translate-y-1/2 -translate-x-1/4" />

      {/* Dot pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          {badge && (
            <span className="inline-block px-4 py-1.5 bg-white/15 text-green-100 text-xs font-semibold rounded-full tracking-wider uppercase mb-4">
              {badge}
            </span>
          )}
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            {title}
          </h1>
          {subtitle && (
            <p className="text-green-100 text-xl font-medium mb-4">{subtitle}</p>
          )}
          {description && (
            <p className="text-green-200 text-lg leading-relaxed">{description}</p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
