"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const C = {
  champagne: "#C2A878",
  gold: "#A8895C",
  clay: "#C9B7A6",
  rose: "#B98A7E",
  espresso: "#2B2320",
  blush: "#E9D4CC",
  oat: "#E7DDD1",
};
const SERIES = [C.gold, C.rose, C.clay, C.champagne, C.blush, C.espresso];

const axis = { stroke: "#9A8A7C", fontSize: 11, fontFamily: "var(--font-sans)" };
const tooltipStyle = {
  contentStyle: {
    background: "#FBF8F4",
    border: "1px solid #C9B7A6",
    borderRadius: 8,
    fontSize: 12,
    fontFamily: "var(--font-sans)",
    color: "#2B2320",
  },
  cursor: { fill: "rgba(201,183,166,0.15)" },
};

const short = (s) => (typeof s === "string" && s.length > 9 ? s.slice(5) : s);

export function TrendArea({ data, xKey = "date", yKey = "visitors", height = 260, color = C.gold }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
        <defs>
          <linearGradient id={`g-${yKey}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.35} />
            <stop offset="100%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#E7DDD1" vertical={false} />
        <XAxis dataKey={xKey} tick={axis} tickFormatter={short} tickLine={false} axisLine={false} minTickGap={24} />
        <YAxis tick={axis} tickLine={false} axisLine={false} width={42} />
        <Tooltip {...tooltipStyle} />
        <Area type="monotone" dataKey={yKey} stroke={color} strokeWidth={2} fill={`url(#g-${yKey})`} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function RankBars({ data, xKey = "name", yKey = "bookings", height = 280 }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} layout="vertical" margin={{ top: 4, right: 16, left: 8, bottom: 4 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#E7DDD1" horizontal={false} />
        <XAxis type="number" tick={axis} tickLine={false} axisLine={false} />
        <YAxis type="category" dataKey={xKey} tick={axis} tickLine={false} axisLine={false} width={110} />
        <Tooltip {...tooltipStyle} />
        <Bar dataKey={yKey} radius={[0, 4, 4, 0]} barSize={16}>
          {data.map((_, i) => (
            <Cell key={i} fill={SERIES[i % SERIES.length]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

export function GrowthBars({ data, height = 280 }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#E7DDD1" vertical={false} />
        <XAxis dataKey="month" tick={axis} tickLine={false} axisLine={false} />
        <YAxis tick={axis} tickLine={false} axisLine={false} width={42} />
        <Tooltip {...tooltipStyle} />
        <Legend wrapperStyle={{ fontSize: 11, fontFamily: "var(--font-sans)" }} />
        <Bar dataKey="new" name="New" stackId="a" fill={C.gold} radius={[0, 0, 0, 0]} barSize={26} />
        <Bar dataKey="returning" name="Returning" stackId="a" fill={C.clay} radius={[4, 4, 0, 0]} barSize={26} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function SplitDonut({ data, nameKey = "name", valueKey = "bookings", height = 280 }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <PieChart>
        <Tooltip {...tooltipStyle} />
        <Pie data={data} dataKey={valueKey} nameKey={nameKey} innerRadius={58} outerRadius={92} paddingAngle={2} stroke="none">
          {data.map((_, i) => (
            <Cell key={i} fill={SERIES[i % SERIES.length]} />
          ))}
        </Pie>
        <Legend wrapperStyle={{ fontSize: 11, fontFamily: "var(--font-sans)" }} />
      </PieChart>
    </ResponsiveContainer>
  );
}

/* Conversion funnel — graduated horizontal bars. */
export function Funnel({ data }) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <div className="space-y-3 py-2">
      {data.map((d, i) => {
        const pct = (d.value / max) * 100;
        const conv = i === 0 ? 100 : Math.round((d.value / data[0].value) * 100);
        return (
          <div key={d.stage}>
            <div className="mb-1 flex items-baseline justify-between font-sans text-xs">
              <span className="text-espresso">{d.stage}</span>
              <span className="text-muted">
                {d.value.toLocaleString()} · {conv}%
              </span>
            </div>
            <div className="h-7 w-full overflow-hidden rounded-md bg-oat">
              <div
                className="h-full rounded-md transition-all"
                style={{ width: `${pct}%`, background: SERIES[i % SERIES.length] }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
