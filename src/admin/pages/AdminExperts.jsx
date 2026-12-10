import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  UserCheck, Search, Archive, Trash2, X, ChevronRight,
  Download, FileText, StickyNote, CheckCircle,
} from 'lucide-react';
import { getCollection, updateDocument, deleteDocument } from '../../firebase/firestore';
import { getFileUrl } from '../../firebase/storage';

const STATUS_OPTIONS = [
  'New', 'Under Review', 'Shortlisted', 'Contacted', 'Approved', 'Not Selected', 'Archived',
];

const STATUS_COLORS = {
  'New':          { bg: 'bg-[#e8f5ee]',  text: 'text-[#1a5c38]' },
  'Under Review': { bg: 'bg-blue-50',    text: 'text-blue-700' },
  'Shortlisted':  { bg: 'bg-amber-50',   text: 'text-amber-700' },
  'Contacted':    { bg: 'bg-purple-50',  text: 'text-purple-700' },
  'Approved':     { bg: 'bg-green-100',  text: 'text-green-800' },
  'Not Selected': { bg: 'bg-red-50',     text: 'text-red-600' },
  'Archived':     { bg: 'bg-gray-100',   text: 'text-gray-500' },
};

const EXPERTISE_FILTER_OPTIONS = [
  'All', 'Biotechnology', 'Plant Biotechnology', 'Tissue Culture', 'Microbiology',
  'Molecular Biology', 'Agronomy', 'Agriculture', 'Soil Science', 'Food Science',
  'Nutrition', 'Animal Science', 'Technology Commercialisation', 'Research & Development',
  'Training & Capacity Development', 'Programme Management', 'Business Development', 'Other',
];

function ExpertDetailModal({ expert, onClose, onStatusChange, onSaveNote }) {
  const [note, setNote] = useState(expert.internalNote || '');
  const [savingNote, setSavingNote] = useState(false);
  const [noteSaved, setNoteSaved] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState(expert.status || 'New');
  const [savingStatus, setSavingStatus] = useState(false);

  async function handleSaveNote() {
    setSavingNote(true);
    await onSaveNote(expert.id, note);
    setSavingNote(false);
    setNoteSaved(true);
    setTimeout(() => setNoteSaved(false), 2000);
  }

  async function handleStatusChange(newStatus) {
    setSelectedStatus(newStatus);
    setSavingStatus(true);
    await onStatusChange(expert.id, newStatus);
    setSavingStatus(false);
  }

  async function handleDownloadCV() {
    try {
      const url = await getFileUrl(expert.cvUrl.replace(/^https?:\/\/[^/]+\/[^/]+\/o\//, '').split('?')[0].replace(/%2F/g, '/'));
      window.open(url, '_blank', 'noopener,noreferrer');
    } catch {
      // fallback: open stored URL directly
      if (expert.cvUrl) window.open(expert.cvUrl, '_blank', 'noopener,noreferrer');
    }
  }

  const qualifications = Array.isArray(expert.qualifications) ? expert.qualifications : [];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 z-50 flex items-start justify-center p-4 pt-16 overflow-y-auto"
      onClick={e => e.target === e.currentTarget && onClose()}
    >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl my-4"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
            <div>
              <h2 className="font-semibold text-gray-800">{expert.fullName || 'Expert Profile'}</h2>
              <p className="text-xs text-gray-400">{expert.professionalTitle || ''} {expert.organisation ? `· ${expert.organisation}` : ''}</p>
            </div>
            <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500">
              <X size={18} />
            </button>
          </div>

          <div className="p-6 space-y-6 overflow-y-auto max-h-[70vh]">
            {/* Status */}
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Status</p>
              <div className="flex flex-wrap gap-2">
                {STATUS_OPTIONS.map(s => {
                  const c = STATUS_COLORS[s] || STATUS_COLORS['New'];
                  return (
                    <button key={s} onClick={() => handleStatusChange(s)}
                      disabled={savingStatus}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                        selectedStatus === s
                          ? `${c.bg} ${c.text} border-current ring-2 ring-offset-1 ring-current/30`
                          : 'bg-gray-50 text-gray-500 border-gray-200 hover:border-gray-400'
                      }`}>
                      {s}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Personal */}
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">Personal Information</p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  ['Email', expert.email],
                  ['Phone', expert.phone || '—'],
                  ['Country', expert.country || '—'],
                  ['City', expert.city || '—'],
                  ['Submitted', expert.submittedAt ? new Date(expert.submittedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '—'],
                ].map(([label, value]) => (
                  <div key={label}>
                    <p className="text-xs text-gray-400 mb-0.5">{label}</p>
                    <p className="text-sm text-gray-800 font-medium break-words">{value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Professional */}
            <div className="border-t border-gray-100 pt-5">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">Professional Information</p>
              <div className="grid grid-cols-2 gap-3">
                {[
                  ['Primary Expertise', expert.primaryExpertise || '—'],
                  ['Secondary Expertise', expert.secondaryExpertise || '—'],
                  ['Years of Experience', expert.yearsExperience || '—'],
                  ['Current Position', expert.currentPosition || '—'],
                ].map(([label, value]) => (
                  <div key={label}>
                    <p className="text-xs text-gray-400 mb-0.5">{label}</p>
                    <p className="text-sm text-gray-800 font-medium">{value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Qualifications */}
            {qualifications.length > 0 && (
              <div className="border-t border-gray-100 pt-5">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">Qualifications</p>
                <div className="space-y-2">
                  {qualifications.map((q, i) => q.degree ? (
                    <div key={i} className="flex gap-3 p-3 bg-[#f8f6f0] rounded-lg text-sm">
                      <div className="flex-1">
                        <span className="font-semibold text-gray-800">{q.degree}</span>
                        {q.field && <span className="text-gray-600"> — {q.field}</span>}
                      </div>
                      {q.institution && <span className="text-gray-500">{q.institution}</span>}
                      {q.year && <span className="text-gray-400">{q.year}</span>}
                    </div>
                  ) : null)}
                </div>
              </div>
            )}

            {/* Skills */}
            {expert.keySkills && (
              <div className="border-t border-gray-100 pt-5">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Key Skills</p>
                <div className="flex flex-wrap gap-2">
                  {expert.keySkills.split(',').map(s => s.trim()).filter(Boolean).map(skill => (
                    <span key={skill} className="px-3 py-1 bg-[#e8f5ee] text-[#1a5c38] text-xs font-medium rounded-full">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Summary */}
            {expert.professionalSummary && (
              <div className="border-t border-gray-100 pt-5">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Professional Summary</p>
                <div className="bg-gray-50 rounded-xl p-4">
                  <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">{expert.professionalSummary}</p>
                </div>
              </div>
            )}

            {/* Availability */}
            {(expert.availability?.length > 0 || expert.preferredEngagement?.length > 0) && (
              <div className="border-t border-gray-100 pt-5">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">Availability & Engagement</p>
                <div className="space-y-2">
                  {expert.availability?.length > 0 && (
                    <div>
                      <p className="text-xs text-gray-400 mb-1">Availability</p>
                      <div className="flex flex-wrap gap-1.5">
                        {expert.availability.map(a => (
                          <span key={a} className="px-2.5 py-1 bg-blue-50 text-blue-700 text-xs rounded-full">{a}</span>
                        ))}
                      </div>
                    </div>
                  )}
                  {expert.preferredEngagement?.length > 0 && (
                    <div>
                      <p className="text-xs text-gray-400 mb-1">Preferred Engagement</p>
                      <div className="flex flex-wrap gap-1.5">
                        {expert.preferredEngagement.map(e => (
                          <span key={e} className="px-2.5 py-1 bg-amber-50 text-amber-700 text-xs rounded-full">{e}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Professional Links */}
            {(expert.linkedin || expert.website || expert.googleScholar || expert.orcid) && (
              <div className="border-t border-gray-100 pt-5">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Professional Links</p>
                <div className="space-y-1.5">
                  {[
                    { label: 'LinkedIn', url: expert.linkedin },
                    { label: 'Website', url: expert.website },
                    { label: 'Google Scholar', url: expert.googleScholar },
                    { label: 'ORCID', url: expert.orcid },
                  ].filter(l => l.url).map(l => (
                    <a key={l.label} href={l.url} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-[#1a5c38] hover:underline">
                      <span className="text-gray-400 text-xs w-20 flex-shrink-0">{l.label}</span>
                      <span className="truncate">{l.url}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* CV */}
            {expert.cvUrl && (
              <div className="border-t border-gray-100 pt-5">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">CV / Profile Document</p>
                <button onClick={handleDownloadCV}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-[#e8f5ee] text-[#1a5c38] text-sm font-semibold rounded-lg hover:bg-[#1a5c38] hover:text-white transition-colors">
                  <Download size={15} />
                  {expert.cvFileName || 'Download CV'}
                </button>
              </div>
            )}

            {/* Internal Notes */}
            <div className="border-t border-gray-100 pt-5">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Internal Notes (Admin Only)</p>
              <textarea rows={3} value={note} onChange={e => setNote(e.target.value)}
                placeholder="Add internal notes about this expert…"
                className="w-full px-4 py-3 bg-[#f8f6f0] border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38] resize-none transition-colors" />
              <button onClick={handleSaveNote} disabled={savingNote}
                className="mt-2 inline-flex items-center gap-2 px-4 py-2 bg-[#1a5c38] text-white text-sm font-semibold rounded-lg hover:bg-[#0f3d24] transition-colors disabled:opacity-60">
                {savingNote ? (
                  <><span className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" /> Saving…</>
                ) : noteSaved ? (
                  <><CheckCircle size={14} /> Saved</>
                ) : (
                  <><StickyNote size={14} /> Save Note</>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
  );
}

export default function AdminExperts() {
  const [experts, setExperts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterExpertise, setFilterExpertise] = useState('All');
  const [selected, setSelected] = useState(null);
  const [toast, setToast] = useState(null);

  const loadExperts = useCallback(() => {
    return getCollection('experts')
      .then((data) => {
        setExperts(data.sort((a, b) => {
          const aTime = a.createdAt?.seconds || 0;
          const bTime = b.createdAt?.seconds || 0;
          return bTime - aTime;
        }));
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { loadExperts(); }, [loadExperts]);

  function showToast(msg, type = 'success') {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  }

  async function handleStatusChange(id, newStatus) {
    try {
      await updateDocument('experts', id, { status: newStatus });
      setExperts(prev => prev.map(e => e.id === id ? { ...e, status: newStatus } : e));
      if (selected?.id === id) setSelected(prev => ({ ...prev, status: newStatus }));
      showToast(`Status updated to ${newStatus}.`);
    } catch { showToast('Update failed.', 'error'); }
  }

  async function handleSaveNote(id, note) {
    try {
      await updateDocument('experts', id, { internalNote: note });
      setExperts(prev => prev.map(e => e.id === id ? { ...e, internalNote: note } : e));
    } catch { showToast('Note save failed.', 'error'); }
  }

  async function handleDelete(id) {
    if (!window.confirm('Permanently delete this expert profile?')) return;
    try {
      await deleteDocument('experts', id);
      setExperts(prev => prev.filter(e => e.id !== id));
      if (selected?.id === id) setSelected(null);
      showToast('Expert profile deleted.');
    } catch { showToast('Delete failed.', 'error'); }
  }

  async function handleArchive(id) {
    await handleStatusChange(id, 'Archived');
  }

  const filtered = experts.filter(e => {
    const matchStatus = filterStatus === 'all' || (e.status || 'New') === filterStatus;
    const matchExpertise = filterExpertise === 'All' || e.primaryExpertise === filterExpertise;
    const matchSearch = !search ||
      e.fullName?.toLowerCase().includes(search.toLowerCase()) ||
      e.email?.toLowerCase().includes(search.toLowerCase()) ||
      e.primaryExpertise?.toLowerCase().includes(search.toLowerCase()) ||
      e.country?.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchExpertise && matchSearch;
  });

  const newCount = experts.filter(e => !e.status || e.status === 'New').length;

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
          <ExpertDetailModal
            key={selected.id}
            expert={selected}
            onClose={() => setSelected(null)}
            onStatusChange={handleStatusChange}
            onSaveNote={handleSaveNote}
          />
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="font-display text-2xl font-bold text-gray-800">
            Expert Registry
            {newCount > 0 && (
              <span className="ml-2 inline-flex items-center justify-center w-6 h-6 bg-[#1a5c38] text-white text-xs font-bold rounded-full">
                {newCount}
              </span>
            )}
          </h1>
          <p className="text-gray-500 text-sm">{experts.length} registered experts</p>
        </div>
      </div>

      {/* Search + Filters */}
      <div className="space-y-3 mb-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search experts…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[#1a5c38]/30 focus:border-[#1a5c38]"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {['all', ...STATUS_OPTIONS].map(s => (
              <button key={s}
                onClick={() => setFilterStatus(s === 'all' ? 'all' : s)}
                className={`px-3 py-2 text-xs font-medium rounded-full border transition-all capitalize ${
                  filterStatus === (s === 'all' ? 'all' : s)
                    ? 'bg-[#1a5c38] text-white border-[#1a5c38]'
                    : 'bg-white text-gray-600 border-gray-200 hover:border-[#1a5c38]'
                }`}>
                {s === 'all' ? 'All' : s}
              </button>
            ))}
          </div>
        </div>

        {/* Expertise filter */}
        <div className="flex flex-wrap gap-2">
          {EXPERTISE_FILTER_OPTIONS.slice(0, 10).map(opt => (
            <button key={opt}
              onClick={() => setFilterExpertise(opt)}
              className={`px-3 py-1.5 text-xs font-medium rounded-full border transition-all ${
                filterExpertise === opt
                  ? 'bg-[#c9860a] text-white border-[#c9860a]'
                  : 'bg-white text-gray-500 border-gray-200 hover:border-[#c9860a]'
              }`}>
              {opt}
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
                <div className="h-6 w-20 bg-gray-200 rounded-full" />
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="py-16 text-center">
            <UserCheck size={36} className="text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 text-sm">No expert profiles found</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50">
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Name</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide hidden md:table-cell">Primary Expertise</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide hidden lg:table-cell">Experience</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide hidden sm:table-cell">Location</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Status</th>
                  <th className="text-right px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map(e => {
                  const sc = STATUS_COLORS[e.status || 'New'] || STATUS_COLORS['New'];
                  return (
                    <tr key={e.id}
                      className="hover:bg-gray-50 transition-colors cursor-pointer"
                      onClick={() => setSelected(e)}>
                      <td className="px-5 py-4">
                        <p className="text-sm font-semibold text-gray-800 truncate max-w-[150px]">
                          {e.fullName || 'Unknown'}
                        </p>
                        <p className="text-xs text-gray-400 truncate">{e.professionalTitle || e.organisation || '—'}</p>
                      </td>
                      <td className="px-5 py-4 hidden md:table-cell">
                        <span className="text-sm text-gray-600">{e.primaryExpertise || '—'}</span>
                      </td>
                      <td className="px-5 py-4 hidden lg:table-cell">
                        <span className="text-sm text-gray-500">{e.yearsExperience || '—'}</span>
                      </td>
                      <td className="px-5 py-4 hidden sm:table-cell">
                        <span className="text-sm text-gray-500">
                          {[e.city, e.country].filter(Boolean).join(', ') || '—'}
                        </span>
                      </td>
                      <td className="px-5 py-4" onClick={ev => ev.stopPropagation()}>
                        <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full ${sc.bg} ${sc.text}`}>
                          {e.status || 'New'}
                        </span>
                      </td>
                      <td className="px-5 py-4" onClick={ev => ev.stopPropagation()}>
                        <div className="flex items-center justify-end gap-1">
                          {e.cvUrl && (
                            <button
                              onClick={() => window.open(e.cvUrl, '_blank', 'noopener,noreferrer')}
                              title="View CV"
                              className="p-2 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-[#1a5c38] transition-colors">
                              <FileText size={14} />
                            </button>
                          )}
                          <button
                            onClick={() => handleArchive(e.id)}
                            title="Archive"
                            className="p-2 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-amber-600 transition-colors">
                            <Archive size={14} />
                          </button>
                          <button
                            onClick={() => handleDelete(e.id)}
                            title="Delete"
                            className="p-2 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors">
                            <Trash2 size={14} />
                          </button>
                          <button
                            onClick={() => setSelected(e)}
                            title="View Profile"
                            className="p-2 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-[#1a5c38] transition-colors">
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
