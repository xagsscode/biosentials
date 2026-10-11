import { company } from './company';

export const pageMetadata = {
  '/': { title: company.seoTitle, description: company.seoDescription },
  '/about': { title: 'About Biosentials | Knowledge, Technology & Enterprise', description: company.proposition },
  '/solutions': { title: 'Five Business Platforms | Biosentials', description: 'Biotechnology, agrifood and bioeconomy, technology development, commercialisation partnerships, and programmes that build African enterprise capability.' },
  '/biofactory': { title: 'Biofactory | Biological Technology Development & Transfer', description: 'A platform for biological technology development, demonstration, validation, operator training, commissioning and transfer to client enterprises.' },
  '/technology': { title: 'Technology & Innovation | Biosentials', description: 'From opportunity identification and technology assessment through development, validation, commercialisation and scale, guided by evidence and transferability.' },
  '/projects': { title: 'Platforms & Initiatives | Biosentials', description: 'Explore the Sahel GreenPulse programme concept and Date Palm pathway in development, with proposed targets clearly distinguished from achieved results.' },
  '/partners': { title: 'Partnerships & Enterprise Enablement | Biosentials', description: 'Potential partnerships for technology sourcing, local adaptation, validation, know-how transfer and independently operated African enterprises.' },
  '/insights': { title: 'Insights | Biosentials', description: 'Perspectives on scientific knowledge, technology development, validation, transfer and enterprise capability.' },
  '/contact': { title: 'Contact Biosentials | Science & Technology Solutions', description: 'Discuss technology development, validation, technology transfer, operator readiness and enterprise opportunities with Biosentials in Kano, Nigeria.' },
  '/training-human-capital': { title: 'Training & Human Capital Development | Biosentials', description: 'Building the capability to operate and scale technology through operator readiness, SOP adoption, quality capability and commissioning support.' },
  '/join-our-experts': { title: 'Join Our Experts | Biosentials', description: 'Contribute scientific and technical expertise to technology development, validation, transfer, operator training and implementation.' },
};

export function applyMetadata({ title, description, type = 'website' }, pathname) {
  document.title = title;
  const values = {
    'meta[name="description"]': description,
    'meta[property="og:title"]': title,
    'meta[property="og:description"]': description,
    'meta[property="og:type"]': type,
    'meta[property="og:url"]': `https://biosentials.com.ng${pathname}`,
    'meta[name="twitter:title"]': title,
    'meta[name="twitter:description"]': description,
  };
  Object.entries(values).forEach(([selector, value]) => {
    document.querySelector(selector)?.setAttribute('content', value);
  });
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', `https://biosentials.com.ng${pathname}`);
}
