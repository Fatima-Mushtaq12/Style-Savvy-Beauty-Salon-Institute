import { repo } from "@/lib/server/repo";
import { requireAuth, unauthorized } from "@/lib/server/auth";

export const dynamic = "force-dynamic";

export async function GET(request) {
  if (!(await requireAuth(request))) return unauthorized();

  const r = repo();
  const [appointments, customers, gallery, services, metricsArr] = await Promise.all([
    r.list("appointments"),
    r.list("customers"),
    r.list("gallery"),
    r.list("services"),
    r.list("metrics"),
  ]);
  const metrics = metricsArr[0] || {};
  const today = new Date().toISOString().slice(0, 10);

  const upcoming = appointments
    .filter((a) => a.date >= today && ["pending", "approved"].includes(a.status))
    .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));

  const popular = (metrics.popularServices || []).slice(0, 5);

  const summary = {
    totalVisitors: metrics.totalVisitors || 0,
    totalAppointments: appointments.length,
    upcomingAppointments: upcoming.length,
    newCustomers: customers.filter((c) => !c.returning).length,
    returningCustomers: customers.filter((c) => c.returning).length,
    galleryCount: gallery.length,
    servicesCount: services.length,
    whatsappClicks: metrics.whatsappClicks || 0,
    formSubmissions: metrics.formSubmissions || 0,
    popularServices: popular,
    upcoming: upcoming.slice(0, 6),
    visitorTrend: (metrics.dailyVisitors || []).slice(-14),
  };

  return Response.json({ data: summary });
}
