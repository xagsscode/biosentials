import { Link } from 'react-router-dom';
import { ArrowRight, Sprout, Leaf, Dna, Wheat, Tractor, FlaskConical, Globe } from 'lucide-react';

const areas = [
  { icon: Sprout, title: 'Seeds & crop systems', detail: 'Cotton • Rice • Soybean • Cassava • Sesame • Other strategic crops' },
  { icon: Leaf, title: 'Conservation agriculture', detail: 'No-till & low-till systems • Cover crops • Soil health • Integrated crop–livestock systems' },
  { icon: Dna, title: 'Livestock genetics', detail: 'Artificial insemination • Improved genetics • Reproductive technologies • Herd improvement' },
  { icon: Wheat, title: 'Fodder & feed systems', detail: 'Tropical forage • Cactus • Silage • Pasture systems • Dry-season feeding' },
  { icon: Tractor, title: 'Mechanisation & precision agriculture', detail: 'Planting • Harvesting • Irrigation • Precision farming • Digital technologies' },
  { icon: FlaskConical, title: 'Biological inputs & value addition', detail: 'Inoculants • Biofertilisers • Biological crop protection • Post-harvest • Processing' },
];

const steps = ['Define the challenge', 'Prospect solutions', 'Assess the fit', 'Connect partners', 'Adapt & validate', 'Transfer & scale'];

export default function TechnologyGateway() {
  return (
    <section id="brazil-africa-gateway" aria-labelledby="gateway-title" className="py-16 sm:py-24 bg-[#f8f6f0] scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start mb-12">
          <div>
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-[#e8f5ee] text-[#1a5c38] text-xs font-bold rounded-full tracking-wider uppercase mb-5">
              <Globe size={16} aria-hidden="true" /> Brazil × Africa
            </span>
            <h2 id="gateway-title" className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0f3d24] leading-tight mb-5">
              Brazil–Africa Technology Gateway
            </h2>
            <p className="text-xl text-[#1a5c38] leading-relaxed max-w-lg">
              Connecting Technology Partnerships with African Enterprise Opportunities
            </p>
          </div>
          <div className="text-gray-600 leading-relaxed space-y-5 lg:pt-3">
            <p>A platform intended to connect technology providers and African enterprises through technology sourcing, local adaptation, validation, transfer and commercial partnerships.</p>
            <p>The proposed approach includes technology prospection in Brazil, technical assessment, partner identification, adaptation and transfer support for African production systems. Specific partnerships and deployment arrangements would be established through assessment and agreement.</p>
          </div>
        </div>

        <h3 className="font-display text-2xl font-bold text-[#0f3d24] mb-6">Illustrative Technology Areas</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {areas.map(({ icon: Icon, title, detail }) => (
            <div key={title} className="p-6 sm:p-7 bg-white rounded-2xl border border-[#dce8df]">
              <div className="w-11 h-11 bg-[#e8f5ee] text-[#1a5c38] rounded-xl flex items-center justify-center mb-5">
                <Icon size={22} aria-hidden="true" />
              </div>
              <h4 className="font-semibold text-lg text-[#0f3d24] mb-3">{title}</h4>
              <p className="text-sm text-gray-600 leading-7">{detail}</p>
            </div>
          ))}
        </div>

        <div className="rounded-3xl bg-[#0f3d24] text-white p-6 sm:p-10 lg:p-12">
          <h3 className="font-display text-2xl sm:text-3xl font-bold mb-8">From technology discovery to deployment</h3>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-8">
            {steps.map((step, index) => (
              <li key={step} className="flex gap-3 xl:flex-col">
                <span className="text-[#edbc57] text-sm font-bold pt-0.5">{String(index + 1).padStart(2, '0')}</span>
                <span className="flex items-start justify-between gap-3 font-medium text-sm leading-6 flex-1">
                  {step}{index < steps.length - 1 && <ArrowRight size={16} aria-hidden="true" className="shrink-0 mt-1 text-green-300" />}
                </span>
              </li>
            ))}
          </ol>
          <p className="text-green-100 leading-relaxed max-w-4xl border-t border-white/15 pt-8">
            We look beyond individual products to the complete system behind the technology—the genetics, agronomy, equipment, skills, regulation, markets and partnerships required for successful deployment.
          </p>
          <div className="mt-10 pt-8 border-t border-white/15">
            <h3 className="font-display text-2xl font-bold mb-3">Looking for a specific agricultural technology?</h3>
            <p className="text-green-100 leading-relaxed mb-6">Tell us the challenge. We will explore relevant Brazilian solutions and potential partners.</p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-4">
              <Link to="/contact?gateway=opportunities" className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#0f3d24] font-semibold hover:bg-green-50 transition-colors">
                Explore opportunities <ArrowRight size={18} aria-hidden="true" className="shrink-0" />
              </Link>
              <Link to="/contact?gateway=technology-request" className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-white/40 text-white font-semibold hover:bg-white/10 transition-colors">
                Submit a technology request <ArrowRight size={18} aria-hidden="true" className="shrink-0" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
