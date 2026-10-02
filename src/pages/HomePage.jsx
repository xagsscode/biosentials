import PartnersSection from '../components/PartnersSection';
import TechnologyGateway from '../components/TechnologyGateway';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import {
  ArrowRight, Microscope, FlaskConical, Leaf, TrendingUp, Globe,
  Sprout, Beaker, Factory, Building2, Layers, Users,
  GraduationCap, UserCheck, ShieldCheck, Target,
} from 'lucide-react';
import logo from '../assets/logo2.png';
import imgResearch from '../assets/research1.jpeg';
import imgTechnology from '../assets/technology.jpg';
import imgProduct from '../assets/peddev.webp';
import imgCommercialisation from '../assets/commercial.jpg';

/* ─── Counter hook ───────────────────────────────────────────────────────── */

/* ══════════════════════════════════════════════════════════════════════════
   1. HERO
══════════════════════════════════════════════════════════════════════════ */
function HeroSection() {
  const pillars = [
    {
      id: 'research',
      num: '01',
      icon: Microscope,
      title: 'RESEARCH',
      desc: 'Generating scientific knowledge to address real-world challenges.',
      img: imgResearch,
    },
    {
      id: 'technology',
      num: '02',
      icon: FlaskConical,
      title: 'TECHNOLOGY',
      desc: 'Transforming ideas into innovative technologies and practical tools.',
      img: imgTechnology,
    },
    {
      id: 'product',
      num: '03',
      icon: Sprout,
      title: 'PRODUCT DEVELOPMENT',
      desc: 'Designing and refining solutions that create impact and drive value.',
      img: imgProduct,
    },
    {
      id: 'commercialisation',
      num: '04',
      icon: TrendingUp,
      title: 'COMMERCIALISATION',
      desc: 'Bringing innovations to market and scaling impact across communities.',
      img: imgCommercialisation,
    },
  ];

  return (
    <section
      className="relative min-h-screen pt-20 pb-0 overflow-hidden"
      style={{ background: 'linear-gradient(160deg,#072918 0%,#0c3d20 40%,#0f4a28 70%,#0d3d22 100%)' }}
    >
      {/* Dot texture */}
      <div
        className="absolute inset-0 opacity-[0.06] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle,#fff 1px,transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      {/* Soft organic blobs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-[#1a5c38]/20 blur-3xl -translate-y-1/3 translate-x-1/4 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-[#c9860a]/10 blur-3xl translate-y-1/3 -translate-x-1/4 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-0">
        {/* ── Headline ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-center mb-12"
        >
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="flex justify-center mb-8"
          >
            <img
              src={logo}
              alt="Biosentials Global Services Ltd"
              className="h-14 sm:h-18 w-auto object-contain brightness-0 invert"
              style={{ height: '4rem' }}
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-green-300 text-sm sm:text-base font-semibold tracking-[0.25em] uppercase mb-3"
          >
            From Scientific Knowledge
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-tight mb-4"
          >
            To Useful,{' '}
            <span className="text-[#edbc57]">Scalable</span>{' '}
            Solutions.
          </motion.h1>

          {/* Green underline accent */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.8, duration: 0.6, ease: 'easeOut' }}
            className="w-16 h-1 bg-[#c9860a] mx-auto rounded-full mb-6 origin-left"
          />

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-green-200 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed"
          >
            Biosentials translates bioscience, biotechnology and applied technology into practical
            products, services and enterprise solutions for agriculture, food, nutrition and sustainable development.
          </motion.p>
        </motion.div>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-12">
          <Link to="/solutions" className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white text-[#0f3d24] font-semibold rounded-full hover:bg-green-50 transition-colors">Explore our solutions <ArrowRight size={18} /></Link>
          <Link to="/contact" className="inline-flex items-center justify-center gap-2 px-7 py-3.5 border border-white/40 text-white font-semibold rounded-full hover:bg-white/10 transition-colors">Discuss your project <ArrowRight size={18} /></Link>
        </div>
        {/* ── Four Pillar Cards ── */}
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5 pb-10">
          {pillars.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.12, duration: 0.6, ease: 'easeOut' }}
              className="group relative bg-white rounded-2xl overflow-hidden shadow-xl border border-white/10 cursor-default"
              whileHover={{ y: -6, transition: { duration: 0.25 } }}
            >
              {/* Image */}
              <div className="relative h-48 sm:h-52 overflow-hidden">
                <img
                  src={p.img}
                  alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                {/* Number badge */}
                <span className="absolute top-3 left-3 text-xs font-bold text-white/70 bg-black/30 px-2 py-1 rounded-full backdrop-blur-sm">
                  {p.num}
                </span>
              </div>

              {/* Floating icon — overlaps image/text boundary */}
              <div className="relative -mt-6 ml-5 z-10">
                <div className="w-12 h-12 bg-[#0f3d24] border-4 border-white rounded-full flex items-center justify-center shadow-lg">
                  <p.icon size={20} className="text-[#c9860a]" />
                </div>
              </div>

              {/* Text */}
              <div className="px-5 pb-6 pt-2">
                <h3 className="font-display text-base font-extrabold text-[#0a2c18] tracking-wide uppercase mb-1">
                  {p.title}
                </h3>
                <div className="w-8 h-0.5 bg-[#c9860a] rounded mb-3" />
                <p className="text-gray-600 text-sm leading-relaxed">{p.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ── Metrics bar ── */}
      <MetricsBar />
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   2. METRICS BAR
══════════════════════════════════════════════════════════════════════════ */
function MetricsBar() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  const metrics = [
    { icon: Leaf, value: '8+', label: 'Solution Areas' },
    { icon: Building2, value: '3', label: 'Flagship Platforms' },
    { icon: Users, value: '20K+', label: 'Farmers Targeted*' },
    { icon: GraduationCap, value: '1,500+', label: 'Youth for Training*' },
  ];

  return (
    <div
      ref={ref}
      className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-10"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl px-6 py-6"
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * i, duration: 0.5 }}
              className="flex flex-col items-center gap-2"
            >
              <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                <m.icon size={20} className="text-[#c9860a]" />
              </div>
              <p className="text-[#c9860a] font-display font-extrabold text-3xl leading-none">
                {m.value}
              </p>
              <p className="text-green-200 text-xs leading-tight">{m.label}</p>
            </motion.div>
          ))}
        </div>
        <p className="text-center text-green-400 text-[11px] mt-5 opacity-80">
          * GreenPulse Concept Targets — Not current achievements
        </p>
      </motion.div>

      {/* Push section down so it breathes */}
      <div className="pb-16" />
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   3. WHO WE ARE
══════════════════════════════════════════════════════════════════════════ */
const whyPoints = [
  { icon: Microscope, text: 'Science and technology at the core of our work' },
  { icon: Sprout, text: 'Solutions designed around real production and market needs' },
  { icon: ShieldCheck, text: 'Strong links between research, product development and enterprise' },
  { icon: Globe, text: 'Partnership-oriented and built for scale' },
];

function WhoWeAre() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 bg-[#1a5c38]/10 text-[#1a5c38] text-xs font-bold rounded-full tracking-widest uppercase mb-5">
              Who We Are
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-[#072918] mb-6 leading-tight">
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
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#0f3d24] text-white font-semibold rounded-full hover:bg-[#072918] transition-colors"
            >
              Learn More About Biosentials <ArrowRight size={16} />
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
                className="flex gap-4 items-start p-5 bg-[#f4f8f5] rounded-2xl border border-[#e0ede6] hover:shadow-md transition-shadow"
              >
                <div className="w-10 h-10 bg-[#0f3d24] rounded-xl flex items-center justify-center flex-shrink-0">
                  <pt.icon size={18} className="text-[#c9860a]" />
                </div>
                <p className="text-[#0f3d24] font-medium leading-relaxed">{pt.text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   4. TRAINING & HUMAN CAPITAL
══════════════════════════════════════════════════════════════════════════ */
const trainingAreas = [
  { icon: FlaskConical, label: 'Biotechnology & Scientific Training' },
  { icon: Sprout, label: 'Agrifood & Production Skills' },
  { icon: TrendingUp, label: 'Technology & Innovation' },
  { icon: Target, label: 'Technology Commercialisation' },
  { icon: Beaker, label: 'Entrepreneurship & Enterprise' },
  { icon: Users, label: 'Youth & Workforce Development' },
  { icon: Building2, label: 'Institutional Capacity Building' },
];

function TrainingSection() {
  return (
    <section className="py-24 bg-[#f4f8f5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 bg-[#0f3d24]/10 text-[#0f3d24] text-xs font-bold rounded-full tracking-widest uppercase mb-5">
              Human Capital Development
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-[#072918] mb-2 leading-tight">
              Building the People
            </h2>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-[#1a5c38] mb-6 leading-tight">
              Behind Innovation.
            </h2>
            <p className="text-gray-600 leading-relaxed mb-8">
              Biosentials designs and delivers practical training and human capital development programmes
              that equip researchers, technicians, farmers, entrepreneurs, young professionals and
              institutions with the knowledge and practical skills required to adopt, develop and scale
              science- and technology-driven solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                to="/training-human-capital"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#0f3d24] text-white font-semibold rounded-full hover:bg-[#072918] transition-colors"
              >
                Explore Training <ArrowRight size={16} />
              </Link>
              <Link
                to="/join-our-experts"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 border-2 border-[#0f3d24] text-[#0f3d24] font-semibold rounded-full hover:bg-[#0f3d24] hover:text-white transition-all"
              >
                Join Our Experts
              </Link>
            </div>
          </motion.div>

          {/* Training area chips */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="grid grid-cols-1 gap-3">
              {trainingAreas.map((area, i) => (
                <motion.div
                  key={area.label}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  className="flex items-center gap-4 p-4 bg-white rounded-xl border border-[#e0ede6] shadow-sm hover:shadow-md hover:border-[#1a5c38]/30 transition-all"
                >
                  <div className="w-9 h-9 bg-[#e8f5ee] rounded-lg flex items-center justify-center flex-shrink-0">
                    <area.icon size={17} className="text-[#1a5c38]" />
                  </div>
                  <p className="text-[#0f3d24] font-semibold text-sm">{area.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   5. FROM SCIENCE TO IMPACT — PROCESS
══════════════════════════════════════════════════════════════════════════ */
const processSteps = [
  { num: '01', icon: Microscope, label: 'Research', desc: 'Scientific knowledge generation' },
  { num: '02', icon: FlaskConical, label: 'Technology', desc: 'Innovation & tool development' },
  { num: '03', icon: Sprout, label: 'Product Dev.', desc: 'Refining solutions for impact' },
  { num: '04', icon: TrendingUp, label: 'Commercialisation', desc: 'Market entry & scaling' },
  { num: '05', icon: Globe, label: 'Impact', desc: 'Communities & ecosystems' },
];

function ProcessSection() {
  return (
    <section
      className="py-24 relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg,#072918 0%,#0f3d24 60%,#1a5c38 100%)' }}
    >
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle,#fff 1px,transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-block px-4 py-1.5 bg-white/10 text-green-200 text-xs font-bold rounded-full tracking-widest uppercase mb-4">
            Our Approach
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-white">
            From Science to Impact
          </h2>
        </motion.div>

        {/* Desktop: horizontal row */}
        <div className="hidden md:flex items-center justify-between gap-2">
          {processSteps.map((step, i) => (
            <>
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex-1 bg-white/10 border border-white/20 rounded-2xl p-5 text-center hover:bg-white/15 transition-colors"
              >
                <div className="w-12 h-12 bg-[#c9860a]/20 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <step.icon size={22} className="text-[#c9860a]" />
                </div>
                <p className="text-green-400 text-xs font-bold mb-1">{step.num}</p>
                <p className="text-white font-bold text-sm mb-1">{step.label}</p>
                <p className="text-green-300 text-xs leading-tight">{step.desc}</p>
              </motion.div>
              {i < processSteps.length - 1 && (
                <ArrowRight size={16} className="text-[#c9860a] flex-shrink-0 opacity-60" />
              )}
            </>
          ))}
        </div>

        {/* Mobile: vertical */}
        <div className="md:hidden space-y-3">
          {processSteps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="flex items-center gap-4 bg-white/10 border border-white/20 rounded-xl p-4"
            >
              <div className="w-10 h-10 bg-[#c9860a]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                <step.icon size={18} className="text-[#c9860a]" />
              </div>
              <div>
                <p className="text-green-400 text-[10px] font-bold">{step.num}</p>
                <p className="text-white font-bold text-sm">{step.label}</p>
                <p className="text-green-300 text-xs">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   6. BIOFACTORY
══════════════════════════════════════════════════════════════════════════ */
const biofactoryModules = [
  {
    icon: Leaf,
    num: '01',
    title: 'Clean Plant Factory',
    desc: 'Tissue culture, nursery hardening and propagation of high-quality planting materials.',
  },
  {
    icon: FlaskConical,
    num: '02',
    title: 'Bioprocessing & Biological Inputs',
    desc: 'Microbial technologies, bioprocessing and biological input development.',
  },
  {
    icon: Factory,
    num: '03',
    title: 'Biomass-to-Value',
    desc: 'Conversion of agricultural biomass and residues into feed, food, inputs and higher-value products.',
  },
];

function BiofactorySection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <span className="inline-block px-4 py-1.5 bg-[#1a5c38]/10 text-[#1a5c38] text-xs font-bold rounded-full tracking-widest uppercase mb-4">
                Flagship Platform
              </span>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold text-[#072918] leading-tight">
                The Biosentials Biofactory
              </h2>
              <p className="text-gray-600 mt-3 max-w-2xl leading-relaxed">
                An integrated model for translating biological resources and technologies into products,
                services and enterprise opportunities.
              </p>
            </div>
            <Link
              to="/biofactory"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#0f3d24] text-white font-semibold rounded-full hover:bg-[#072918] transition-colors flex-shrink-0"
            >
              Explore the Biofactory <ArrowRight size={16} />
            </Link>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {biofactoryModules.map((m, i) => (
            <motion.div
              key={m.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative p-7 bg-[#f4f8f5] rounded-2xl border border-[#e0ede6] hover:shadow-lg hover:border-[#1a5c38]/30 transition-all"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-[#0f3d24] rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-[#c9860a] transition-colors">
                  <m.icon size={22} className="text-[#c9860a] group-hover:text-white transition-colors" />
                </div>
                <span className="text-[#c9860a] font-display font-bold text-2xl">{m.num}</span>
              </div>
              <h3 className="font-display font-bold text-[#072918] text-lg mb-2">{m.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{m.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   7. SELECTED INITIATIVES
══════════════════════════════════════════════════════════════════════════ */
const initiatives = [
  {
    tag: 'GreenPulse Concept',
    title: 'Sahel GreenPulse',
    desc: 'An integrated agrifood bioeconomy concept linking clean planting materials, climate-smart feed systems, biological inputs, biomass valorisation and rural enterprise development.',
    stats: [
      { value: '20K+', label: 'Farmers — Concept Target' },
      { value: '1,500+', label: 'Youth — Concept Target' },
    ],
    color: '#1a5c38',
    to: '/projects',
  },
  {
    tag: 'Flagship Platform',
    title: 'Date Palm Platform',
    desc: 'A specialised platform for the production, propagation and commercialisation of disease-free date palm planting materials through tissue culture and nursery development.',
    color: '#c9860a',
    to: '/projects',
  },
  {
    tag: 'Technology',
    title: 'Technology Development',
    desc: 'Assessment, validation, product development, licensing and commercialisation pathways for agrifood biotechnology solutions across priority sectors.',
    color: '#1a5c38',
    to: '/technology',
  },
];

function InitiativesSection() {
  return (
    <section className="py-24 bg-[#f4f8f5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-block px-4 py-1.5 bg-[#0f3d24]/10 text-[#0f3d24] text-xs font-bold rounded-full tracking-widest uppercase mb-4">
            Selected Initiatives
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-extrabold text-[#072918]">
            Building Solutions for Scale
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {initiatives.map((init, i) => (
            <motion.div
              key={init.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl p-7 border border-[#e0ede6] shadow-sm hover:shadow-lg transition-all flex flex-col"
            >
              <span
                className="inline-block text-xs font-bold px-3 py-1 rounded-full mb-4 self-start"
                style={{ background: `${init.color}18`, color: init.color }}
              >
                {init.tag}
              </span>
              <h3 className="font-display font-bold text-[#072918] text-xl mb-3">{init.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed flex-1 mb-5">{init.desc}</p>

              {init.stats && (
                <div className="grid grid-cols-2 gap-3 mb-5 p-4 bg-amber-50 rounded-xl border border-amber-100">
                  {init.stats.map(s => (
                    <div key={s.label} className="text-center">
                      <p className="text-[#c9860a] font-display font-extrabold text-2xl">{s.value}</p>
                      <p className="text-amber-700 text-[10px] leading-tight mt-0.5">{s.label}</p>
                    </div>
                  ))}
                </div>
              )}

              <Link
                to={init.to}
                className="inline-flex items-center gap-1.5 text-[#1a5c38] text-sm font-bold hover:gap-2.5 transition-all"
              >
                Learn more <ArrowRight size={14} />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   8. SOLUTIONS PREVIEW
══════════════════════════════════════════════════════════════════════════ */
const solutionCards = [
  { icon: Leaf, title: 'Plant Biotechnology', desc: 'Tissue culture, clean planting materials and micropropagation for priority crops.', to: '/solutions' },
  { icon: Beaker, title: 'Biological Inputs', desc: 'Biofertilizers, microbial inoculants, biostimulants and soil-health solutions.', to: '/solutions' },
  { icon: Sprout, title: 'Climate-Smart Agriculture', desc: 'Edible cactus, silage, feed blocks and biomass valorisation for Sahel systems.', to: '/solutions' },
  { icon: Target, title: 'Food & Nutrition', desc: 'Functional foods, fortified products and nutraceuticals from African crops.', to: '/solutions' },
  { icon: TrendingUp, title: 'Technology Commercialisation', desc: 'Assessment, licensing and commercialisation pathways for biotechnology solutions.', to: '/solutions' },
  { icon: Users, title: 'Training & Human Capital', desc: 'Practical learning programmes for researchers, farmers and institutions.', to: '/training-human-capital' },
  { icon: Globe, title: 'Global South Partnerships', desc: 'Technology transfer, institutional linkages and investor connections.', to: '/solutions' },
  { icon: Layers, title: 'Programme Development', desc: 'Complete agrifood programmes from concept through to field delivery.', to: '/solutions' },
];

function SolutionsPreview() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14"
        >
          <div>
            <span className="inline-block px-4 py-1.5 bg-[#1a5c38]/10 text-[#1a5c38] text-xs font-bold rounded-full tracking-widest uppercase mb-4">
              Our Solutions
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold text-[#072918] leading-tight">
              Science applied to real-world challenges.
            </h2>
          </div>
          <Link
            to="/solutions"
            className="inline-flex items-center gap-2 px-7 py-3.5 border-2 border-[#0f3d24] text-[#0f3d24] font-semibold rounded-full hover:bg-[#0f3d24] hover:text-white transition-all flex-shrink-0"
          >
            View All Solutions <ArrowRight size={16} />
          </Link>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {solutionCards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 4) * 0.07 }}
            >
              <Link
                to={card.to}
                className="group block h-full p-6 bg-[#f4f8f5] rounded-2xl border border-[#e0ede6] hover:shadow-lg hover:border-[#1a5c38]/30 transition-all"
              >
                <div className="w-11 h-11 bg-[#0f3d24] rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#c9860a] transition-colors">
                  <card.icon size={20} className="text-[#c9860a] group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-bold text-[#072918] text-sm mb-2 leading-tight">{card.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{card.desc}</p>
                <div className="mt-3 flex items-center gap-1 text-[#1a5c38] text-xs font-bold group-hover:gap-2 transition-all">
                  Learn more <ArrowRight size={12} />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   9. JOIN OUR EXPERTS
══════════════════════════════════════════════════════════════════════════ */
const expertCategories = [
  'Biotechnology specialists', 'Plant scientists & agronomists',
  'Food scientists & nutritionists', 'Environmental & soil scientists',
  'Technology & commercialisation', 'Trainers & educators',
  'Researchers & consultants', 'Programme managers',
];

function ExpertNetworkSection() {
  return (
    <section
      className="py-24 relative overflow-hidden"
      style={{ background: 'linear-gradient(160deg,#072918 0%,#0c3d20 50%,#1a5c38 100%)' }}
    >
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle,#fff 1px,transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#c9860a]/10 blur-3xl -translate-y-1/4 translate-x-1/4 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-white"
          >
            <span className="inline-block px-4 py-1.5 bg-white/10 text-green-200 text-xs font-bold rounded-full tracking-widest uppercase mb-5">
              Join Our Expert Network
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold mb-4 leading-tight">
              Bring your expertise to science, technology and innovation.
            </h2>
            <p className="text-green-200 leading-relaxed mb-8">
              Biosentials welcomes researchers, technical specialists, consultants, trainers and
              professionals across science, technology, agrifood innovation and enterprise development.
            </p>
            <Link
              to="/join-our-experts"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#c9860a] text-white font-bold rounded-full hover:bg-[#b5780a] transition-colors text-base"
            >
              Join Our Experts <ArrowRight size={18} />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid sm:grid-cols-2 gap-3"
          >
            {expertCategories.map((cat, i) => (
              <motion.div
                key={cat}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="flex items-center gap-3 p-3.5 bg-white/10 rounded-xl border border-white/15 hover:bg-white/15 transition-colors"
              >
                <UserCheck size={15} className="text-[#c9860a] flex-shrink-0" />
                <p className="text-green-100 text-sm">{cat}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   10. PARTNERSHIP CTA
══════════════════════════════════════════════════════════════════════════ */
function PartnershipCTA() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 bg-[#c9860a]/10 text-[#c9860a] text-xs font-bold rounded-full tracking-widest uppercase mb-6">
            Let's Work Together
          </span>
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#072918] mb-5 leading-tight">
            Have a scientific, technological or commercial challenge?
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
            Tell us about it and our team will get back to you. Whether it's technology development,
            partnerships, training or programme design — we'd love to hear from you.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-10 py-4 bg-[#0f3d24] text-white font-bold rounded-full hover:bg-[#072918] transition-colors text-lg"
          >
            Contact Us <ArrowRight size={20} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   PAGE ASSEMBLY
══════════════════════════════════════════════════════════════════════════ */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PartnersSection />
      <WhoWeAre />
      <TrainingSection />
      <ProcessSection />
      <BiofactorySection />
      <InitiativesSection />
      <SolutionsPreview />
      <TechnologyGateway />
      <ExpertNetworkSection />
      <PartnershipCTA />
    </>
  );
}
