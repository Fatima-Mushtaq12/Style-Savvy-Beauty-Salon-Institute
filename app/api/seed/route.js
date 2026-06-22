import { getAdmin } from "@/lib/server/firebaseAdmin";
import { buildSeed } from "@/lib/server/seed";
import { requireAuth, unauthorized } from "@/lib/server/auth";

export const dynamic = "force-dynamic";

/* POST /api/seed — imports starter content into Firestore (live mode only).
 * Idempotent per collection: skips any collection that already has documents,
 * so it never clobbers data you've edited.
 */
export async function POST(request) {
  if (!(await requireAuth(request))) return unauthorized();
  const admin = getAdmin();
  if (admin === false) {
    return Response.json({ error: "Demo mode is already seeded." }, { status: 400 });
  }

  const seed = buildSeed();
  const report = {};
  for (const [collection, rows] of Object.entries(seed)) {
    const col = admin.db.collection(collection);
    const existing = await col.limit(1).get();
    if (!existing.empty) {
      report[collection] = "skipped (not empty)";
      continue;
    }
    const batch = admin.db.batch();
    rows.forEach((row) => batch.set(col.doc(row.id), row));
    await batch.commit();
    report[collection] = `seeded ${rows.length}`;
  }
  return Response.json({ data: report });
}
