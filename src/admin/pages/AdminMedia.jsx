import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Upload, Trash2, Copy, Check, Image as ImageIcon, X, FolderOpen } from 'lucide-react';
import { uploadFile, listFiles, deleteFile } from '../../firebase/storage';

export default function AdminMedia() {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [copied, setCopied] = useState(null);
  const [preview, setPreview] = useState(null);
  const [toast, setToast] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const fileInputRef = useRef();

  useEffect(() => { loadFiles(); }, []);

  async function loadFiles() {
    setLoading(true);
    try {
      const data = await listFiles('uploads');
      setFiles(data.reverse());
    } catch (err) {
      // empty or no uploads folder yet — that's fine
      setFiles([]);
    } finally {
      setLoading(false);
    }
  }

  function showToast(msg, type = 'success') {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  }

  async function handleUpload(e) {
    const fileList = Array.from(e.target.files || []);
    if (!fileList.length) return;

    setUploading(true);
    let successCount = 0;

    for (const file of fileList) {
      if (!file.type.startsWith('image/')) continue;
      try {
        const path = `uploads/${Date.now()}-${file.name.replace(/\s+/g, '-')}`;
        const url = await uploadFile(file, path, setUploadProgress);
        setFiles((prev) => [{ name: file.name, fullPath: path, url }, ...prev]);
        successCount++;
      } catch (err) {
        console.error('Upload error:', err);
      }
    }

    setUploading(false);
    setUploadProgress(0);
    if (fileInputRef.current) fileInputRef.current.value = '';
    showToast(successCount > 0 ? `${successCount} file(s) uploaded.` : 'Upload failed.');
  }

  async function handleDelete(file) {
    setDeleting(file.fullPath);
    try {
      await deleteFile(file.fullPath);
      setFiles((prev) => prev.filter((f) => f.fullPath !== file.fullPath));
      showToast('File deleted.');
    } catch (err) {
      showToast('Failed to delete file.', 'error');
    } finally {
      setDeleting(null);
    }
  }

  function copyUrl(url, name) {
    navigator.clipboard.writeText(url).then(() => {
      setCopied(name);
      setTimeout(() => setCopied(null), 2000);
    });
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

      {/* Image preview modal */}
      {preview && (
        <div
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
          onClick={() => setPreview(null)}
        >
          <div className="relative max-w-3xl w-full" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => setPreview(null)}
              className="absolute -top-10 right-0 text-white hover:text-gray-300"
            >
              <X size={24} />
            </button>
            <img src={preview.url} alt={preview.name} className="w-full rounded-xl shadow-2xl max-h-[80vh] object-contain" />
            <div className="mt-3 flex items-center gap-3">
              <p className="text-white text-sm flex-1 truncate">{preview.name}</p>
              <button
                onClick={() => copyUrl(preview.url, preview.name)}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-white/20 text-white text-sm rounded-full hover:bg-white/30"
              >
                {copied === preview.name ? <Check size={13} /> : <Copy size={13} />}
                {copied === preview.name ? 'Copied!' : 'Copy URL'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-gray-800">Media Library</h1>
          <p className="text-gray-500 text-sm">{files.length} uploaded file{files.length !== 1 ? 's' : ''}</p>
        </div>
        <label className="cursor-pointer">
          <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1a5c38] text-white text-sm font-semibold rounded-full hover:bg-[#0f3d24] transition-colors">
            {uploading ? (
              <>
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Uploading {uploadProgress}%
              </>
            ) : (
              <>
                <Upload size={15} /> Upload Images
              </>
            )}
          </span>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleUpload}
            disabled={uploading}
            className="hidden"
          />
        </label>
      </div>

      {/* Upload drop area */}
      <label
        className={`block w-full border-2 border-dashed rounded-2xl p-10 text-center mb-6 cursor-pointer transition-colors ${
          uploading ? 'border-[#1a5c38] bg-[#e8f5ee]' : 'border-gray-200 bg-white hover:border-[#1a5c38] hover:bg-[#f8f6f0]'
        }`}
      >
        <Upload size={32} className={`mx-auto mb-3 ${uploading ? 'text-[#1a5c38]' : 'text-gray-300'}`} />
        <p className="text-gray-500 text-sm font-medium">
          {uploading ? `Uploading… ${uploadProgress}%` : 'Drag & drop images here, or click to browse'}
        </p>
        <p className="text-gray-400 text-xs mt-1">PNG, JPG, WebP, SVG supported</p>
        <input
          type="file"
          accept="image/*"
          multiple
          onChange={handleUpload}
          disabled={uploading}
          className="hidden"
        />
      </label>

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="aspect-square bg-gray-200 rounded-xl animate-pulse" />
          ))}
        </div>
      ) : files.length === 0 ? (
        <div className="py-20 text-center bg-white rounded-2xl border border-gray-100">
          <FolderOpen size={40} className="text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 text-sm">No files uploaded yet</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {files.map((file) => (
            <motion.div
              key={file.fullPath}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="group relative bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <div
                className="aspect-square cursor-pointer overflow-hidden bg-gray-50"
                onClick={() => setPreview(file)}
              >
                <img
                  src={file.url}
                  alt={file.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
              </div>
              <div className="p-2">
                <p className="text-xs text-gray-500 truncate">{file.name}</p>
              </div>

              {/* Hover actions */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 p-2">
                <button
                  onClick={() => copyUrl(file.url, file.name)}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 bg-white text-gray-800 text-xs font-semibold rounded-lg hover:bg-gray-100 transition-colors"
                >
                  {copied === file.name ? <Check size={12} /> : <Copy size={12} />}
                  {copied === file.name ? 'Copied!' : 'Copy URL'}
                </button>
                <button
                  onClick={() => handleDelete(file)}
                  disabled={deleting === file.fullPath}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 bg-red-500 text-white text-xs font-semibold rounded-lg hover:bg-red-600 transition-colors disabled:opacity-60"
                >
                  {deleting === file.fullPath
                    ? <span className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    : <Trash2 size={12} />
                  }
                  Delete
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
