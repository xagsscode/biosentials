import {
  getFirestore,
  collection,
  doc,
  addDoc,
  setDoc,
  getDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
  onSnapshot,
} from 'firebase/firestore';
import app from './config';

export const db = getFirestore(app);

// ── Generic helpers ──────────────────────────────────────────────────────────
export const addDocument = (collectionName, data) =>
  addDoc(collection(db, collectionName), {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

export const setDocument = (collectionName, id, data) =>
  setDoc(doc(db, collectionName, id), {
    ...data,
    updatedAt: serverTimestamp(),
  }, { merge: true });

export const getDocument = async (collectionName, id) => {
  const snap = await getDoc(doc(db, collectionName, id));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
};

export const getCollection = async (collectionName, constraints = []) => {
  const q = query(collection(db, collectionName), ...constraints);
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
};

export const updateDocument = (collectionName, id, data) =>
  updateDoc(doc(db, collectionName, id), {
    ...data,
    updatedAt: serverTimestamp(),
  });

export const deleteDocument = (collectionName, id) =>
  deleteDoc(doc(db, collectionName, id));

// ── Articles ─────────────────────────────────────────────────────────────────
export const getPublishedArticles = async (limitCount = 50) => {
  // Use only the where filter — no orderBy — to avoid requiring a composite index.
  // Sort client-side by publishedAt descending.
  const results = await getCollection('articles', [
    where('status', '==', 'published'),
  ]);
  return results
    .sort((a, b) => {
      const aTime = a.publishedAt?.seconds ?? (a.publishedAt?.toMillis?.() ?? 0) / 1000;
      const bTime = b.publishedAt?.seconds ?? (b.publishedAt?.toMillis?.() ?? 0) / 1000;
      return bTime - aTime;
    })
    .slice(0, limitCount);
};

export const getArticleBySlug = async (slug) => {
  const results = await getCollection('articles', [
    where('slug', '==', slug),
    where('status', '==', 'published'),
  ]);
  return results[0] || null;
};

// ── Contact submissions ───────────────────────────────────────────────────────
export const submitContactForm = (data) =>
  addDocument('contacts', { ...data, status: 'unread' });

// ── Site settings ─────────────────────────────────────────────────────────────
export const getSiteSettings = () => getDocument('siteSettings', 'main');

// ── Admin check ───────────────────────────────────────────────────────────────
export const isAdminUser = async (uid) => {
  const snap = await getDoc(doc(db, 'admins', uid));
  return snap.exists();
};

// Re-export helpers for admin queries
export { where, orderBy, limit, serverTimestamp, onSnapshot, collection, doc, query };
