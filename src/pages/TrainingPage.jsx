import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  FlaskConical, Sprout, Lightbulb, TrendingUp, Briefcase, Users, Building2,
  ArrowRight, GraduationCap, CheckCircle, Target,
} from 'lucide-react';
import PageHero from '../components/PageHero';
import CTASection from '../components/CTASection';

const trainingAreas = [
  {
    icon: FlaskConical,
    color: '#1a5c38',
    title: 'Biotechnology & Scientific Training',
    subtitle: 'Laboratory, Tissue Culture & Biological Technologies',
    desc: 'Practical training in biotechnology, laboratory techniques, tissue culture, micropropagation, biological technologies and related scientific applications.',
    items: [
      'Laboratory techniques and practices',
      'Tissue culture and micropropagation',
      'Biological input production',
      'Microbial technologies',
      'Scientific research methods',
      'Quality assurance in biotechnology',
    ],
  },
  {
    icon: Sprout,
    color: '#1a5c38',
    title: 'Agrifood & Production Skills',
    subtitle: 'Nursery, Feed Systems & Food Processing',
    desc: 'Training covering nursery systems, climate-smart agriculture, livestock and feed systems, biomass utilisation, food processing and production practices.',
    items: [
      'Nursery establishment and management',
      'Climate-smart production practices',
      'Livestock feed and silage systems',
      'Biomass utilisation and valorisation',
      'Food processing and value addition',
      'Post-harvest handling',
    ],
  },
  {
    icon: Lightbulb,
    color: '#c9860a',
    title: 'Technology & Innovation',
    subtitle: 'Development, Validation & Deployment',
    desc: 'Training researchers, innovators and technical teams in technology development, validation, deployment and practical application.',
    items: [
      'Technology development processes',
      'Validation and testing frameworks',
      'Technology deployment strategies',
      'Innovation management',
      'Research to application pathways',
      'Technical problem-solving',
    ],
  },
  {
    icon: TrendingUp,
    color: '#c9860a',
    title: 'Technology Commercialisation',
    subtitle: 'Markets, IP & Licensing',
    desc: 'Training in product development, market readiness, partnerships, licensing, intellectual property awareness and commercialisation pathways.',
    items: [
      'Product development for markets',
      'Market readiness assessment',
      'Partnership development strategies',
      'Licensing fundamentals',
      'Intellectual property awareness',
      'Commercialisation pathway planning',
    ],
  },
  {
    icon: Briefcase,
    color: '#1a5c38',
    title: 'Entrepreneurship & Enterprise Development',
    subtitle: 'From Knowledge to Viable Business',
    desc: 'Helping participants transform scientific and technical knowledge into viable businesses, products and services.',
    items: [
      'Business model development',
      'Science-based enterprise creation',
      'Value proposition and market fit',
      'Financial planning for agribusiness',
      'Investor readiness',
      'Enterprise scaling strategies',
    ],
  },
  {
    icon: Users,
    color: '#1a5c38',
    title: 'Youth & Workforce Development',
    subtitle: 'Skills, Employability & Entrepreneurship',
    desc: 'Skills development programmes designed to improve employability, entrepreneurship, technical competence and pathways to employment.',
    items: [
      'Technical skills for employment',
      'Entrepreneurship for young professionals',
      'Career pathways in agrifood biotech',
      'Practical workplace readiness',
      'Digital and data literacy',
      'Leadership and communication skills',
    ],
  },
  {
    icon: Building2,
    color: '#c9860a',
    title: 'Institutional Capacity Building',
    subtitle: 'Tailored Programmes for Organisations',
    desc: 'Tailored training and capacity-development programmes for research institutions, companies, development organisations, government agencies and other institutions.',
    items: [
      'Organisational training needs assessment',
      'Customised programme design',
      'Staff and team capacity development',
      'Institutional systems and processes',
      'Monitoring and evaluation frameworks',
      'Long-term capacity building plans',
    ],
  },
];

const greenPulseStats = [
  { value: '1,500+', label: 'Youth targeted for training and employment', note: 'GreenPulse Concept Target' },
];

export default function TrainingPage() {
  return (
    <>
      <PageHero
        badge="Training & Human Capital Development"
        title="Building the People Behind Innovation."
        description="Biosentials designs and delivers practical training and human capital development programmes that equip researchers, technicians, farmers, entrepreneurs, young professionals and institutions with the knowledge and practical skills required to adopt, develop and scale science- and technology-driven solutions."
      />

      {/* Why Training Matters */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <span className="inline-block px-4 py-1.5 bg-[#1a5c38]/10 text-[#1a5c38] text-xs font-semibold rounded-full tracking-wider uppercase mb-4">
              Our Approach
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0f3d24] mb-5 leading-tight">
              Science and technology only create impact when people can use them.
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              Biosentials treats human capital development as central to the work of building science and
              technology-led enterprises in Africa. Our training programmes are practical, contextualised
              and linked to real production, market and institutional needs.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-3 gap-6">
            {[
              { icon: CheckCircle, title: 'Practical & Applied', desc: 'Hands-on learning tied directly to production systems, laboratories, enterprises and real-world challenges.' },
              { icon: Target, title: 'Contextualised for Africa', desc: 'Programmes designed around the specific needs of African agrifood and biotechnology sectors.' },
              { icon: GraduationCap, title: 'Linked to Opportunity', desc: 'Training connected to employment pathways, enterprise development and institutional capacity building.' },
            ].map((pt, i) => (
              <motion.div
                key={pt.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-6 bg-[#f8f6f0] rounded-2xl"
              >
                <div className="w-12 h-12 bg-[#e8f5ee] rounded-xl flex items-center justify-center mx-auto mb-4">
                  <pt.icon size={22} className="text-[#1a5c38]" />
                </div>
                <h3 className="font-semibold text-[#0f3d24] mb-2">{pt.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{pt.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Training Areas */}
      <section className="py-20 bg-[#f8f6f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="inline-block px-4 py-1.5 bg-[#1a5c38]/10 text-[#1a5c38] text-xs font-semibold rounded-full tracking-wider uppercase mb-4">
              Training Areas
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0f3d24] mb-4">
              Seven areas of learning and development.
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              From biotechnology and agrifood skills to entrepreneurship, commercialisation and institutional
              capacity, our training covers the full value chain of science and technology-led development.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-8">
            {trainingAreas.map((area, i) => (
              <motion.div
                key={area.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 4) * 0.1, duration: 0.5 }}
                className="p-7 bg-white rounded-2xl border border-gray-100 hover:shadow-md transition-all"
              >
                <div className="flex items-start gap-5 mb-5">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${area.color}20` }}
                  >
                    <area.icon size={22} style={{ color: area.color }} />
                  </div>
                  <div>
                    <h2 className="font-display text-xl font-bold text-[#0f3d24] leading-tight mb-1">
                      {area.title}
                    </h2>
                    <p className="text-[#c9860a] text-sm font-medium">{area.subtitle}</p>
                  </div>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">{area.desc}</p>
                <ul className="space-y-2">
                  {area.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-gray-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1a5c38] mt-2 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* GreenPulse Human Capital Section */}
      <section
        className="py-20 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0f3d24 0%, #1a5c38 100%)' }}
      >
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
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mb-12"
          >
            <span className="inline-block px-4 py-1.5 bg-white/15 text-green-100 text-xs font-semibold rounded-full tracking-wider uppercase mb-5">
              GreenPulse Initiative
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-5 leading-tight">
              Human Capital Development for a Growing Bioeconomy.
            </h2>
            <p className="text-green-200 text-lg leading-relaxed">
              The GreenPulse concept incorporates training, skills development and employment pathways
              designed to build local capacity across clean planting-material production, climate-smart
              feed systems, biological solutions, biomass valorisation and agrifood enterprise.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
            {[
              { label: 'Clean Planting Materials', icon: Sprout },
              { label: 'Climate-Smart Feed Systems', icon: Sprout },
              { label: 'Biological Solutions', icon: FlaskConical },
              { label: 'Agrifood Enterprise', icon: Briefcase },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/10 rounded-xl p-4 border border-white/20"
              >
                <item.icon size={20} className="text-[#c9860a] mb-2" />
                <p className="text-white text-sm font-medium">{item.label}</p>
              </motion.div>
            ))}
          </div>

          {/* Target stat with clear disclaimer */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white/10 border border-white/20 rounded-2xl p-8 max-w-lg"
          >
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 bg-[#c9860a]/20 rounded-2xl flex items-center justify-center flex-shrink-0">
                <Target size={26} className="text-[#c9860a]" />
              </div>
              <div>
                <p className="text-[#c9860a] font-bold text-4xl font-display">1,500+</p>
                <p className="text-white font-semibold mt-1">Youth targeted for training and employment</p>
                <div className="mt-3 inline-flex items-center gap-2 px-3 py-1.5 bg-amber-500/20 border border-amber-400/30 rounded-full">
                  <span className="w-2 h-2 rounded-full bg-amber-400 flex-shrink-0" />
                  <p className="text-amber-200 text-xs font-semibold">
                    GreenPulse Concept Target — Not a current achievement
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Join Expert CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-[#f8f6f0] rounded-2xl p-8 md:p-12 text-center"
          >
            <h2 className="font-display text-2xl md:text-3xl font-bold text-[#0f3d24] mb-4">
              Are you a trainer, educator or technical specialist?
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto mb-8">
              Biosentials works with trainers, researchers and subject-matter experts to design and deliver
              effective learning programmes. Join our expert network to explore collaboration opportunities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/join-our-experts"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#1a5c38] text-white font-semibold rounded-full hover:bg-[#0f3d24] transition-colors"
              >
                Join Our Expert Network
                <ArrowRight size={16} />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 border-2 border-[#1a5c38] text-[#1a5c38] font-semibold rounded-full hover:bg-[#1a5c38] hover:text-white transition-all"
              >
                Enquire About Training
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
