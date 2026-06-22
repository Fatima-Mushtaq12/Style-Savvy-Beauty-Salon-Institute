/* Server-side auth guard for API routes.
 * LIVE mode: verifies the Firebase ID token from the Authorization: Bearer header.
 * DEMO mode: accepts requests carrying the demo session cookie/header so the
 *            panel is fully usable without a Firebase project.
 */
import "server-only";
import { getAdmin } from "./firebaseAdmin";

export async function requireAuth(request) {
  const admin = getAdmin();

  // DEMO mode — no real auth backend; allow the demo session through.
  if (admin === false) {
    const cookie = request.headers.get("cookie") || "";
    const ok = cookie.includes("ml_demo_admin=1") || request.headers.get("x-demo-admin") === "1";
    return ok ? { uid: "demo-admin", demo: true } : null;
  }

  // LIVE mode — verify Firebase ID token.
  const header = request.headers.get("authorization") || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) return null;
  try {
    const decoded = await admin.auth.verifyIdToken(token);
    return { uid: decoded.uid, email: decoded.email, demo: false };
  } catch {
    return null;
  }
}

export function unauthorized() {
  return new Response(JSON.stringify({ error: "Unauthorized" }), {
    status: 401,
    headers: { "content-type": "application/json" },
  });
}
