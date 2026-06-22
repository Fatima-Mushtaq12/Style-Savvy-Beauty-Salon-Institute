/* Repository — a single CRUD interface over either Firestore (live) or an
 * in-memory seeded store (demo). Every API route uses this; nothing else needs
 * to know which backend is active.
 */
import "server-only";
import { getAdmin } from "./firebaseAdmin";
import { buildSeed } from "./seed";

export const COLLECTIONS = [
  "services",
  "gallery",
  "videos",
  "team",
  "testimonials",
  "promotions",
  "customers",
  "appointments",
  "settings",
  "metrics",
];

/* ----------------------------- DEMO STORE ------------------------------ */
function demoStore() {
  if (!globalThis.__demoStore) {
    globalThis.__demoStore = buildSeed();
  }
  return globalThis.__demoStore;
}

const uid = (prefix = "id") =>
  `${prefix}-${Math.random().toString(36).slice(2, 8)}${Date.now().toString(36).slice(-4)}`;

const demo = {
  async list(col) {
    const rows = [...(demoStore()[col] || [])];
    return rows.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  },
  async get(col, id) {
    return (demoStore()[col] || []).find((r) => r.id === id) || null;
  },
  async create(col, data) {
    const row = { id: data.id || uid(col.slice(0, 4)), createdAt: new Date().toISOString(), ...data };
    demoStore()[col] = [row, ...(demoStore()[col] || [])];
    return row;
  },
  async update(col, id, patch) {
    const rows = demoStore()[col] || [];
    const i = rows.findIndex((r) => r.id === id);
    if (i === -1) return null;
    rows[i] = { ...rows[i], ...patch, id };
    return rows[i];
  },
  async remove(col, id) {
    demoStore()[col] = (demoStore()[col] || []).filter((r) => r.id !== id);
    return { id };
  },
};

/* --------------------------- FIRESTORE STORE --------------------------- */
function fire(db) {
  return {
    async list(col) {
      const snap = await db.collection(col).get();
      const rows = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      return rows.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    },
    async get(col, id) {
      const doc = await db.collection(col).doc(id).get();
      return doc.exists ? { id: doc.id, ...doc.data() } : null;
    },
    async create(col, data) {
      const ref = data.id ? db.collection(col).doc(data.id) : db.collection(col).doc();
      const row = { createdAt: new Date().toISOString(), ...data, id: ref.id };
      await ref.set(row, { merge: true });
      return row;
    },
    async update(col, id, patch) {
      const ref = db.collection(col).doc(id);
      await ref.set({ ...patch }, { merge: true });
      const doc = await ref.get();
      return { id, ...doc.data() };
    },
    async remove(col, id) {
      await db.collection(col).doc(id).delete();
      return { id };
    },
  };
}

export function repo() {
  const admin = getAdmin();
  return admin === false ? demo : fire(admin.db);
}

export function isDemo() {
  return getAdmin() === false;
}
