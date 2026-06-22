import { getAdmin } from "@/lib/server/firebaseAdmin";
import { requireAuth, unauthorized } from "@/lib/server/auth";

export const dynamic = "force-dynamic";

/* Accepts { filename, dataUrl } and returns { url }.
 * LIVE: uploads to Firebase Storage and returns a public URL.
 * DEMO (or no bucket configured): returns the data URL unchanged so previews
 *        work immediately without any storage backend.
 */
export async function POST(request) {
  if (!(await requireAuth(request))) return unauthorized();
  const { filename, dataUrl } = await request.json();
  if (!dataUrl) return Response.json({ error: "Missing image" }, { status: 400 });

  const admin = getAdmin();
  if (!admin || !admin.bucket) {
    return Response.json({ data: { url: dataUrl } });
  }

  try {
    const match = dataUrl.match(/^data:(.+);base64,(.*)$/);
    if (!match) return Response.json({ data: { url: dataUrl } });
    const contentType = match[1];
    const buffer = Buffer.from(match[2], "base64");
    const ext = (contentType.split("/")[1] || "bin").replace("+xml", "");
    const path = `uploads/${Date.now()}-${(filename || "image").replace(/[^\w.-]/g, "_")}.${ext}`;
    const file = admin.bucket.file(path);
    await file.save(buffer, { metadata: { contentType }, public: true });
    const url = `https://storage.googleapis.com/${admin.bucket.name}/${path}`;
    return Response.json({ data: { url } });
  } catch (e) {
    return Response.json({ error: "Upload failed", detail: String(e) }, { status: 500 });
  }
}
