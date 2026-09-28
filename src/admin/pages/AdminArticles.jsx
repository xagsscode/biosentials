import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, Search, Edit, Trash2, Eye, EyeOff, FileText } from 'lucide-react';
import { getCollection, deleteDocument, updateDocument, serverTimestamp } from '../../firebase/firestore';

function ConfirmDialog({ message, onConfirm, onCancel }) {
  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-xl"
      >
        <h3 className="font-semibold text-gray-800 mb-2">Confirm Action</h3>
        <p className="text-gray-600 text-sm mb-6">{message}</p>
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 py-2.5 border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 py-2.5 bg-red-500 text-white rounded-xl text-sm font-semibold hover:bg-red-600 transition-colors"
          >
            Delete
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export default function AdminArticles() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [confirm, setConfirm] = useState(null);
  const [toast, setToast] = useState(null);

  const loadArticles = useCallback(() => {
    return getCollection('articles')
      .then((data) => {
        setArticles(data.sort((a, b) => (b.updatedAt?.seconds || 0) - (a.updatedAt?.seconds || 0)));
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { loadArticles(); }, [loadArticles]);

  function showToast(msg, type = 'success') {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  }

  async function handleDelete(id) {
    try {
      await deleteDocument('articles', id);
      setArticles((prev) => prev.filter((a) => a.id !== id));
      showToast('Article deleted successfully.');
    } catch {
      showToast('Failed to delete article.', 'error');
    }
    setConfirm(null);
  }

  async function togglePublish(article) {
    const newStatus = article.status === 'published' ? 'draft' : 'published';
    const updateData = { status: newStatus };
    if (newStatus === 'published' && !article.publishedAt) {
      updateData.publishedAt = serverTimestamp();
    }
    try {
      await updateDocument('articles', article.id, updateData);
      setArticles((prev) =>
        prev.map((a) => (a.id === article.id ? { ...a, ...updateData } : a))
      );
      showToast(`Article ${newStatus === 'published' ? 'published' : 'unpublished'}.`);
    } catch {
      showToast('Failed to update article.', 'error');
    }
  }

  const filtered = articles.filter((a) => {
    const matchFilter = filter === 'all' || a.status === filter;
    const matchSearch =
      !search ||
      a.title?.toLowerCase().includes(search.toLowerCase()) ||
      a.category?.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  return (
    <div>
      {/* Toast */}
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`fixed top-6 right-6 z-50 px-5 py-3 rounded-xl shadow-lg text-sm font-semibold text-white ${
            toast.type === 'error' ? 'bg-red-500' : 'bg-[#1a5c38]'
          }`}
        >
          {toast.msg}
        </motion.div>
      )}

      {confirm && (
        <ConfirmDialog
          message="Are you sure you want to delete this article? This cannot be undone."
          onConfirm={() => handleDelete(confirm)}
          onCancel={() => setConfirm(null)}
        />
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-gray-800">Articles</h1>
          <p className="text-gray-500 text-sm">{articles.length} total articles</p>
        </div>
        <Link
          to="/admin/articles/new"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1a5c38] text-white text-sm font-semibold rounded-full hover:bg-[#0f3d24] transition-colors"
        >
          <Plus size={16} /> New Article
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search articles…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38]"
          />
        </div>
        <div className="flex gap-2">
          {['all', 'published', 'draft'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 text-sm font-medium rounded-full border transition-all capitalize ${
                filter === f
                  ? 'bg-[#1a5c38] text-white border-[#1a5c38]'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-[#1a5c38]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {loading ? (
          <div className="divide-y divide-gray-50">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="p-5 flex gap-4 animate-pulse">
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-2/3" />
                  <div className="h-3 bg-gray-200 rounded w-1/3" />
                </div>
                <div className="h-6 w-16 bg-gray-200 rounded-full" />
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-16 text-center">
            <FileText size={36} className="text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 text-sm">No articles found</p>
            <Link to="/admin/articles/new" className="text-[#1a5c38] text-sm font-semibold mt-2 inline-block hover:underline">
              Create your first article
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50">
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Title</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide hidden sm:table-cell">Category</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Status</th>
                  <th className="text-right px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map((article) => (
                  <tr key={article.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-gray-800 text-sm truncate max-w-xs">
                        {article.title || 'Untitled'}
                      </p>
                      <p className="text-gray-400 text-xs mt-0.5">{article.slug || '—'}</p>
                    </td>
                    <td className="px-5 py-4 hidden sm:table-cell">
                      <span className="text-sm text-gray-600">{article.category || '—'}</span>
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full ${
                          article.status === 'published'
                            ? 'bg-[#e8f5ee] text-[#1a5c38]'
                            : 'bg-amber-50 text-amber-700'
                        }`}
                      >
                        {article.status === 'published' ? 'Published' : 'Draft'}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => togglePublish(article)}
                          title={article.status === 'published' ? 'Unpublish' : 'Publish'}
                          className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-[#1a5c38] transition-colors"
                        >
                          {article.status === 'published'
                            ? <EyeOff size={15} />
                            : <Eye size={15} />
                          }
                        </button>
                        <Link
                          to={`/admin/articles/${article.id}/edit`}
                          className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-blue-600 transition-colors"
                          title="Edit"
                        >
                          <Edit size={15} />
                        </Link>
                        <button
                          onClick={() => setConfirm(article.id)}
                          className="p-2 rounded-lg hover:bg-red-50 text-gray-500 hover:text-red-500 transition-colors"
                          title="Delete"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
