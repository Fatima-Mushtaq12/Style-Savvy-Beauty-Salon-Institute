import { repo, COLLECTIONS } from "@/lib/server/repo";
import { requireAuth, unauthorized } from "@/lib/server/auth";

export const dynamic = "force-dynamic";

function valid(resource) {
  return COLLECTIONS.includes(resource);
}

function applyFilters(rows, sp) {
  let out = rows;
  const q = (sp.get("search") || "").trim().toLowerCase();
  if (q) {
    out = out.filter((r) =>
      Object.values(r).some((v) => typeof v === "string" && v.toLowerCase().includes(q))
    );
  }
  const status = sp.get("status");
  if (status && status !== "all") out = out.filter((r) => r.status === status);

  const service = sp.get("service");
  if (service && service !== "all") out = out.filter((r) => r.service === service);

  const date = sp.get("date");
  if (date) out = out.filter((r) => r.date === date);

  const from = sp.get("from");
  const to = sp.get("to");
  if (from) out = out.filter((r) => !r.date || r.date >= from);
  if (to) out = out.filter((r) => !r.date || r.date <= to);

  return out;
}

export async function GET(request, { params }) {
  const { resource } = params;
  if (!valid(resource)) return unauthorized();
  if (!(await requireAuth(request))) return unauthorized();

  const sp = new URL(request.url).searchParams;
  let rows = await repo().list(resource);
  rows = applyFilters(rows, sp);
  return Response.json({ data: rows });
}

export async function POST(request, { params }) {
  const { resource } = params;
  if (!valid(resource)) return unauthorized();
  if (!(await requireAuth(request))) return unauthorized();

  const body = await request.json();
  const row = await repo().create(resource, body);
  return Response.json({ data: row }, { status: 201 });
}
