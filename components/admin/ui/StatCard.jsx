"use client";

import { motion } from "framer-motion";
import { fmtNumber } from "@/lib/admin/format";

/* KPI card with optional sparkline + trend delta. */
export default function StatCard({ label, value, delta, suffix = "", icon, spark, index = 0 }) {
  const positive = typeof delta === "number" ? delta >= 0 : null;
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="admin-panel relative overflow-hidden p-5"
    >
      <div className="flex items-start justify-between">
        <p className="font-sans text-[0.68rem] uppercase tracking-[0.14em] text-muted">{label}</p>
        {icon && <span className="text-gold/70">{icon}</span>}
      </div>
      <div className="mt-3 flex items-end gap-2">
        <span className="font-serif text-3xl font-light leading-none text-espresso">
          {typeof value === "number" ? fmtNumber(value) : value}
          {suffix}
        </span>
        {positive !== null && (
          <span className={`mb-0.5 font-sans text-xs font-medium ${positive ? "text-emerald-600" : "text-rose"}`}>
            {positive ? "▲" : "▼"} {Math.abs(delta)}%
          </span>
        )}
      </div>

      {spark?.length > 1 && (
        <svg viewBox="0 0 100 28" preserveAspectRatio="none" className="mt-4 h-8 w-full">
          <polyline
            fill="none"
            stroke="#C2A878"
            strokeWidth="1.6"
            points={spark
              .map((v, i) => {
                const max = Math.max(...spark);
                const min = Math.min(...spark);
                const x = (i / (spark.length - 1)) * 100;
                const y = 26 - ((v - min) / (max - min || 1)) * 24;
                return `${x},${y}`;
              })
              .join(" ")}
          />
        </svg>
      )}
    </motion.div>
  );
}
