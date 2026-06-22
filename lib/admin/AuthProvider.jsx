"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { firebaseConfigured, clientAuth } from "@/lib/firebase/client";
import { setTokenProvider } from "./api";

const AuthCtx = createContext(null);
export const useAuth = () => useContext(AuthCtx);

export function AuthProvider({ children }) {
  const router = useRouter();
  const demo = !firebaseConfigured;
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Wire the API token provider (live mode → real ID token).
  useEffect(() => {
    if (demo) {
      setTokenProvider(async () => null);
      // In demo, "session" presence is tracked via cookie; assume signed in if cookie set.
      setUser(document.cookie.includes("ml_demo_admin=1") ? { email: "demo@maisonlevre.com", demo: true } : null);
      setLoading(false);
      return;
    }
    const auth = clientAuth();
    setTokenProvider(async () => (auth?.currentUser ? auth.currentUser.getIdToken() : null));
    const unsub = auth.onAuthStateChanged((u) => {
      setUser(u ? { email: u.email, uid: u.uid, demo: false } : null);
      setLoading(false);
    });
    return () => unsub && unsub();
  }, [demo]);

  const signIn = useCallback(
    async (email, password) => {
      if (demo) {
        await fetch("/api/auth/session", { method: "POST", credentials: "same-origin" });
        setUser({ email: email || "demo@maisonlevre.com", demo: true });
        return;
      }
      const { signInWithEmailAndPassword } = await import("firebase/auth");
      const auth = clientAuth();
      const cred = await signInWithEmailAndPassword(auth, email, password);
      const token = await cred.user.getIdToken();
      await fetch("/api/auth/session", {
        method: "POST",
        headers: { authorization: `Bearer ${token}` },
        credentials: "same-origin",
      });
      setUser({ email: cred.user.email, uid: cred.user.uid, demo: false });
    },
    [demo]
  );

  const signOut = useCallback(async () => {
    await fetch("/api/auth/session", { method: "DELETE", credentials: "same-origin" });
    if (!demo) {
      const { signOut: fbSignOut } = await import("firebase/auth");
      await fbSignOut(clientAuth());
    }
    setUser(null);
    router.replace("/admin/login");
  }, [demo, router]);

  const value = useMemo(() => ({ user, loading, demo, signIn, signOut }), [user, loading, demo, signIn, signOut]);
  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}
