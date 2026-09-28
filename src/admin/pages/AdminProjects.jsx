import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit, Trash2, Eye, EyeOff, X, Save, Upload } from 'lucide-react';
import { getCollection, addDocument, updateDocument, deleteDocument } from '../../firebase/firestore';
import { uploadFile } from '../../firebase/storage';

const emptyForm = {
  title: '', subtitle: '', description: '', status: 'published',
  image: '', tag: '', order: 0,
};

function ProjectModal({ project, onSave, onClose }) {
  const [form, setForm] = useState(project || emptyForm);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  async function handleImageUpload(e) {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    setUploading(true);
    try {
      const path = `projects/${Date.now()}-${file.name.replace(/\s+/g, '-')}`;
      const url = await uploadFile(file, path, () => {});
      setForm((f) => ({ ...f, image: url }));
    } catch (err) { console.error(err); }
    finally { setUploading(false); }
  }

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
          <h2 className="font-semibold text-gray-800">{project?.id ? 'Edit Project' : 'New Project'}</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500"><X size={18} /></button>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Title *</label>
            <input
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30"
              placeholder="Project title"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Tag / Badge</label>
            <input
              value={form.tag}
              onChange={(e) => setForm((f) => ({ ...f, tag: e.target.value }))}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30"
              placeholder="e.g. Concept Stage, Active, Pilot"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Subtitle</label>
            <input
              value={form.subtitle}
              onChange={(e) => setForm((f) => ({ ...f, subtitle: e.target.value }))}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30"
              placeholder="Short subtitle"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Description</label>
            <textarea
              rows={4}
              value={form.description}
              onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 resize-none"
              placeholder="Project description"
            />
          </div>
          {/* Image */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Project Image</label>
            {form.image && (
              <div className="mb-2 rounded-xl overflow-hidden h-32">
                <img src={form.image} alt="Project" className="w-full h-full object-cover" />
              </div>
            )}
            <div className="flex gap-2">
              <label className="cursor-pointer flex-1">
                <span className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 bg-[#e8f5ee] text-[#1a5c38] text-xs font-semibold rounded-lg hover:bg-[#d0ead9] transition-colors">
                  {uploading ? <span className="w-3 h-3 border-2 border-[#1a5c38] border-t-transparent rounded-full animate-spin" /> : <Upload size={12} />}
                  {uploading ? 'Uploading…' : 'Upload Image'}
                </span>
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
              <input
                type="url"
                value={form.image}
                onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))}
                placeholder="Or paste URL"
                className="flex-1 px-3 py-2 border border-gray-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-[#1a5c38]/30"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Status</label>
              <select
                value={form.status}
                onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none"
              >
                <option value="published">Published</option>
                <option value="draft">Draft</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Order</label>
              <input
                type="number"
                min={0}
                value={form.order}
                onChange={(e) => setForm((f) => ({ ...f, order: Number(e.target.value) }))}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none"
              />
            </div>
          </div>
        </div>
        <div className="flex gap-3 px-6 py-4 border-t border-gray-100">
          <button onClick={onClose} className="flex-1 py-2.5 border border-gray-200 rounded-xl text-sm font-semibold">Cancel</button>
          <button
            onClick={handleSave}
            disabled={saving || !form.title.trim()}
            className="flex-1 py-2.5 bg-[#1a5c38] text-white rounded-xl text-sm font-semibold hover:bg-[#0f3d24] disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {saving ? <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <Save size={14} />}
            {saving ? 'Saving…' : 'Save'}
          </button>
        </div>
      </motion.div>
    </div>
  );
}

export default function AdminProjects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(null);
  const [toast, setToast] = useState(null);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const load = useCallback(() => {
    return getCollection('projects')
      .then((data) => {
        setProjects(data.sort((a, b) => (a.order || 0) - (b.order || 0)));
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
        await updateDocument('projects', form.id, form);
        setProjects((prev) => prev.map((p) => p.id === form.id ? { ...p, ...form } : p));
        showToast('Project updated.');
      } else {
        const ref = await addDocument('projects', form);
        setProjects((prev) => [...prev, { ...form, id: ref.id }]);
        showToast('Project created.');
      }
    } catch { showToast('Failed to save.', 'error'); }
    setModal(null);
  }

  async function handleDelete(id) {
    try {
      await deleteDocument('projects', id);
      setProjects((prev) => prev.filter((p) => p.id !== id));
      showToast('Project deleted.');
    } catch { showToast('Failed to delete.', 'error'); }
    setConfirmDelete(null);
  }

  async function toggleStatus(proj) {
    const newStatus = proj.status === 'published' ? 'draft' : 'published';
    try {
      await updateDocument('projects', proj.id, { status: newStatus });
      setProjects((prev) => prev.map((p) => p.id === proj.id ? { ...p, status: newStatus } : p));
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
      {modal && <ProjectModal project={modal === 'new' ? null : modal} onSave={handleSave} onClose={() => setModal(null)} />}
      {confirmDelete && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-xl">
            <h3 className="font-semibold text-gray-800 mb-2">Delete Project?</h3>
            <p className="text-gray-500 text-sm mb-5">This cannot be undone.</p>
            <div className="flex gap-3">
              <button onClick={() => setConfirmDelete(null)} className="flex-1 py-2.5 border border-gray-200 rounded-xl text-sm font-semibold">Cancel</button>
              <button onClick={() => handleDelete(confirmDelete)} className="flex-1 py-2.5 bg-red-500 text-white rounded-xl text-sm font-semibold">Delete</button>
            </div>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-gray-800">Projects</h1>
          <p className="text-gray-500 text-sm">{projects.length} projects</p>
        </div>
        <button
          onClick={() => setModal('new')}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1a5c38] text-white text-sm font-semibold rounded-full hover:bg-[#0f3d24] transition-colors"
        >
          <Plus size={16} /> Add Project
        </button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {loading ? (
          [...Array(4)].map((_, i) => (
            <div key={i} className="bg-white rounded-2xl border border-gray-100 animate-pulse overflow-hidden">
              <div className="h-36 bg-gray-200" />
              <div className="p-4 space-y-2">
                <div className="h-4 bg-gray-200 rounded w-2/3" />
                <div className="h-3 bg-gray-200 rounded w-1/2" />
              </div>
            </div>
          ))
        ) : projects.length === 0 ? (
          <div className="col-span-3 py-16 text-center bg-white rounded-2xl border border-gray-100">
            <p className="text-gray-400 text-sm mb-3">No projects yet</p>
            <button onClick={() => setModal('new')} className="text-[#1a5c38] text-sm font-semibold hover:underline">
              Add your first project
            </button>
          </div>
        ) : (
          projects.map((proj) => (
            <motion.div
              key={proj.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="h-36 bg-gradient-to-br from-[#1a5c38] to-[#2d7a4f] overflow-hidden">
                {proj.image ? (
                  <img src={proj.image} alt={proj.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-white/30 text-4xl font-display font-bold">
                      {proj.title?.[0] || 'P'}
                    </span>
                  </div>
                )}
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h3 className="font-semibold text-gray-800 text-sm leading-tight">{proj.title}</h3>
                  {proj.tag && (
                    <span className="text-[10px] font-bold px-2 py-0.5 bg-amber-50 text-amber-700 rounded-full flex-shrink-0">
                      {proj.tag}
                    </span>
                  )}
                </div>
                <p className="text-gray-400 text-xs mb-3 line-clamp-2">{proj.description || proj.subtitle || '—'}</p>
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                    proj.status === 'published' ? 'bg-[#e8f5ee] text-[#1a5c38]' : 'bg-amber-50 text-amber-700'
                  }`}>
                    {proj.status === 'published' ? 'Published' : 'Draft'}
                  </span>
                  <div className="flex gap-1">
                    <button onClick={() => toggleStatus(proj)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-[#1a5c38] transition-colors">
                      {proj.status === 'published' ? <EyeOff size={13} /> : <Eye size={13} />}
                    </button>
                    <button onClick={() => setModal(proj)} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-blue-600 transition-colors">
                      <Edit size={13} />
                    </button>
                    <button onClick={() => setConfirmDelete(proj.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors">
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
