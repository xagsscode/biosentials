import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight, Microscope, Leaf, FlaskConical, Globe, TrendingUp,
  ShieldCheck, Users, Sprout, Beaker, Factory, BookOpen, GraduationCap, UserCheck,
} from 'lucide-react';
import CTASection from '../components/CTASection';
import logo from '../assets/logo2.png';

const pillars = [
  { icon: Microscope, label: 'Research', color: '#1a5c38' },
  { icon: FlaskConical, label: 'Technology', color: '#1a5c38' },
  { icon: TrendingUp, label: 'Product Development', color: '#c9860a' },
  { icon: Globe, label: 'Commercialisation', color: '#c9860a' },
];

const whyPoints = [
  { icon: Microscope, text: 'Science and technology at the core of our work' },
  { icon: Sprout, text: 'Solutions designed around real production and market needs' },
  { icon: ShieldCheck, text: 'Strong links between research, product development and enterprise' },
  { icon: Globe, text: 'Partnership-oriented and built for scale' },
];

const solutionCards = [
  {
    icon: Leaf,
    title: 'Plant Biotechnology',
    desc: 'Tissue culture, clean planting materials, micropropagation and commercial propagation for date palm, cactus and other priority crops.',
    to: '/solutions',
  },
  {
    icon: Beaker,
    title: 'Biological Inputs',
    desc: 'Biofertilizers, microbial inoculants, biostimulants and soil-health solutions for sustainable production systems.',
    to: '/solutions',
  },
  {
    icon: Sprout,
    title: 'Climate-Smart Agriculture',
    desc: 'Edible and forage cactus, silage, pellets, feed blocks, crop-residue upgrading and biomass valorisation.',
    to: '/solutions',
  },
  {
    icon: Factory,
    title: 'Biofactory Systems',
    desc: 'Integrated biological production models linking clean plant factory, bioprocessing and biomass-to-value streams.',
    to: '/biofactory',
  },
  {
    icon: TrendingUp,
    title: 'Technology Commercialisation',
    desc: 'Technology assessment, validation, partnership development, licensing and commercialisation pathways.',
    to: '/technology',
  },
  {
    icon: BookOpen,
    title: 'Programme Development',
    desc: 'Designing and implementing complete agrifood biotechnology programmes from concept to field delivery.',
    to: '/projects',
  },
];

const stats = [
  { value: '8+', label: 'Solution Areas' },
  { value: '3', label: 'Flagship Platforms' },
  { value: '20k+', label: 'Farmers Targeted' },
  { value: '1,500+', label: 'Youth for Training' },
];

function HeroSection() {
  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden pt-20"
      style={{
        background: 'linear-gradient(135deg, #0a2c1a 0%, #0f3d24 40%, #1a5c38 80%, #2d7a4f 100%)',
      }}
    >
      {/* Background decorations */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
        />
        <div className="absolute top-1/4 right-0 w-[600px] h-[600px] rounded-full bg-white/5 translate-x-1/2" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] rounded-full bg-[#c9860a]/10 translate-y-1/3" />
        <div className="absolute top-0 left-0 w-[300px] h-[300px] rounded-full bg-[#c9860a]/5 -translate-x-1/2 -translate-y-1/2" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            {/* Official logo */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-6"
            >
              <img
                src={logo}
                alt="Biosentials Global Services Ltd"
                className="h-16 sm:h-20 w-auto object-contain brightness-0 invert"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-white/10 text-green-100 text-xs font-semibold px-4 py-2 rounded-full mb-6 tracking-wider"
            >
              <span className="w-2 h-2 rounded-full bg-[#c9860a] animate-pulse" />
              CAC Reg. No. 1303133 · Nigeria
            </motion.div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
              Solutions in
              <span className="text-[#c9860a] block">Science &</span>
              Technology.
            </h1>

            <p className="text-green-100 text-lg leading-relaxed mb-8 max-w-xl">
              We translate bioscience, biotechnology and applied technology into practical products,
              services and enterprise solutions for agriculture, food, nutrition and sustainable development.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/solutions"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#c9860a] text-white font-semibold rounded-full hover:bg-[#b5780a] transition-all hover:shadow-lg text-base"
              >
                Explore Our Solutions
                <ArrowRight size={18} />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white/15 text-white font-semibold rounded-full hover:bg-white/25 transition-all text-base backdrop-blur-sm"
              >
                Partner With Us
              </Link>
            </div>
          </motion.div>

          {/* Right visual card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="hidden lg:block"
          >
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
              <p className="text-green-100 text-sm font-medium mb-6 uppercase tracking-wider">
                From scientific knowledge to useful, scalable solutions
              </p>
              <div className="grid grid-cols-2 gap-4">
                {pillars.map((p, i) => (
                  <motion.div
                    key={p.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className="bg-white/10 rounded-2xl p-4 text-center border border-white/10 hover:bg-white/15 transition-colors"
                  >
                    <p.icon size={28} className="mx-auto mb-2 text-[#c9860a]" />
                    <p className="text-white font-medium text-sm">{p.label}</p>
                  </motion.div>
                ))}
              </div>
              <div className="mt-6 pt-6 border-t border-white/20 grid grid-cols-4 gap-3 text-center">
                {stats.map((s) => (
                  <div key={s.label}>
                    <p className="text-[#c9860a] font-bold text-xl font-display">{s.value}</p>
                    <p className="text-green-200 text-[10px] leading-tight mt-1">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2"
      >
        <p className="text-green-300 text-xs font-medium tracking-widest uppercase">Scroll</p>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-5 h-8 border-2 border-white/40 rounded-full flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-2 bg-white/60 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}

function SupportStatement() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0f3d24] mb-3">
            From scientific knowledge to useful, scalable solutions.
          </h2>
          <div className="w-16 h-1 bg-[#c9860a] mx-auto" />
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {pillars.map((p, i) => (
            <motion.div
              key={p.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="text-center group"
            >
              <div className="w-16 h-16 bg-[#e8f5ee] rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-[#1a5c38] transition-colors">
                <p.icon size={28} className="text-[#1a5c38] group-hover:text-white transition-colors" />
              </div>
              <p className="font-semibold text-[#0f3d24] text-base">{p.label}</p>
              {i < pillars.length - 1 && (
                <div className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 items-center">
                  <ArrowRight size={16} className="text-[#c9860a]" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhoWeAre() {
  return (
    <section className="py-20 bg-[#f8f6f0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 bg-[#1a5c38]/10 text-[#1a5c38] text-xs font-semibold rounded-full tracking-wider uppercase mb-5">
              Who We Are
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0f3d24] mb-6 leading-tight">
              A science-led African company connecting research, technology and enterprise.
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Biosentials Global Services Ltd is an innovation-driven company focused on developing and
              translating bioscience solutions into products, services and scalable enterprises.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              Our work sits at the intersection of plant biotechnology, biological inputs, food and nutrition,
              diagnostics, circular bioeconomy and climate-smart agriculture.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#1a5c38] text-white font-semibold rounded-full hover:bg-[#0f3d24] transition-colors"
            >
              Learn More About Biosentials
              <ArrowRight size={16} />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            {whyPoints.map((pt, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-4 items-start p-4 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="w-10 h-10 bg-[#e8f5ee] rounded-xl flex items-center justify-center flex-shrink-0">
                  <pt.icon size={20} className="text-[#1a5c38]" />
                </div>
                <p className="text-gray-700 font-medium leading-relaxed">{pt.text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function OurSolutions() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-block px-4 py-1.5 bg-[#1a5c38]/10 text-[#1a5c38] text-xs font-semibold rounded-full tracking-wider uppercase mb-4">
            Our Solutions
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0f3d24] mb-4">
            Science applied to real-world challenges.
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We combine scientific expertise, technology development and commercial thinking to create
            solutions that move from laboratory and pilot environments into practical use.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutionCards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
            >
              <Link
                to={card.to}
                className="group block h-full p-6 bg-[#f8f6f0] rounded-2xl border border-gray-100 hover:shadow-lg hover:border-[#1a5c38]/20 transition-all"
              >
                <div className="w-12 h-12 bg-[#e8f5ee] rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#1a5c38] transition-colors">
                  <card.icon size={22} className="text-[#1a5c38] group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-semibold text-[#0f3d24] text-lg mb-2">{card.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{card.desc}</p>
                <div className="mt-4 flex items-center gap-1 text-[#1a5c38] text-sm font-semibold">
                  Learn more <ArrowRight size={14} />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/solutions"
            className="inline-flex items-center gap-2 px-7 py-3 border-2 border-[#1a5c38] text-[#1a5c38] font-semibold rounded-full hover:bg-[#1a5c38] hover:text-white transition-all"
          >
            View All Solutions
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function BiofactoryHighlight() {
  return (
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
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-white"
          >
            <span className="inline-block px-4 py-1.5 bg-white/15 text-green-100 text-xs font-semibold rounded-full tracking-wider uppercase mb-5">
              Flagship Platform
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-5 leading-tight">
              The Biosentials Biofactory
            </h2>
            <p className="text-green-200 leading-relaxed mb-6">
              An integrated model for translating biological resources and technologies into products,
              services and enterprise opportunities — combining clean plant production, bioprocessing,
              and biomass valorisation.
            </p>
            <Link
              to="/biofactory"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#c9860a] text-white font-semibold rounded-full hover:bg-[#b5780a] transition-colors"
            >
              Explore the Biofactory
              <ArrowRight size={16} />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid gap-4"
          >
            {[
              { icon: Leaf, title: 'Clean Plant Factory', desc: 'Tissue culture, hardening and propagation of high-quality planting materials.' },
              { icon: FlaskConical, title: 'Bioprocessing & Biological Inputs', desc: 'Microbial technologies and biological input development for productive ecosystems.' },
              { icon: Factory, title: 'Biomass-to-Value', desc: 'Converting agricultural biomass and residues into feed, food, inputs and value products.' },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-4 p-4 bg-white/10 rounded-xl border border-white/20 backdrop-blur-sm"
              >
                <div className="w-10 h-10 bg-[#c9860a]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <item.icon size={20} className="text-[#c9860a]" />
                </div>
                <div>
                  <h4 className="font-semibold text-white text-sm mb-1">{item.title}</h4>
                  <p className="text-green-200 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FARACredibility() {
  return (
    <section className="py-16 bg-[#f8f6f0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-8 md:p-10 border border-gray-100 shadow-sm"
        >
          <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
            <div className="flex-shrink-0">
              <div className="w-16 h-16 bg-[#e8f5ee] rounded-2xl flex items-center justify-center">
                <ShieldCheck size={28} className="text-[#1a5c38]" />
              </div>
            </div>
            <div>
              <span className="text-[#c9860a] text-xs font-semibold uppercase tracking-wider mb-2 block">
                Recent Experience
              </span>
              <h3 className="font-display text-2xl font-bold text-[#0f3d24] mb-2">
                FARA AASW9 — Local Financial Platform
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Biosentials recently served as a local financial platform supporting the Forum for Agricultural
                Research in Africa (FARA) during the 9th Africa Agriculture Science Week and 10th FARA General
                Assembly in Nigeria — demonstrating our capacity for institutional financial administration
                and local operational support.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function TrainingCTA() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 bg-[#1a5c38]/10 text-[#1a5c38] text-xs font-semibold rounded-full tracking-wider uppercase mb-5">
              Training & Human Capital Development
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#0f3d24] mb-5 leading-tight">
              Building skills for a science-led future.
            </h2>
            <p className="text-gray-600 leading-relaxed mb-8">
              From biotechnology and agrifood innovation to enterprise development and technology
              deployment, Biosentials designs practical learning programmes that strengthen technical
              skills, institutional capacity and pathways to employment.
            </p>
            <Link
              to="/training-human-capital"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#1a5c38] text-white font-semibold rounded-full hover:bg-[#0f3d24] transition-colors"
            >
              Explore Our Training Programmes
              <ArrowRight size={16} />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid sm:grid-cols-2 gap-4"
          >
            {[
              { icon: FlaskConical, label: 'Biotechnology & Scientific Training' },
              { icon: Sprout, label: 'Agrifood & Production Skills' },
              { icon: TrendingUp, label: 'Technology Commercialisation' },
              { icon: Users, label: 'Youth & Workforce Development' },
              { icon: GraduationCap, label: 'Entrepreneurship & Enterprise' },
              { icon: Globe, label: 'Institutional Capacity Building' },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex items-center gap-3 p-4 bg-[#f8f6f0] rounded-xl border border-gray-100"
              >
                <div className="w-9 h-9 bg-[#e8f5ee] rounded-lg flex items-center justify-center flex-shrink-0">
                  <item.icon size={18} className="text-[#1a5c38]" />
                </div>
                <p className="text-gray-700 text-sm font-medium leading-tight">{item.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ExpertNetworkCTA() {
  return (
    <section
      className="py-20 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0a2c1a 0%, #0f3d24 60%, #1a5c38 100%)' }}
    >
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#c9860a]/10 -translate-y-1/2 translate-x-1/3" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-white"
          >
            <span className="inline-block px-4 py-1.5 bg-white/15 text-green-100 text-xs font-semibold rounded-full tracking-wider uppercase mb-5">
              Join Our Expert Network
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-5 leading-tight">
              Your expertise can help turn science into practical impact.
            </h2>
            <p className="text-green-200 leading-relaxed mb-8">
              Biosentials welcomes researchers, technical specialists, consultants, trainers and
              professionals across science, technology, agrifood innovation and enterprise development.
            </p>
            <Link
              to="/join-our-experts"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#c9860a] text-white font-semibold rounded-full hover:bg-[#b5780a] transition-colors"
            >
              Join Our Experts
              <ArrowRight size={16} />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 gap-3"
          >
            {[
              'Biotechnology specialists', 'Plant scientists & agronomists',
              'Food scientists & nutritionists', 'Environmental & soil scientists',
              'Technology & commercialisation', 'Trainers & educators',
              'Researchers & consultants', 'Programme managers',
            ].map((label, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="flex items-center gap-2.5 p-3 bg-white/10 rounded-xl border border-white/15"
              >
                <UserCheck size={15} className="text-[#c9860a] flex-shrink-0" />
                <p className="text-green-100 text-sm">{label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <SupportStatement />
      <WhoWeAre />
      <OurSolutions />
      <BiofactoryHighlight />
      <TrainingCTA />
      <FARACredibility />
      <ExpertNetworkCTA />
      <CTASection />
    </>
  );
}
