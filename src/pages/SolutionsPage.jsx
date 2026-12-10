import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import PageHero from '../components/PageHero';
import CTASection from '../components/CTASection';
import { EASE_OUT_EXPO, VIEWPORT_ONCE } from '../components/motion-constants';
import { businessPlatforms } from '../content/company';
import { solutions } from '../content/solutions';

function ServiceDetails({ service }) {
  if (!service) return null;
  const Icon = service.icon;
  return (
    <motion.div
      id={service.id}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
      className="p-6 sm:p-7 bg-[#f8f6f0] rounded-2xl border border-[#dce8df] hover:border-[#1a5c38]/35 hover:shadow-md transition-all scroll-mt-28"
    >
      <div className="flex items-start gap-3.5 mb-3">
        {Icon && (
          <div className="w-10 h-10 rounded-xl bg-[#e8f5ee] text-[#1a5c38] flex items-center justify-center flex-shrink-0">
            <Icon size={20} aria-hidden="true" />
          </div>
        )}
        <div>
          <h3 className="font-display text-xl font-bold text-[#0f3d24]">{service.title}</h3>
          {service.subtitle && <p className="text-xs font-semibold text-[#c9860a] mt-0.5">{service.subtitle}</p>}
        </div>
      </div>
      <p className="text-gray-600 text-sm leading-relaxed mb-4">{service.desc}</p>
      <ul className="list-disc pl-5 space-y-2 text-gray-700 text-sm">
        {service.items.map(item => <li key={item}>{item}</li>)}
      </ul>
      {service.cta && (
        <Link
          to={service.cta.to}
          className="group inline-flex items-center gap-1.5 mt-5 text-[#1a5c38] font-semibold underline underline-offset-4 hover:text-[#0f3d24] transition-colors"
        >
          {service.cta.label}
          <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </motion.div>
  );
}

export default function SolutionsPage() {
  const institutional = solutions.find(service => service.id === 'institutional-support');

  return (
    <>
      <PageHero
        badge="Our Solutions"
        title="Science and Technology That Build Enterprise Capability"
        description="Five business platforms connect scientific knowledge with technology development, local adaptation, validation, transfer and commercialisation."
      />

      {/* Platform jump navigation */}
      <div className="bg-white border-b border-gray-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-semibold text-gray-500 uppercase tracking-wider mr-2">Platforms:</span>
            {businessPlatforms.map((platform, index) => (
              <a
                key={platform.id}
                href={`#${platform.id}`}
                className="px-3.5 py-1.5 rounded-full bg-[#f8f6f0] hover:bg-[#e8f5ee] text-xs font-semibold text-[#0f3d24] border border-[#dce8df] transition-colors"
              >
                <span className="font-mono text-[#c9860a] mr-1.5">{String(index + 1).padStart(2, '0')}</span>
                {platform.title}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
          {businessPlatforms.map((platform, index) => (
            <motion.section
              key={platform.id}
              id={platform.id}
              aria-labelledby={`${platform.id}-title`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
              className="scroll-mt-28 pb-10 border-b border-gray-100 last:border-b-0"
            >
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#e8f5ee] text-[#1a5c38] font-mono text-xs font-bold tracking-wider uppercase">
                Business Platform {String(index + 1).padStart(2, '0')}
              </span>
              <h2 id={`${platform.id}-title`} className="font-display text-3xl font-bold text-[#0f3d24] mt-3 mb-4">
                {platform.title}
              </h2>
              <p className="text-gray-600 leading-relaxed max-w-3xl mb-5">{platform.desc}</p>
              <ul className="grid sm:grid-cols-2 gap-3 list-disc pl-5 mb-8 text-gray-700">
                {platform.items.map(item => <li key={item}>{item}</li>)}
              </ul>
              {platform.categories.length > 0 && (
                <div className="grid lg:grid-cols-2 gap-6">
                  {platform.categories.map(id => (
                    <ServiceDetails key={id} service={solutions.find(service => service.id === id)} />
                  ))}
                </div>
              )}
            </motion.section>
          ))}

          <motion.section
            aria-labelledby="institutional-title"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            className="border-t border-gray-200 pt-10"
          >
            <h2 id="institutional-title" className="font-display text-2xl font-bold text-[#0f3d24] mb-3">
              Complementary Institutional &amp; Fiduciary Support
            </h2>
            <p className="text-gray-600 mb-6 max-w-3xl">
              Institutional coordination and local operational support complement our science-and-technology work. Engagement scope is agreed with each organisation.
            </p>
            <ServiceDetails service={institutional} />
          </motion.section>
        </div>
      </div>

      <CTASection />
    </>
  );
}
