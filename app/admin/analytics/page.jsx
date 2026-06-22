"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/admin/api";
import Panel from "@/components/admin/ui/Panel";
import StatCard from "@/components/admin/ui/StatCard";
import Spinner from "@/components/admin/ui/Spinner";
import { TrendArea, RankBars, GrowthBars, SplitDonut, Funnel } from "@/components/admin/charts/Charts";

export default function AnalyticsPage() {
  const [d, setD] = useState(null);

  useEffect(() => {
    api.analytics().then(setD).catch(() => setD(false));
  }, []);

  if (d === false) return <p className="font-sans text-sm text-rose">Couldn’t load analytics.</p>;
  if (!d) return <Spinner label="Crunching numbers" />;

  const conversion = d.funnel?.length ? Math.round((d.funnel.at(-1).value / d.funnel[0].value) * 100) : 0;
  const totalReturning = d.customerGrowth?.reduce((a, m) => a + (m.returning || 0), 0) || 0;

  return (
    <div className="space-y-6">
      {/* Headline KPIs */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard index={0} label="Total Visitors" value={d.totalVisitors} delta={12} spark={d.dailyVisitors?.slice(-14).map((x) => x.visitors)} />
        <StatCard index={1} label="WhatsApp Clicks" value={d.whatsappClicks} delta={17} />
        <StatCard index={2} label="Form Submissions" value={d.formSubmissions} delta={9} />
        <StatCard index={3} label="Conversion Rate" value={conversion} suffix="%" delta={4} />
      </div>

      {/* Visitor trends */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <Panel title="Daily visitors" subtitle="Last 30 days" className="xl:col-span-2">
          <TrendArea data={d.dailyVisitors} xKey="date" yKey="visitors" height={280} />
        </Panel>
        <Panel title="Monthly visitors">
          <TrendArea data={d.monthlyVisitors} xKey="month" yKey="visitors" height={280} color="#B98A7E" />
        </Panel>
      </div>

      {/* Appointments + services */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <Panel title="Appointment trends" subtitle="Bookings per day" className="xl:col-span-2">
          <TrendArea data={d.appointmentTrends} xKey="date" yKey="appointments" height={260} color="#A8895C" />
        </Panel>
        <Panel title="Popular services" subtitle="Share of bookings">
          <SplitDonut data={d.popularServices?.slice(0, 5)} nameKey="name" valueKey="bookings" height={260} />
        </Panel>
      </div>

      {/* Growth + funnel */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <Panel title="Customer growth" subtitle={`${totalReturning} returning this period`} className="xl:col-span-2">
          <GrowthBars data={d.customerGrowth} height={280} />
        </Panel>
        <Panel title="Conversion funnel" subtitle="Visit → booking">
          <Funnel data={d.funnel} />
        </Panel>
      </div>

      {/* Service ranking */}
      <Panel title="Service performance" subtitle="Bookings by service">
        <RankBars data={d.popularServices} xKey="name" yKey="bookings" height={300} />
      </Panel>
    </div>
  );
}
