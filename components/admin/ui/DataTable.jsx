"use client";

import { motion } from "framer-motion";
import EmptyState from "./EmptyState";

/* Config-driven table.
 * columns: [{ key, header, render?(row), className?, hideOnMobile? }]
 * actions: optional (row) => ReactNode rendered in a trailing cell
 */
export default function DataTable({ columns, rows, actions, onRowClick, empty }) {
  if (!rows?.length) {
    return empty || <EmptyState title="No records" hint="Nothing matches your current filters." />;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b border-clay/40">
            {columns.map((c) => (
              <th key={c.key} className={`admin-th ${c.hideOnMobile ? "hidden md:table-cell" : ""} ${c.className || ""}`}>
                {c.header}
              </th>
            ))}
            {actions && <th className="admin-th text-right">Actions</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <motion.tr
              key={row.id || i}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: Math.min(i * 0.02, 0.2) }}
              onClick={onRowClick ? () => onRowClick(row) : undefined}
              className={`border-b border-clay/25 transition-colors hover:bg-bone/70 ${onRowClick ? "cursor-pointer" : ""}`}
            >
              {columns.map((c) => (
                <td key={c.key} className={`admin-td ${c.hideOnMobile ? "hidden md:table-cell" : ""} ${c.className || ""}`}>
                  {c.render ? c.render(row) : row[c.key] ?? "—"}
                </td>
              ))}
              {actions && (
                <td className="admin-td text-right" onClick={(e) => e.stopPropagation()}>
                  <div className="flex justify-end gap-1.5">{actions(row)}</div>
                </td>
              )}
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
