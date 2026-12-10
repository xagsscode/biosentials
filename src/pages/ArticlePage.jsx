import { useState, useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Tag, ArrowLeft, User } from 'lucide-react';
import { applyMetadata } from '../content/seo';
import { getArticleBySlug } from '../firebase/firestore';
import { AmbientOrbs } from '../components/MotionPrimitives';
import { EASE_OUT_EXPO } from '../components/motion-constants';

function Skeleton() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-32 animate-pulse">
      <div className="h-4 bg-gray-200 rounded w-32 mb-8" />
      <div className="h-10 bg-gray-200 rounded w-3/4 mb-4" />
      <div className="h-6 bg-gray-200 rounded w-1/2 mb-8" />
      <div className="aspect-[16/9] bg-gray-200 rounded-2xl mb-10" />
      <div className="space-y-3">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="h-4 bg-gray-200 rounded" style={{ width: `${75 + (i % 4) * 8}%` }} />
        ))}
      </div>
    </div>
  );
}

export default function ArticlePage() {
  const { slug } = useParams();
  const [prevSlug, setPrevSlug] = useState(slug);
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(Boolean(slug));
  const [notFound, setNotFound] = useState(!slug);

  if (prevSlug !== slug) {
    setPrevSlug(slug);
    setArticle(null);
    setLoading(Boolean(slug));
    setNotFound(!slug);
  }

  useEffect(() => {
    if (!slug) return;
    let cancelled = false;

    getArticleBySlug(slug)
      .then((data) => {
        if (cancelled) return;
        if (data) setArticle(data);
        else setNotFound(true);
      })
      .catch(() => {
        if (!cancelled) setNotFound(true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => { cancelled = true; };
  }, [slug]);

  useEffect(() => {
    if (article) {
      applyMetadata(
        {
          title: `${article.seoTitle || article.title} | Biosentials`,
          description: article.seoDescription || article.excerpt || 'Scientific and technology insights from Biosentials.',
          type: 'article',
        },
        `/insights/${encodeURIComponent(slug)}`
      );
    }
  }, [article, slug]);

  if (loading) return <div className="pt-20"><Skeleton /></div>;
  if (notFound) return <Navigate to="/insights" replace />;
  if (!article) return null;

  const publishedDate = article.publishedAt?.toDate
    ? article.publishedAt.toDate().toLocaleDateString('en-GB', {
        day: 'numeric', month: 'long', year: 'numeric',
      })
    : article.publishedAt;

  return (
    <article className="pt-16 xl:pt-20 pb-20">
      {/* Header */}
      <header
        className="py-16 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #072918 0%, #0f3d24 45%, #1a5c38 100%)' }}
      >
        <AmbientOrbs variant="hero" />
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/insights"
            className="inline-flex items-center gap-2 text-green-200 hover:text-white text-sm font-medium mb-6 transition-colors"
          >
            <ArrowLeft size={16} /> Back to Insights
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-5">
            {article.category && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#1a5c38] bg-white px-3 py-1 rounded-full">
                <Tag size={10} /> {article.category}
              </span>
            )}
            {publishedDate && (
              <span className="flex items-center gap-1.5 text-green-200 text-sm">
                <Calendar size={14} /> {publishedDate}
              </span>
            )}
            {article.author && (
              <span className="flex items-center gap-1.5 text-green-200 text-sm">
                <User size={14} /> {article.author}
              </span>
            )}
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-5"
          >
            {article.title}
          </motion.h1>

          {article.excerpt && (
            <p className="text-green-200 text-lg leading-relaxed max-w-3xl">
              {article.excerpt}
            </p>
          )}
        </div>
      </header>

      {/* Featured image */}
      {article.featuredImage && (
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
          <div className="rounded-2xl overflow-hidden shadow-xl bg-white">
            <img
              src={article.featuredImage}
              alt={article.title}
              className="w-full object-cover max-h-[500px]"
            />
          </div>
        </div>
      )}

      {/* Body */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        {article.content ? (
          <div
            className="prose"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />
        ) : (
          <div className="prose">
            <p>{article.excerpt}</p>
          </div>
        )}
      </div>

      {/* Footer nav */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-gray-200">
        <Link
          to="/insights"
          className="inline-flex items-center gap-2 text-[#1a5c38] font-semibold text-sm hover:gap-3 transition-all"
        >
          <ArrowLeft size={16} /> All Insights
        </Link>
      </div>
    </article>
  );
}
