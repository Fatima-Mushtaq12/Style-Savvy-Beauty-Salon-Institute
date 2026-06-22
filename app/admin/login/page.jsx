"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useAuth } from "@/lib/admin/AuthProvider";

export default function LoginPage() {
  const { signIn, demo, user } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState(demo ? "demo@maisonlevre.com" : "");
  const [password, setPassword] = useState(demo ? "demo" : "");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const destOf = () => {
    if (typeof window === "undefined") return "/admin";
    return new URLSearchParams(window.location.search).get("from") || "/admin";
  };
  useEffect(() => {
    if (user) router.replace(destOf());
  }, [user, router]);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      await signIn(email, password);
      router.replace(destOf());
    } catch (err) {
      setError(err?.message?.includes("auth/") ? "Invalid email or password." : err.message || "Sign-in failed.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Brand side */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-noir p-12 lg:flex">
        <div className="absolute inset-0 opacity-20" style={{ background: "radial-gradient(120% 80% at 30% 20%, #C2A878 0%, transparent 60%)" }} />
        <p className="relative font-serif text-2xl font-light text-bone">Maison Lèvre</p>
        <div className="relative">
          <span className="block h-px w-16 bg-champagne" />
          <h2 className="mt-6 max-w-sm font-serif text-4xl font-light leading-tight text-bone">
            The atelier, beautifully managed.
          </h2>
          <p className="mt-4 max-w-sm font-sans text-sm text-bone/55">
            Appointments, clients, portfolio and growth — one elegant suite.
          </p>
        </div>
        <p className="relative font-sans text-[0.62rem] uppercase tracking-[0.18em] text-bone/30">Private · Secure · Staff only</p>
      </div>

      {/* Form side */}
      <div className="flex items-center justify-center px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-sm"
        >
          <p className="font-sans text-[0.7rem] uppercase tracking-[0.18em] text-gold">Management Suite</p>
          <h1 className="mt-3 font-serif text-3xl font-light text-espresso">Welcome back</h1>
          <p className="mt-2 font-sans text-sm text-muted">Sign in to manage your salon.</p>

          {demo && (
            <div className="mt-6 rounded-md border border-champagne/50 bg-champagne/10 px-4 py-3 font-sans text-xs text-gold">
              <strong className="font-medium">Demo mode.</strong> No Firebase configured — sign in with the
              pre-filled credentials to explore. Add credentials in <code>.env.local</code> to go live.
            </div>
          )}

          <form onSubmit={submit} className="mt-7 space-y-5">
            <label className="block">
              <span className="admin-label">Email</span>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="admin-input" placeholder="you@salon.com" />
            </label>
            <label className="block">
              <span className="admin-label">Password</span>
              <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="admin-input" placeholder="••••••••" />
            </label>

            {error && <p className="font-sans text-sm text-rose">{error}</p>}

            <button type="submit" disabled={busy} className="admin-btn admin-btn-primary w-full py-3 disabled:opacity-60">
              {busy ? "Signing in…" : "Sign in"}
            </button>
          </form>

          <a href="/" className="mt-8 inline-block font-sans text-xs uppercase tracking-[0.14em] text-muted hover:text-espresso">
            ← Back to website
          </a>
        </motion.div>
      </div>
    </div>
  );
}
