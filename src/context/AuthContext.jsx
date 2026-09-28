import { useState, useEffect } from 'react';
import { onAuthChange } from '../firebase/auth';
import { isAdminUser } from '../firebase/firestore';

import { AuthContext } from './auth-context';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let version = 0;
    const unsub = onAuthChange(async (firebaseUser) => {
      const currentVersion = ++version;
      setLoading(true);
      setIsAdmin(false);
      setUser(firebaseUser);
      if (firebaseUser) {
        try {
          const adminStatus = await isAdminUser(firebaseUser.uid);
          if (version !== currentVersion) return;
          setIsAdmin(adminStatus);
        } catch {
          if (version !== currentVersion) return;
          setIsAdmin(false);
        }
      } else {
        setIsAdmin(false);
      }
      setLoading(false);
    });
    return () => { version += 1; unsub(); };
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAdmin, loading }}>
      {children}
    </AuthContext.Provider>
  );
}
