import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Leaf, Beaker, Sprout, Apple, RefreshCw, TrendingUp, Building2, GraduationCap, Globe, Layers, ArrowRight, Users
} from 'lucide-react';
import PageHero from '../components/PageHero';
import CTASection from '../components/CTASection';

const solutions = [
  {
    id: 'plant-biotech',
    icon: Leaf,
    color: '#1a5c38',
    title: 'Plant Biotechnology',
    subtitle: 'Clean Planting Materials & Micropropagation',
    desc: 'Tissue culture, nursery development, commercial propagation and disease-free planting materials for priority crops.',
    items: [
      'Tissue culture and in vitro propagation',
      'Disease-free, clean planting materials',
      'Nursery development and hardening',
      'Commercial micropropagation',
      'Date palm propagation pathway',
      'Cactus species propagation',
      'Other high-value crops',
    ],
  },
  {
    id: 'biological-inputs',
    icon: Beaker,
    color: '#1a5c38',
    title: 'Biological Inputs',
    subtitle: 'Microbial & Soil-Health Solutions',
    desc: 'Biofertilizers, microbial inoculants, biostimulants and biopesticide opportunities for sustainable agriculture.',
    items: [
      'Biofertilizers and rhizobium inoculants',
      'Microbial inoculants for soil health',
      'Biostimulants for crop productivity',
      'Biopesticide opportunities',
      'Soil-health monitoring and solutions',
    ],
  },
  {
    id: 'climate-smart',
    icon: Sprout,
    color: '#c9860a',
    title: 'Climate-Smart Agriculture, Feed & Biomass',
    subtitle: 'Cactus, Silage, Feed Blocks & Crop Residues',
    desc: 'Edible and forage cactus, silage, pellets, feed blocks, crop-residue upgrading and biomass valorisation for Sahel and dryland systems.',
    items: [
      'Edible and forage cactus production',
      'Silage development and optimisation',
      'Pellets and feed blocks',
      'Crop-residue upgrading',
      'Biomass valorisation systems',
      'Climate-smart production models',
    ],
  },
  {
    id: 'food-nutrition',
    icon: Apple,
    color: '#1a5c38',
    title: 'Food & Nutrition',
    subtitle: 'Functional Foods, Fortification & Nutraceuticals',
    desc: 'Functional foods, fortified products, protein concentrates and nutraceutical opportunities from African crops.',
    items: [
      'Functional and fortified foods',
      'Protein concentrates and isolates',
      'Nutraceutical development',
      'Moringa products',
      'Bambara groundnut valorisation',
      'Fonio, sesame and amaranth',
      'Orange-fleshed sweet potato products',
    ],
  },
  {
    id: 'circular-bioeconomy',
    icon: RefreshCw,
    color: '#c9860a',
    title: 'Circular Bioeconomy',
    subtitle: 'Biofactory Systems & Biomass-to-Value',
    desc: 'Biofactory systems, agricultural-residue valorisation and biological production with multiple value streams.',
    items: [
      'Biofactory system design',
      'Biomass-to-value pathways',
      'Agricultural-residue valorisation',
      'Biological production systems',
      'Multiple product streams from single feedstocks',
    ],
  },
  {
    id: 'tech-commercialisation',
    icon: TrendingUp,
    color: '#1a5c38',
    title: 'Technology Commercialisation',
    subtitle: 'Assessment, Validation & Licensing',
    desc: 'Technology assessment, product development, validation, partnership development, licensing and commercialisation pathways.',
    items: [
      'Technology assessment and feasibility',
      'Product development and scale-up',
      'Validation and regulatory support',
      'Partnership and licensing development',
      'Commercialisation strategy and pathways',
    ],
  },
  {
    id: 'institutional-support',
    icon: Building2,
    color: '#c9860a',
    title: 'Fiduciary & Institutional Support',
    subtitle: 'Local Financial Administration',
    desc: 'Trusted local financial administration and operational support for international organisations working in Nigeria.',
    items: [
      'Programme and event fund administration',
      'Approved payment execution',
      'Transaction records and documentation',
      'Financial reporting and reconciliation',
      'Local operational payments',
    ],
    disclaimer: 'The international organisation retains ownership and control of its funds and approves payments in accordance with the applicable mandate, procedures and controls.',
  },
  {
    id: 'training-hcd',
    icon: Users,
    color: '#1a5c38',
    title: 'Training & Human Capital Development',
    subtitle: 'Building the People Behind Innovation',
    desc: 'Biosentials designs and delivers practical training and human capital development programmes that equip researchers, technicians, farmers, entrepreneurs, young professionals and institutions with the knowledge and skills to adopt, develop and scale science-led solutions.',
    items: [
      'Biotechnology & scientific training',
      'Agrifood & production skills',
      'Technology & innovation training',
      'Technology commercialisation',
      'Entrepreneurship & enterprise development',
      'Youth & workforce development',
      'Institutional capacity building',
    ],
    cta: { label: 'Explore Training & Human Capital Development', to: '/training-human-capital' },
  },
  {
    id: 'capacity-development',
    icon: GraduationCap,
    color: '#1a5c38',
    title: 'Capacity Development',
    subtitle: 'Training & Technology Deployment',
    desc: 'Biotechnology training, agrifood innovation, enterprise development, technology deployment and capacity-building programmes.',
    items: [
      'Biotechnology training programmes',
      'Agrifood innovation training',
      'Enterprise development courses',
      'Technology deployment support',
      'Technical learning and skills transfer',
      'Capacity-building programme design',
    ],
  },
  {
    id: 'global-south',
    icon: Globe,
    color: '#c9860a',
    title: 'Global South Partnerships',
    subtitle: 'Technology & Institutional Linkages',
    desc: 'Business linkages, technology connections, institutional partnerships and researcher/investor connections in biotechnology.',
    items: [
      'Business and trade linkages',
      'Technology transfer connections',
      'Institutional partnership facilitation',
      'Researcher network connections',
      'Investor and co-financing connections',
      'Biotechnology opportunity matching',
    ],
  },
  {
    id: 'programme-design',
    icon: Layers,
    color: '#1a5c38',
    title: 'Programme Design & Implementation',
    subtitle: 'From Concept to Field Delivery',
    desc: 'Complete programme design and implementation — from seedling development and nurseries to plantation development, contract farming and technical training.',
    items: [
      'Livestock upgrading programmes',
      'Seedling and nursery development',
      'Nursery establishment and management',
      'Plantation development',
      'Contract farming systems',
      'Technical training and field delivery',
      'Production system design',
    ],
  },
];

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        badge="Our Solutions"
        title="Science applied to real-world challenges."
        description="We combine scientific expertise, technology development and commercial thinking to create solutions that can move from laboratory and pilot environments into practical use."
      />

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8">
            {solutions.map((sol, i) => (
              <motion.div
                key={sol.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 4) * 0.1, duration: 0.5 }}
                className="p-7 bg-[#f8f6f0] rounded-2xl border border-gray-100 hover:shadow-md transition-all"
              >
                <div className="flex items-start gap-5 mb-5">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${sol.color}20` }}
                  >
                    <sol.icon size={22} style={{ color: sol.color }} />
                  </div>
                  <div>
                    <h2 className="font-display text-xl font-bold text-[#0f3d24] leading-tight mb-1">
                      {sol.title}
                    </h2>
                    <p className="text-[#c9860a] text-sm font-medium">{sol.subtitle}</p>
                  </div>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">{sol.desc}</p>
                <ul className="space-y-2">
                  {sol.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-gray-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1a5c38] mt-2 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                {sol.disclaimer && (
                  <div className="mt-5 p-3 bg-amber-50 border border-amber-200 rounded-lg">
                    <p className="text-amber-800 text-xs leading-relaxed">
                      <strong>Note:</strong> {sol.disclaimer}
                    </p>
                  </div>
                )}
                {sol.cta && (
                  <div className="mt-6 pt-5 border-t border-gray-200">
                    <Link
                      to={sol.cta.to}
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1a5c38] text-white text-sm font-semibold rounded-full hover:bg-[#0f3d24] transition-colors"
                    >
                      {sol.cta.label}
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
