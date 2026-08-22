import { initializeApp } from 'firebase/app';
import { getAnalytics, isSupported } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY ?? "AIzaSyB4e4pAtJ1VVBcLn2Iha8PM2v8X70Ama-E",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN ?? "chartme-96e5c.firebaseapp.com",
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL ?? "https://chartme-96e5c-default-rtdb.firebaseio.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID ?? "chartme-96e5c",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET ?? "chartme-96e5c.appspot.com",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID ?? "166078654051",
  appId: import.meta.env.VITE_FIREBASE_APP_ID ?? "1:166078654051:web:2428da1380a5d284dafa56",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID ?? "G-7KRTQPJGZL",
};

export const app = initializeApp(firebaseConfig);

// Analytics — only initialise in browser environments that support it
export let analytics = null;
isSupported().then((yes) => {
  if (yes) analytics = getAnalytics(app);
});

export default app;
