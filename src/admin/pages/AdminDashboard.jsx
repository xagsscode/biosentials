import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FileText, MessageSquare, Eye, Clock, CheckCircle, ArrowRight, TrendingUp } from 'lucide-react';
import { getCollection, where } from '../../firebase/firestore';

function StatCard({ icon: Icon, label, value, sub, color, to, delay }) {
  const card = (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
    >
      <div className="flex items-start justify-between mb-4">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center"
          style={{ backgroundColor: `${color}15` }}
        >
          <Icon size={22} style={{ color }} />
        </div>
        {to && <ArrowRight size={16} className="text-gray-300" />}
      </div>
      <p className="text-3xl font-bold text-gray-800 font-display mb-1">{value ?? '—'}</p>
      <p className="text-sm font-semibold text-gray-600">{label}</p>
      {sub && <p className="text-xs text-gray-400 mt-1">{sub}</p>}
    </motion.div>
  );

  return to ? <Link to={to}>{card}</Link> : card;
}

function RecentTable({ title, items, icon: Icon, emptyMsg, renderRow }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <Icon size={17} className="text-[#1a5c38]" />
          <h3 className="font-semibold text-gray-800 text-sm">{title}</h3>
        </div>
      </div>
      {items.length === 0 ? (
        <div className="py-10 text-center text-gray-400 text-sm">{emptyMsg}</div>
      ) : (
        <div className="divide-y divide-gray-50">
          {items.slice(0, 5).map(renderRow)}
        </div>
      )}
    </div>
  );
}

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalArticles: null,
    publishedArticles: null,
    draftArticles: null,
    totalEnquiries: null,
    unreadEnquiries: null,
  });
  const [recentEnquiries, setRecentEnquiries] = useState([]);
  const [recentArticles, setRecentArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [articles, enquiries] = await Promise.all([
          getCollection('articles'),
          getCollection('contacts'),
        ]);

        const published = articles.filter((a) => a.status === 'published');
        const drafts = articles.filter((a) => a.status !== 'published');
        const unread = enquiries.filter((e) => e.status === 'unread');

        setStats({
          totalArticles: articles.length,
          publishedArticles: published.length,
          draftArticles: drafts.length,
          totalEnquiries: enquiries.length,
          unreadEnquiries: unread.length,
        });

        setRecentEnquiries(
          [...enquiries]
            .sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0))
            .slice(0, 5)
        );
        setRecentArticles(
          [...articles]
            .sort((a, b) => (b.updatedAt?.seconds || 0) - (a.updatedAt?.seconds || 0))
            .slice(0, 5)
        );
      } catch (err) {
        console.error('Dashboard load error:', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const statCards = [
    { icon: FileText, label: 'Total Articles', value: stats.totalArticles, color: '#1a5c38', to: '/admin/articles', delay: 0 },
    { icon: Eye, label: 'Published', value: stats.publishedArticles, sub: 'Articles live on site', color: '#2d7a4f', to: '/admin/articles', delay: 0.05 },
    { icon: Clock, label: 'Drafts', value: stats.draftArticles, sub: 'Unpublished articles', color: '#c9860a', to: '/admin/articles', delay: 0.1 },
    { icon: MessageSquare, label: 'Enquiries', value: stats.totalEnquiries, sub: `${stats.unreadEnquiries ?? '—'} unread`, color: '#c0392b', to: '/admin/contacts', delay: 0.15 },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-gray-800">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Overview of your Biosentials website</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {loading
          ? statCards.map((_, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-gray-100 animate-pulse">
                <div className="w-12 h-12 bg-gray-200 rounded-xl mb-4" />
                <div className="h-8 bg-gray-200 rounded w-16 mb-2" />
                <div className="h-3 bg-gray-200 rounded w-24" />
              </div>
            ))
          : statCards.map((card) => <StatCard key={card.label} {...card} />)
        }
      </div>

      {/* Tables */}
      <div className="grid lg:grid-cols-2 gap-6">
        <RecentTable
          title="Recent Enquiries"
          icon={MessageSquare}
          items={recentEnquiries}
          emptyMsg="No enquiries yet"
          renderRow={(e) => (
            <div key={e.id} className="px-6 py-3.5 flex items-center justify-between hover:bg-gray-50">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-gray-700 truncate">{e.fullName || 'Anonymous'}</p>
                <p className="text-xs text-gray-400 truncate">{e.enquiryType} · {e.email}</p>
              </div>
              <span
                className={`text-xs font-semibold px-2.5 py-1 rounded-full flex-shrink-0 ml-3 ${
                  e.status === 'unread'
                    ? 'bg-[#e8f5ee] text-[#1a5c38]'
                    : 'bg-gray-100 text-gray-500'
                }`}
              >
                {e.status === 'unread' ? 'New' : e.status || 'Read'}
              </span>
            </div>
          )}
        />

        <RecentTable
          title="Recent Articles"
          icon={FileText}
          items={recentArticles}
          emptyMsg="No articles yet"
          renderRow={(a) => (
            <div key={a.id} className="px-6 py-3.5 flex items-center justify-between hover:bg-gray-50">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-gray-700 truncate">{a.title || 'Untitled'}</p>
                <p className="text-xs text-gray-400">{a.category || 'Uncategorised'}</p>
              </div>
              <span
                className={`text-xs font-semibold px-2.5 py-1 rounded-full flex-shrink-0 ml-3 ${
                  a.status === 'published'
                    ? 'bg-[#e8f5ee] text-[#1a5c38]'
                    : 'bg-amber-50 text-amber-700'
                }`}
              >
                {a.status === 'published' ? 'Published' : 'Draft'}
              </span>
            </div>
          )}
        />
      </div>

      {/* Quick actions */}
      <div className="mt-6 bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h3 className="font-semibold text-gray-800 text-sm mb-4">Quick Actions</h3>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/admin/articles/new"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1a5c38] text-white text-sm font-semibold rounded-full hover:bg-[#0f3d24] transition-colors"
          >
            <FileText size={15} /> New Article
          </Link>
          <Link
            to="/admin/contacts"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#e8f5ee] text-[#1a5c38] text-sm font-semibold rounded-full hover:bg-[#d0ead9] transition-colors"
          >
            <MessageSquare size={15} /> View Enquiries
          </Link>
          <Link
            to="/admin/media"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-gray-100 text-gray-700 text-sm font-semibold rounded-full hover:bg-gray-200 transition-colors"
          >
            <TrendingUp size={15} /> Media Library
          </Link>
          <Link
            to="/admin/settings"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-gray-100 text-gray-700 text-sm font-semibold rounded-full hover:bg-gray-200 transition-colors"
          >
            <CheckCircle size={15} /> Site Settings
          </Link>
        </div>
      </div>
    </div>
  );
}
