"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { api } from "@/lib/admin/api";
import StatCard from "@/components/admin/ui/StatCard";
import Panel from "@/components/admin/ui/Panel";
import Spinner from "@/components/admin/ui/Spinner";
import Icon from "@/components/admin/icons";
import { TrendArea, RankBars } from "@/components/admin/charts/Charts";
import { STATUS_META, fmtDate } from "@/lib/admin/format";

export default function DashboardPage() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.dashboard().then(setData).catch((e) => setError(e.message));
  }, []);

  if (error) return <p className="font-sans text-sm text-rose">Couldn’t load dashboard: {error}</p>;
  if (!data) return <Spinner label="Loading your salon" />;

  const spark = data.visitorTrend?.map((d) => d.visitors) || [];
  const kpis = [
    { label: "Website Visitors", value: data.totalVisitors, delta: 12, spark, icon: <Icon name="chart" className="h-5 w-5" /> },
    { label: "Total Appointments", value: data.totalAppointments, delta: 8, icon: <Icon name="calendar" className="h-5 w-5" /> },
    { label: "Upcoming", value: data.upcomingAppointments, icon: <Icon name="calendar" className="h-5 w-5" /> },
    { label: "New Customers", value: data.newCustomers, delta: 5, icon: <Icon name="users" className="h-5 w-5" /> },
    { label: "Returning Customers", value: data.returningCustomers, delta: 3, icon: <Icon name="users" className="h-5 w-5" /> },
    { label: "WhatsApp Clicks", value: data.whatsappClicks, delta: 17 },
    { label: "Form Submissions", value: data.formSubmissions, delta: 9 },
    { label: "Gallery Images", value: data.galleryCount, icon: <Icon name="image" className="h-5 w-5" /> },
    { label: "Active Services", value: data.servicesCount, icon: <Icon name="sparkle" className="h-5 w-5" /> },
  ];

  return (
    <div className="space-y-7">
      {/* KPI grid */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-3">
        {kpis.map((k, i) => (
          <StatCard key={k.label} index={i} {...k} />
        ))}
      </div>

      {/* Charts + lists */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <Panel
          title="Visitors"
          subtitle="Last 14 days"
          className="xl:col-span-2"
          action={<Link href="/admin/analytics" className="font-sans text-xs uppercase tracking-[0.12em] text-gold hover:text-espresso">Analytics →</Link>}
        >
          <TrendArea data={data.visitorTrend} xKey="date" yKey="visitors" />
        </Panel>

        <Panel title="Upcoming appointments" subtitle={`${data.upcomingAppointments} scheduled`}>
          {data.upcoming?.length ? (
            <ul className="divide-y divide-clay/30">
              {data.upcoming.map((a) => (
                <li key={a.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="truncate font-sans text-sm font-medium text-espresso">{a.customerName}</p>
                    <p className="truncate font-sans text-xs text-muted">{a.service}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-sans text-xs text-espresso">{fmtDate(a.date)}</p>
                    <p className="font-sans text-xs text-muted">{a.time}</p>
                  </div>
                  <span className={`admin-chip ${STATUS_META[a.status]?.cls}`}>{STATUS_META[a.status]?.label}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="py-6 text-center font-sans text-sm text-muted">No upcoming appointments.</p>
          )}
        </Panel>
      </div>

      <Panel title="Most popular services" subtitle="By bookings">
        <RankBars data={data.popularServices} xKey="name" yKey="bookings" height={240} />
      </Panel>
    </div>
  );
}
