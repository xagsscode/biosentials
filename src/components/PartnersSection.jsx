import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { StaggerGroup, StaggerItem } from './MotionPrimitives';
import { EASE_OUT_EXPO, VIEWPORT_ONCE } from './motion-constants';

const partners = [
  { name: 'InvestJigawa', logo: '/partners1.jpeg', width: 1280, height: 730 },
  { name: 'Kano State Investment Promotion Agency', logo: '/partners2.jpeg', width: 912, height: 912 },
  { name: 'Basani', logo: '/partners3.jpeg', width: 1280, height: 492 },
  { name: 'Afrizônia Hub', logo: '/partners4.jpeg', width: 1280, height: 1034 },
];

export default function PartnersSection() {
  return (
    <section id="our-partners" aria-labelledby="partners-title" className="py-16 sm:py-24 bg-[#f8f6f0] border-b border-[#dce8df] scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
          className="text-center mb-12"
        >
          <h2 id="partners-title" className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#0f3d24] tracking-tight">
            Our Partners
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed mt-5">
            We serve businesses, research institutions, governments, investors and development partners seeking technology and independent enterprise capability.
          </p>
          <div aria-hidden="true" className="w-16 h-1 bg-[#c9860a] rounded-full mx-auto mt-5" />
        </motion.div>

        <StaggerGroup as="ul" staggerDelay={0.08} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {partners.map((partner) => (
            <StaggerItem
              as="li"
              key={partner.logo}
              className="group bg-white rounded-2xl border border-[#dce8df] p-6 shadow-sm hover:shadow-lg hover:border-[#1a5c38]/30 hover:-translate-y-1 transition-all duration-300 flex flex-col items-center"
            >
              <div className="w-full h-44 flex items-center justify-center mb-5 overflow-hidden">
                <img
                  src={partner.logo}
                  alt={`${partner.name} logo`}
                  width={partner.width}
                  height={partner.height}
                  loading="lazy"
                  decoding="async"
                  className="max-w-full max-h-full w-auto h-auto object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <p className="text-center text-sm font-semibold text-[#0f3d24] leading-relaxed mt-auto">
                {partner.name}
              </p>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <div className="text-center mt-10">
          <Link
            to="/partners"
            className="group inline-flex items-center justify-center gap-2 py-3 text-[#1a5c38] font-semibold underline underline-offset-4 hover:text-[#0f3d24] transition-colors"
          >
            Explore our partnerships
            <ArrowRight size={18} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
