import { getAdmin } from "@/lib/server/firebaseAdmin";
import { requireAuth } from "@/lib/server/auth";

export const dynamic = "force-dynamic";

const COOKIE_OPTS = "Path=/; Max-Age=86400; SameSite=Lax";

/* GET — report which auth mode the server is in (used by the login screen). */
export async function GET() {
  return Response.json({ demo: getAdmin() === false });
}

/* POST — establish an admin session cookie (used by middleware for redirects).
 * DEMO: no real credentials; any sign-in establishes the demo session.
 * LIVE: the client must present a valid Firebase ID token (verified here). */
export async function POST(request) {
  const demo = getAdmin() === false;
  if (demo) {
    return new Response(JSON.stringify({ ok: true, demo: true }), {
      status: 200,
      headers: {
        "content-type": "application/json",
        "Set-Cookie": `ml_demo_admin=1; ${COOKIE_OPTS}`,
      },
    });
  }
  const session = await requireAuth(request);
  if (!session) {
    return new Response(JSON.stringify({ error: "Invalid token" }), { status: 401 });
  }
  return new Response(JSON.stringify({ ok: true, demo: false }), {
    status: 200,
    headers: {
      "content-type": "application/json",
      "Set-Cookie": `ml_admin=1; ${COOKIE_OPTS}`,
    },
  });
}

/* DELETE — sign out (clear cookies). */
export async function DELETE() {
  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: {
      "content-type": "application/json",
      "Set-Cookie": `ml_demo_admin=; Path=/; Max-Age=0, ml_admin=; Path=/; Max-Age=0`,
    },
  });
}
