import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Save, ArrowLeft, Upload, Eye, EyeOff, X } from 'lucide-react';
import {
  getDocument, addDocument, updateDocument, serverTimestamp
} from '../../firebase/firestore';
import { uploadFile } from '../../firebase/storage';

const CATEGORIES = [
  'Technology', 'Biotechnology', 'Agrifood', 'Projects',
  'Company News', 'Research', 'Partnerships', 'Other',
];

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

const initialState = {
  title: '',
  slug: '',
  excerpt: '',
  content: '',
  category: '',
  author: '',
  featuredImage: '',
  status: 'draft',
  seoTitle: '',
  seoDescription: '',
};

export default function AdminArticleEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [form, setForm] = useState(initialState);
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [toast, setToast] = useState(null);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!isEdit) return;
    getDocument('articles', id)
      .then((data) => { if (data) setForm({ ...initialState, ...data }); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id, isEdit]);

  function showToast(msg, type = 'success') {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  }

  function handleChange(field, value) {
    setForm((f) => {
      const updated = { ...f, [field]: value };
      if (field === 'title' && !isEdit) {
        updated.slug = slugify(value);
        if (!updated.seoTitle) updated.seoTitle = value;
      }
      return updated;
    });
    if (errors[field]) setErrors((e) => ({ ...e, [field]: null }));
  }

  function validate() {
    const errs = {};
    if (!form.title.trim()) errs.title = 'Title is required';
    if (!form.slug.trim()) errs.slug = 'Slug is required';
    if (!form.excerpt.trim()) errs.excerpt = 'Excerpt is required';
    return errs;
  }

  async function handleImageUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showToast('Please upload an image file.', 'error');
      return;
    }
    setUploading(true);
    try {
      const path = `articles/${Date.now()}-${file.name.replace(/\s+/g, '-')}`;
      const url = await uploadFile(file, path, setUploadProgress);
      handleChange('featuredImage', url);
      showToast('Image uploaded successfully.');
    } catch (err) {
      showToast('Image upload failed.', 'error');
    } finally {
      setUploading(false);
      setUploadProgress(0);
    }
  }

  async function handleSave(publishNow = false) {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setSaving(true);

    const isPublishing = publishNow || form.status === 'published';

    const data = {
      ...form,
      status: isPublishing ? 'published' : 'draft',
      // Always set publishedAt when publishing, using serverTimestamp so Firestore ordering works
      ...(isPublishing && !form.publishedAt ? { publishedAt: serverTimestamp() } : {}),
    };

    try {
      if (isEdit) {
        await updateDocument('articles', id, data);
        showToast(isPublishing ? 'Article published.' : 'Article saved.');
        // Refresh local form so publishedAt shows as set
        setForm(f => ({ ...f, ...data, status: data.status }));
      } else {
        await addDocument('articles', data);
        showToast(isPublishing ? 'Article published.' : 'Article created.');
        setTimeout(() => navigate('/admin/articles'), 1000);
      }
    } catch (err) {
      console.error(err);
      showToast('Failed to save article.', 'error');
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="w-8 h-8 border-3 border-[#1a5c38] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div>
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

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/admin/articles')}
            className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors"
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h1 className="font-display text-2xl font-bold text-gray-800">
              {isEdit ? 'Edit Article' : 'New Article'}
            </h1>
            <p className="text-gray-400 text-sm">
              Status: <span className={`font-semibold ${form.status === 'published' ? 'text-[#1a5c38]' : 'text-amber-600'}`}>
                {form.status === 'published' ? 'Published' : 'Draft'}
              </span>
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          {form.status !== 'published' && (
            <button
              onClick={() => handleSave(true)}
              disabled={saving}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#c9860a] text-white text-sm font-semibold rounded-full hover:bg-[#b5780a] transition-colors disabled:opacity-60"
            >
              <Eye size={15} /> Publish
            </button>
          )}
          {form.status === 'published' && (
            <button
              onClick={async () => {
                handleChange('status', 'draft');
                // Give state a tick to update before saving
                setSaving(true);
                try {
                  await updateDocument('articles', id, { status: 'draft' });
                  setForm(f => ({ ...f, status: 'draft' }));
                  showToast('Article unpublished.');
                } catch {
                  showToast('Failed to unpublish.', 'error');
                } finally {
                  setSaving(false);
                }
              }}
              disabled={saving}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gray-100 text-gray-700 text-sm font-semibold rounded-full hover:bg-gray-200 transition-colors disabled:opacity-60"
            >
              <EyeOff size={15} /> Unpublish
            </button>
          )}
          <button
            onClick={() => handleSave(false)}
            disabled={saving}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1a5c38] text-white text-sm font-semibold rounded-full hover:bg-[#0f3d24] transition-colors disabled:opacity-60"
          >
            {saving ? (
              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <Save size={15} />
            )}
            {saving ? 'Saving…' : 'Save Draft'}
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-5">
          {/* Title */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                Article Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => handleChange('title', e.target.value)}
                placeholder="Enter article title…"
                className={`w-full px-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38] ${
                  errors.title ? 'border-red-400 bg-red-50' : 'border-gray-200'
                }`}
              />
              {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                URL Slug <span className="text-red-500">*</span>
              </label>
              <div className="flex items-center gap-2">
                <span className="text-gray-400 text-sm flex-shrink-0">/insights/</span>
                <input
                  type="text"
                  value={form.slug}
                  onChange={(e) => handleChange('slug', slugify(e.target.value))}
                  placeholder="article-url-slug"
                  className={`flex-1 px-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38] ${
                    errors.slug ? 'border-red-400 bg-red-50' : 'border-gray-200'
                  }`}
                />
              </div>
              {errors.slug && <p className="text-red-500 text-xs mt-1">{errors.slug}</p>}
            </div>
          </div>

          {/* Excerpt */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Excerpt / Summary <span className="text-red-500">*</span>
            </label>
            <textarea
              rows={3}
              value={form.excerpt}
              onChange={(e) => handleChange('excerpt', e.target.value)}
              placeholder="Brief summary shown in article listings…"
              className={`w-full px-4 py-3 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38] resize-none ${
                errors.excerpt ? 'border-red-400 bg-red-50' : 'border-gray-200'
              }`}
            />
            {errors.excerpt && <p className="text-red-500 text-xs mt-1">{errors.excerpt}</p>}
          </div>

          {/* Content */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Full Content
              <span className="text-gray-400 font-normal ml-2 text-xs">(HTML supported)</span>
            </label>
            <textarea
              rows={18}
              value={form.content}
              onChange={(e) => handleChange('content', e.target.value)}
              placeholder="Write article content here. HTML tags like <h2>, <p>, <ul>, <strong>, <a> are supported…"
              className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38] resize-none font-mono"
            />
            <p className="text-gray-400 text-xs mt-2">
              Use HTML for formatting: &lt;h2&gt;, &lt;h3&gt;, &lt;p&gt;, &lt;ul&gt;&lt;li&gt;, &lt;strong&gt;, &lt;a href=""&gt;
            </p>
          </div>

          {/* SEO */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
            <h3 className="font-semibold text-gray-800 text-sm mb-4">SEO Settings</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">SEO Title</label>
                <input
                  type="text"
                  value={form.seoTitle}
                  onChange={(e) => handleChange('seoTitle', e.target.value)}
                  placeholder="SEO optimised title (defaults to article title)"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38]"
                />
                <p className="text-xs text-gray-400 mt-1">{form.seoTitle.length}/60 characters</p>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">SEO Description</label>
                <textarea
                  rows={2}
                  value={form.seoDescription}
                  onChange={(e) => handleChange('seoDescription', e.target.value)}
                  placeholder="Meta description for search engines…"
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38] resize-none"
                />
                <p className="text-xs text-gray-400 mt-1">{form.seoDescription.length}/160 characters</p>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          {/* Featured image */}
          <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
            <h3 className="font-semibold text-gray-800 text-sm mb-3">Featured Image</h3>
            {form.featuredImage ? (
              <div className="relative rounded-xl overflow-hidden mb-3">
                <img
                  src={form.featuredImage}
                  alt="Featured"
                  className="w-full aspect-video object-cover"
                />
                <button
                  onClick={() => handleChange('featuredImage', '')}
                  className="absolute top-2 right-2 w-6 h-6 bg-black/50 rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-colors"
                >
                  <X size={12} />
                </button>
              </div>
            ) : (
              <div className="aspect-video bg-gray-50 rounded-xl flex flex-col items-center justify-center border-2 border-dashed border-gray-200 mb-3">
                <Upload size={24} className="text-gray-300 mb-2" />
                <p className="text-gray-400 text-xs">No image selected</p>
              </div>
            )}
            <label className="cursor-pointer block">
              <span className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#e8f5ee] text-[#1a5c38] text-sm font-semibold rounded-xl hover:bg-[#d0ead9] transition-colors">
                {uploading ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-[#1a5c38] border-t-transparent rounded-full animate-spin" />
                    Uploading {uploadProgress}%
                  </>
                ) : (
                  <>
                    <Upload size={14} /> Upload Image
                  </>
                )}
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                disabled={uploading}
                className="hidden"
              />
            </label>
            <div className="mt-3">
              <label className="block text-xs font-semibold text-gray-500 mb-1">Or paste image URL</label>
              <input
                type="url"
                value={form.featuredImage}
                onChange={(e) => handleChange('featuredImage', e.target.value)}
                placeholder="https://..."
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-[#1a5c38]/30"
              />
            </div>
          </div>

          {/* Meta */}
          <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm space-y-4">
            <h3 className="font-semibold text-gray-800 text-sm">Article Details</h3>
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5">Category</label>
              <select
                value={form.category}
                onChange={(e) => handleChange('category', e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30"
              >
                <option value="">Select category…</option>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5">Author</label>
              <input
                type="text"
                value={form.author}
                onChange={(e) => handleChange('author', e.target.value)}
                placeholder="Author name"
                className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 mb-1.5">Status</label>
              <select
                value={form.status}
                onChange={(e) => handleChange('status', e.target.value)}
                className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30"
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
