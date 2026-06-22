/* Firebase Admin SDK init (server-only).
 * Returns null when credentials are absent — the app then runs in DEMO mode.
 * Set these in .env.local (see .env.example / FIREBASE_SETUP.md):
 *   FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, FIREBASE_PRIVATE_KEY
 *   FIREBASE_STORAGE_BUCKET (optional, for image uploads)
 */
import "server-only";

let cached = globalThis.__fbAdmin || null;

export function getAdmin() {
  if (cached !== null) return cached;

  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  let privateKey = process.env.FIREBASE_PRIVATE_KEY;

  if (!projectId || !clientEmail || !privateKey) {
    cached = false; // demo mode
    globalThis.__fbAdmin = cached;
    return cached;
  }

  // Support escaped newlines from single-line env vars
  privateKey = privateKey.replace(/\\n/g, "\n");

  // Lazy require so demo mode never loads the SDK
  const admin = require("firebase-admin");
  if (!admin.apps.length) {
    admin.initializeApp({
      credential: admin.credential.cert({ projectId, clientEmail, privateKey }),
      storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
    });
  }
  cached = {
    db: admin.firestore(),
    auth: admin.auth(),
    storage: admin.storage(),
    bucket: process.env.FIREBASE_STORAGE_BUCKET ? admin.storage().bucket() : null,
  };
  globalThis.__fbAdmin = cached;
  return cached;
}

export function isLive() {
  return getAdmin() !== false;
}
