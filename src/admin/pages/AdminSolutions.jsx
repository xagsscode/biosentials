import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit, Trash2, GripVertical, Eye, EyeOff, X, Save } from 'lucide-react';
import { getCollection, addDocument, updateDocument, deleteDocument } from '../../firebase/firestore';

const emptyForm = {
  title: '', subtitle: '', description: '', items: '', status: 'published', order: 0,
};

function SolutionModal({ solution, onSave, onClose }) {
  const [form, setForm] = useState(solution || emptyForm);
  const [saving, setSaving] = useState(false);

  async function handleSave() {
    if (!form.title.trim()) return;
    setSaving(true);
    await onSave(form);
    setSaving(false);
  }

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-start justify-center p-4 pt-16 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-lg my-4"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-gray-800">{solution?.id ? 'Edit Solution' : 'New Solution'}</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500"><X size={18} /></button>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Title *</label>
            <input
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30"
              placeholder="Solution title"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Subtitle</label>
            <input
              value={form.subtitle}
              onChange={(e) => setForm((f) => ({ ...f, subtitle: e.target.value }))}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30"
              placeholder="Short subtitle or tagline"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Description</label>
            <textarea
              rows={3}
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 resize-none"
              placeholder="Brief description of this solution"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Key Points <span className="text-gray-400 font-normal">(one per line)</span>
            </label>
            <textarea
              rows={5}
              value={form.items}
              onChange={(e) => setForm((f) => ({ ...f, items: e.target.value }))}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 resize-none font-mono"
              placeholder="Point one&#10;Point two&#10;Point three"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Status</label>
              <select
                value={form.status}
                onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30"
              >
                <option value="published">Published</option>
                <option value="draft">Draft</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Display Order</label>
              <input
                type="number"
                min={0}
                value={form.order}
                onChange={(e) => setForm((f) => ({ ...f, order: Number(e.target.value) }))}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30"
              />
            </div>
          </div>
        </div>
        <div className="flex gap-3 px-6 py-4 border-t border-gray-100">
          <button onClick={onClose} className="flex-1 py-2.5 border border-gray-200 rounded-xl text-sm font-semibold text-gray-700 hover:bg-gray-50">
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={saving || !form.title.trim()}
            className="flex-1 py-2.5 bg-[#1a5c38] text-white rounded-xl text-sm font-semibold hover:bg-[#0f3d24] disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {saving ? <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <Save size={14} />}
            {saving ? 'Saving…' : 'Save Solution'}
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export default function AdminSolutions() {
  const [solutions, setSolutions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null); // null | 'new' | solution object
  const [toast, setToast] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const load = useCallback(() => {
    return getCollection('solutions')
      .then((data) => {
        setSolutions(data.sort((a, b) => (a.order || 0) - (b.order || 0)));
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { load(); }, [load]);

  function showToast(msg, type = 'success') {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  }

  async function handleSave(form) {
    try {
      if (form.id) {
        await updateDocument('solutions', form.id, form);
        setSolutions((prev) => prev.map((s) => s.id === form.id ? { ...s, ...form } : s));
        showToast('Solution updated.');
      } else {
        const ref = await addDocument('solutions', form);
        setSolutions((prev) => [...prev, { ...form, id: ref.id }]);
        showToast('Solution created.');
      }
    } catch {
      showToast('Failed to save.', 'error');
    }
    setModal(null);
  }

  async function handleDelete(id) {
    try {
      await deleteDocument('solutions', id);
      setSolutions((prev) => prev.filter((s) => s.id !== id));
      showToast('Solution deleted.');
    } catch {
      showToast('Failed to delete.', 'error');
    }
    setConfirmDelete(null);
  }

  async function toggleStatus(sol) {
    const newStatus = sol.status === 'published' ? 'draft' : 'published';
    try {
      await updateDocument('solutions', sol.id, { status: newStatus });
      setSolutions((prev) => prev.map((s) => s.id === sol.id ? { ...s, status: newStatus } : s));
    } catch { showToast('Failed to update.', 'error'); }
  }

  return (
    <div>
      {toast && (
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
          className={`fixed top-6 right-6 z-50 px-5 py-3 rounded-xl shadow-lg text-sm font-semibold text-white ${toast.type === 'error' ? 'bg-red-500' : 'bg-[#1a5c38]'}`}>
          {toast.msg}
        </motion.div>
      )}
      {modal && (
        <SolutionModal
          solution={modal === 'new' ? null : modal}
          onSave={handleSave}
          onClose={() => setModal(null)}
        />
      )}
      {confirmDelete && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-xl">
            <h3 className="font-semibold text-gray-800 mb-2">Delete Solution?</h3>
            <p className="text-gray-600 text-sm mb-5">This cannot be undone.</p>
            <div className="flex gap-3">
              <button onClick={() => setConfirmDelete(null)} className="flex-1 py-2.5 border border-gray-200 rounded-xl text-sm font-semibold">Cancel</button>
              <button onClick={() => handleDelete(confirmDelete)} className="flex-1 py-2.5 bg-red-500 text-white rounded-xl text-sm font-semibold hover:bg-red-600">Delete</button>
            </div>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-gray-800">Solutions</h1>
          <p className="text-gray-500 text-sm">{solutions.length} solutions</p>
        </div>
        <button
          onClick={() => setModal('new')}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1a5c38] text-white text-sm font-semibold rounded-full hover:bg-[#0f3d24] transition-colors"
        >
          <Plus size={16} /> Add Solution
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {loading ? (
          <div className="divide-y divide-gray-50">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="p-5 flex gap-4 animate-pulse">
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-1/2" />
                  <div className="h-3 bg-gray-200 rounded w-1/3" />
                </div>
              </div>
            ))}
          </div>
        ) : solutions.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-gray-400 text-sm mb-3">No solutions yet</p>
            <button onClick={() => setModal('new')} className="text-[#1a5c38] text-sm font-semibold hover:underline">
              Add your first solution
            </button>
          </div>
        ) : (
          <div className="divide-y divide-gray-50">
            {solutions.map((sol) => (
              <div key={sol.id} className="flex items-center gap-4 px-5 py-4 hover:bg-gray-50 transition-colors">
                <GripVertical size={16} className="text-gray-300 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-800 text-sm truncate">{sol.title}</p>
                  <p className="text-gray-400 text-xs truncate">{sol.subtitle || '—'}</p>
                </div>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full flex-shrink-0 ${
                  sol.status === 'published' ? 'bg-[#e8f5ee] text-[#1a5c38]' : 'bg-amber-50 text-amber-700'
                }`}>
                  {sol.status === 'published' ? 'Published' : 'Draft'}
                </span>
                <div className="flex items-center gap-1 flex-shrink-0">
                  <button onClick={() => toggleStatus(sol)} className="p-2 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-[#1a5c38] transition-colors">
                    {sol.status === 'published' ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                  <button onClick={() => setModal(sol)} className="p-2 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-blue-600 transition-colors">
                    <Edit size={14} />
                  </button>
                  <button onClick={() => setConfirmDelete(sol.id)} className="p-2 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
