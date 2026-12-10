import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Tag, ArrowRight, Search, BookOpen } from 'lucide-react';
import { getPublishedArticles } from '../firebase/firestore';
import PageHero from '../components/PageHero';
import CTASection from '../components/CTASection';

const CATEGORIES = [
  'All',
  'Technology',
  'Biotechnology',
  'Agrifood',
  'Projects',
  'Company News',
  'Research',
];

function ArticleCard({ article, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ delay: (index % 3) * 0.08 }}
      className="bg-white rounded-2xl overflow-hidden border border-[#dce8df] shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
    >
      {/* Image */}
      <div className="aspect-[16/9] bg-gradient-to-br from-[#1a5c38] to-[#2d7a4f] overflow-hidden">
        {article.featuredImage ? (
          <img
            src={article.featuredImage}
            alt={article.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <BookOpen size={40} className="text-white/40" />
          </div>
        )}
      </div>

      <div className="p-6">
        <div className="flex items-center gap-3 mb-3">
          {article.category && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#1a5c38] bg-[#e8f5ee] px-3 py-1 rounded-full">
              <Tag size={10} />
              {article.category}
            </span>
          )}
          {article.publishedAt && (
            <span className="flex items-center gap-1 text-xs text-gray-400">
              <Calendar size={10} />
              {article.publishedAt?.toDate
                ? article.publishedAt.toDate().toLocaleDateString('en-GB', {
                    day: 'numeric', month: 'short', year: 'numeric',
                  })
                : article.publishedAt}
            </span>
          )}
        </div>

        <h2 className="font-display text-lg font-bold text-[#0f3d24] mb-2 line-clamp-2 group-hover:text-[#1a5c38] transition-colors">
          {article.title}
        </h2>

        {article.excerpt && (
          <p className="text-gray-600 text-sm leading-relaxed line-clamp-3 mb-4">
            {article.excerpt}
          </p>
        )}

        <Link
          to={`/insights/${article.slug}`}
          className="inline-flex items-center gap-1.5 text-[#1a5c38] text-sm font-semibold hover:gap-2.5 transition-all"
        >
          Read article <ArrowRight size={14} />
        </Link>
      </div>
    </motion.article>
  );
}

function EmptyState({ hasSearch }) {
  return (
    <div className="col-span-3 py-20 text-center">
      <div className="w-20 h-20 bg-[#e8f5ee] rounded-full flex items-center justify-center mx-auto mb-5">
        <BookOpen size={32} className="text-[#1a5c38]" />
      </div>
      <h3 className="font-display text-xl font-bold text-[#0f3d24] mb-2">
        {hasSearch ? 'No results found' : 'No articles yet'}
      </h3>
      <p className="text-gray-500 text-sm max-w-sm mx-auto">
        {hasSearch
          ? 'Try adjusting your search or category filter.'
          : 'Insights and articles will appear here once published.'}
      </p>
    </div>
  );
}

export default function InsightsPage() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    getPublishedArticles(50)
      .then(setArticles)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const filtered = articles.filter((a) => {
    const matchCat = activeCategory === 'All' || a.category === activeCategory;
    const matchSearch =
      !search ||
      a.title?.toLowerCase().includes(search.toLowerCase()) ||
      a.excerpt?.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <>
      <PageHero
        badge="Insights"
        title="Articles, news & research updates."
        description="Stay informed on biotechnology, agrifood innovation, projects, partnerships and developments from Biosentials."
      />

      <section className="py-20 bg-[#f8f6f0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search + filters */}
          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <div className="relative flex-1 max-w-sm">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search articles…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38]"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 text-sm font-medium rounded-full border transition-all ${
                    activeCategory === cat
                      ? 'bg-[#1a5c38] text-white border-[#1a5c38]'
                      : 'bg-white text-gray-600 border-gray-200 hover:border-[#1a5c38] hover:text-[#1a5c38]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-white rounded-2xl overflow-hidden animate-pulse">
                  <div className="aspect-[16/9] bg-gray-200" />
                  <div className="p-6 space-y-3">
                    <div className="h-3 bg-gray-200 rounded w-1/3" />
                    <div className="h-5 bg-gray-200 rounded w-4/5" />
                    <div className="h-3 bg-gray-200 rounded" />
                    <div className="h-3 bg-gray-200 rounded w-2/3" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.length > 0
                ? filtered.map((article, i) => (
                    <ArticleCard key={article.id} article={article} index={i} />
                  ))
                : <EmptyState hasSearch={!!search || activeCategory !== 'All'} />
              }
            </div>
          )}
        </div>
      </section>

      <CTASection />
    </>
  );
}
