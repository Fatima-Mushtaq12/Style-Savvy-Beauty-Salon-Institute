"use client";

import Icon from "../icons";

/* Search + filters + primary action row that sits atop each module table. */
export default function Toolbar({ search, onSearch, filters = [], action }) {
  return (
    <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-1 flex-wrap items-center gap-3">
        {onSearch && (
          <div className="relative min-w-[200px] flex-1 sm:max-w-xs">
            <Icon name="search" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              value={search}
              onChange={(e) => onSearch(e.target.value)}
              placeholder="Search…"
              className="admin-input pl-9"
            />
          </div>
        )}
        {filters.map((f) => (
          <select key={f.key} value={f.value} onChange={(e) => f.onChange(e.target.value)} className="admin-input w-auto appearance-none">
            {f.options.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        ))}
        {filters.some((f) => f.type === "date") &&
          null}
      </div>
      {action}
    </div>
  );
}
