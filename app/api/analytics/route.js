import { repo } from "@/lib/server/repo";
import { requireAuth, unauthorized } from "@/lib/server/auth";

export const dynamic = "force-dynamic";

export async function GET(request) {
  if (!(await requireAuth(request))) return unauthorized();
  const metrics = (await repo().list("metrics"))[0] || {};
  return Response.json({
    data: {
      dailyVisitors: metrics.dailyVisitors || [],
      monthlyVisitors: metrics.monthlyVisitors || [],
      appointmentTrends: metrics.appointmentTrends || [],
      popularServices: metrics.popularServices || [],
      customerGrowth: metrics.customerGrowth || [],
      funnel: metrics.funnel || [],
      whatsappClicks: metrics.whatsappClicks || 0,
      formSubmissions: metrics.formSubmissions || 0,
      totalVisitors: metrics.totalVisitors || 0,
    },
  });
}
