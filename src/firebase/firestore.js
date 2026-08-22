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
export const getPublishedArticles = (limitCount = 10) =>
  getCollection('articles', [
    where('status', '==', 'published'),
    orderBy('publishedAt', 'desc'),
    limit(limitCount),
  ]);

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
