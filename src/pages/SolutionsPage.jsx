import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import CTASection from '../components/CTASection';
import { businessPlatforms } from '../content/company';
import { solutions } from '../content/solutions';

function ServiceDetails({ service }) {
  return <div id={service.id} className="p-6 bg-[#f8f6f0] rounded-2xl border border-gray-100 scroll-mt-24">
    <h3 className="font-display text-xl font-bold text-[#0f3d24] mb-2">{service.title}</h3>
    <p className="text-gray-600 text-sm leading-relaxed mb-4">{service.desc}</p>
    <ul className="list-disc pl-5 space-y-2 text-gray-700 text-sm">{service.items.map(item => <li key={item}>{item}</li>)}</ul>
    {service.cta && <Link to={service.cta.to} className="inline-block mt-5 text-[#1a5c38] font-semibold underline underline-offset-4">{service.cta.label} →</Link>}
  </div>;
}

export default function SolutionsPage() {
  return <>
    <PageHero badge="Our Solutions" title="Science and Technology That Build Enterprise Capability" description="Five business platforms connect scientific knowledge with technology development, local adaptation, validation, transfer and commercialisation." />
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-16">
      {businessPlatforms.map((platform, index) => <section key={platform.id} id={platform.id} aria-labelledby={`${platform.id}-title`} className="scroll-mt-24">
        <span className="text-[#1a5c38] text-sm font-bold">BUSINESS PLATFORM {index + 1}</span>
        <h2 id={`${platform.id}-title`} className="font-display text-3xl font-bold text-[#0f3d24] mt-3 mb-4">{platform.title}</h2>
        <p className="text-gray-600 leading-relaxed max-w-3xl mb-5">{platform.desc}</p>
        <ul className="grid sm:grid-cols-2 gap-3 list-disc pl-5 mb-8 text-gray-700">{platform.items.map(item => <li key={item}>{item}</li>)}</ul>
        <div className="grid lg:grid-cols-2 gap-6">{platform.categories.map(id => <ServiceDetails key={id} service={solutions.find(service => service.id === id)} />)}</div>
      </section>)}
      <section aria-labelledby="institutional-title" className="border-t border-gray-200 pt-10">
        <h2 id="institutional-title" className="font-display text-2xl font-bold text-[#0f3d24] mb-3">Complementary Institutional & Fiduciary Support</h2>
        <p className="text-gray-600 mb-6 max-w-3xl">Institutional coordination and local operational support complement our science-and-technology work. Engagement scope is agreed with each organisation.</p>
        <ServiceDetails service={solutions.find(service => service.id === 'institutional-support')} />
      </section>
    </div>
    <CTASection />
  </>;
}
