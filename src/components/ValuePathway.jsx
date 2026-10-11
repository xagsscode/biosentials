import { valueChain, developmentStages } from '../content/company';
import { Link } from 'react-router-dom';

export default function ValuePathway({ development = false }) {
  const items = development ? developmentStages : valueChain;
  return (
    <section className="py-16 sm:py-20 bg-[#0f3d24] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-3xl sm:text-4xl font-bold mb-5">{development ? 'Technology Development Pathway' : 'From Knowledge to Enterprise Impact'}</h2>
        <p className="text-green-100 max-w-3xl leading-relaxed mb-8">{development ? 'Progression depends on evidence of technical performance, customer need, commercial viability, quality and transferability. This development process supports the broader knowledge-to-enterprise impact model.' : 'Partnerships support every stage, connecting scientific knowledge with independent enterprise capability and commercial outcomes.'}</p>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((item, index) => (
            <li key={item.label} className="rounded-2xl bg-white/10 border border-white/15 p-6">
              <span className="text-[#edbc57] text-sm font-bold">{String(index + 1).padStart(2, '0')} <span aria-hidden="true">→</span></span>
              <h3 className="font-semibold text-lg mt-2 mb-2">{item.label}</h3>
              <p className="text-green-100 text-sm leading-relaxed">{item.desc}</p>
            </li>
          ))}
        </ol>
        {development && <Link to="/technology" className="inline-block mt-8 font-semibold underline underline-offset-4">Explore Technology & Innovation →</Link>}
      </div>
    </section>
  );
}
