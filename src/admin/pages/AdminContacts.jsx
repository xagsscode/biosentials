import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageSquare, Search, Mail, Archive, Trash2, CheckCircle,
  X, ChevronRight
} from 'lucide-react';
import { getCollection, updateDocument, deleteDocument } from '../../firebase/firestore';

const STATUS_COLORS = {
  unread:   { bg: 'bg-[#e8f5ee]', text: 'text-[#1a5c38]', label: 'New' },
  read:     { bg: 'bg-gray-100',  text: 'text-gray-600',   label: 'Read' },
  replied:  { bg: 'bg-blue-50',   text: 'text-blue-700',   label: 'Replied' },
  archived: { bg: 'bg-amber-50',  text: 'text-amber-700',  label: 'Archived' },
};

function EnquiryDetail({ enquiry, onClose, onAction }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/40 z-50 flex items-start justify-center p-4 pt-16 overflow-y-auto"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="bg-white rounded-2xl shadow-2xl w-full max-w-xl my-4"
        >
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
            <h2 className="font-semibold text-gray-800">Enquiry Details</h2>
            <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500">
              <X size={18} />
            </button>
          </div>

          <div className="p-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {[
                ['Full Name', enquiry.fullName],
                ['Organisation', enquiry.organisation || '—'],
                ['Email', enquiry.email],
                ['Phone', enquiry.phone || '—'],
                ['Enquiry Type', enquiry.enquiryType],
                ['Submitted', enquiry.submittedAt
                  ? new Date(enquiry.submittedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
                  : '—'],
              ].map(([label, value]) => (
                <div key={label}>
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-1">{label}</p>
                  <p className="text-sm text-gray-800 font-medium">{value}</p>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-100 pt-4">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Message</p>
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">{enquiry.message}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 px-6 py-4 border-t border-gray-100">
            <a
              href={`mailto:${enquiry.email}?subject=Re: ${enquiry.enquiryType} — Biosentials`}
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#1a5c38] text-white text-sm font-semibold rounded-full hover:bg-[#0f3d24] transition-colors"
            >
              <Mail size={14} /> Reply by Email
            </a>
            {enquiry.status !== 'replied' && (
              <button
                onClick={() => onAction(enquiry.id, 'replied')}
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 text-sm font-semibold rounded-full hover:bg-blue-100 transition-colors"
              >
                <CheckCircle size={14} /> Mark Replied
              </button>
            )}
            {enquiry.status !== 'archived' && (
              <button
                onClick={() => onAction(enquiry.id, 'archived')}
                className="inline-flex items-center gap-2 px-4 py-2 bg-amber-50 text-amber-700 text-sm font-semibold rounded-full hover:bg-amber-100 transition-colors"
              >
                <Archive size={14} /> Archive
              </button>
            )}
            <button
              onClick={() => onAction(enquiry.id, 'delete')}
              className="inline-flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 text-sm font-semibold rounded-full hover:bg-red-100 transition-colors"
            >
              <Trash2 size={14} /> Delete
            </button>
          </div>
        </motion.div>
      </motion.div>
  );
}

export default function AdminContacts() {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);
  const [toast, setToast] = useState(null);

  const loadEnquiries = useCallback(() => {
    return getCollection('contacts')
      .then((data) => {
        setEnquiries(data.sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0)));
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { loadEnquiries(); }, [loadEnquiries]);

  function showToast(msg, type = 'success') {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  }

  async function handleAction(id, action) {
    try {
      if (action === 'delete') {
        await deleteDocument('contacts', id);
        setEnquiries((prev) => prev.filter((e) => e.id !== id));
        if (selected?.id === id) setSelected(null);
        showToast('Enquiry deleted.');
      } else {
        await updateDocument('contacts', id, { status: action });
        setEnquiries((prev) =>
          prev.map((e) => (e.id === id ? { ...e, status: action } : e))
        );
        if (selected?.id === id) {
          if (action === 'archived') setSelected(null);
          else setSelected((prev) => (prev ? { ...prev, status: action } : null));
        }
        showToast(`Marked as ${action}.`);
      }
    } catch {
      showToast('Action failed.', 'error');
    }
  }

  // Mark as read when opened without closing the modal
  async function openEnquiry(enquiry) {
    if (enquiry.status === 'unread') {
      const updated = { ...enquiry, status: 'read' };
      setSelected(updated);
      try {
        await updateDocument('contacts', enquiry.id, { status: 'read' });
        setEnquiries((prev) =>
          prev.map((e) => (e.id === enquiry.id ? updated : e))
        );
      } catch {
        // Non-blocking; modal remains open
      }
    } else {
      setSelected(enquiry);
    }
  }

  const filtered = enquiries.filter((e) => {
    const matchFilter = filter === 'all' || e.status === filter;
    const matchSearch =
      !search ||
      e.fullName?.toLowerCase().includes(search.toLowerCase()) ||
      e.email?.toLowerCase().includes(search.toLowerCase()) ||
      e.enquiryType?.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const unreadCount = enquiries.filter((e) => e.status === 'unread').length;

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

      <AnimatePresence>
        {selected && (
          <EnquiryDetail
            key={selected.id}
            enquiry={selected}
            onClose={() => setSelected(null)}
            onAction={handleAction}
          />
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-gray-800">
            Enquiries
            {unreadCount > 0 && (
              <span className="ml-2 inline-flex items-center justify-center w-6 h-6 bg-[#1a5c38] text-white text-xs font-bold rounded-full">
                {unreadCount}
              </span>
            )}
          </h1>
          <p className="text-gray-500 text-sm">{enquiries.length} total enquiries</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search enquiries…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38]"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {['all', 'unread', 'read', 'replied', 'archived'].map((f) => (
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
            {[...Array(6)].map((_, i) => (
              <div key={i} className="p-5 flex gap-4 animate-pulse">
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-1/3" />
                  <div className="h-3 bg-gray-200 rounded w-1/2" />
                </div>
                <div className="h-6 w-16 bg-gray-200 rounded-full" />
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-16 text-center">
            <MessageSquare size={36} className="text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 text-sm">No enquiries found</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50">
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Name</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide hidden md:table-cell">Enquiry Type</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide hidden sm:table-cell">Email</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Status</th>
                  <th className="text-right px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map((e) => {
                  const s = STATUS_COLORS[e.status] || STATUS_COLORS.read;
                  return (
                    <tr
                      key={e.id}
                      className="hover:bg-gray-50 transition-colors cursor-pointer"
                      onClick={() => openEnquiry(e)}
                    >
                      <td className="px-5 py-4">
                        <p className={`text-sm truncate max-w-[160px] ${e.status === 'unread' ? 'font-bold text-gray-900' : 'font-medium text-gray-700'}`}>
                          {e.fullName || 'Anonymous'}
                        </p>
                        <p className="text-xs text-gray-400 truncate">{e.organisation || '—'}</p>
                      </td>
                      <td className="px-5 py-4 hidden md:table-cell">
                        <span className="text-sm text-gray-600">{e.enquiryType || '—'}</span>
                      </td>
                      <td className="px-5 py-4 hidden sm:table-cell">
                        <span className="text-sm text-gray-500">{e.email || '—'}</span>
                      </td>
                      <td className="px-5 py-4" onClick={(ev) => ev.stopPropagation()}>
                        <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full ${s.bg} ${s.text}`}>
                          {s.label}
                        </span>
                      </td>
                      <td className="px-5 py-4" onClick={(ev) => ev.stopPropagation()}>
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => handleAction(e.id, 'archived')}
                            title="Archive"
                            className="p-2 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-amber-600 transition-colors"
                          >
                            <Archive size={14} />
                          </button>
                          <button
                            onClick={() => handleAction(e.id, 'delete')}
                            title="Delete"
                            className="p-2 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors"
                          >
                            <Trash2 size={14} />
                          </button>
                          <button
                            onClick={() => openEnquiry(e)}
                            title="View"
                            className="p-2 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-[#1a5c38] transition-colors"
                          >
                            <ChevronRight size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
