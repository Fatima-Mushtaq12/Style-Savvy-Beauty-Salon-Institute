import { repo, COLLECTIONS } from "@/lib/server/repo";
import { requireAuth, unauthorized } from "@/lib/server/auth";

export const dynamic = "force-dynamic";

const valid = (r) => COLLECTIONS.includes(r);

export async function GET(request, { params }) {
  const { resource, id } = params;
  if (!valid(resource)) return unauthorized();
  if (!(await requireAuth(request))) return unauthorized();
  const row = await repo().get(resource, id);
  if (!row) return Response.json({ error: "Not found" }, { status: 404 });
  return Response.json({ data: row });
}

export async function PATCH(request, { params }) {
  const { resource, id } = params;
  if (!valid(resource)) return unauthorized();
  if (!(await requireAuth(request))) return unauthorized();
  const patch = await request.json();
  const row = await repo().update(resource, id, patch);
  if (!row) return Response.json({ error: "Not found" }, { status: 404 });
  return Response.json({ data: row });
}

export async function DELETE(request, { params }) {
  const { resource, id } = params;
  if (!valid(resource)) return unauthorized();
  if (!(await requireAuth(request))) return unauthorized();
  const res = await repo().remove(resource, id);
  return Response.json({ data: res });
}
