/* Small formatting + data helpers for the admin UI. */

export const fmtNumber = (n) => new Intl.NumberFormat("en-US").format(n || 0);

export const fmtDate = (d) => {
  if (!d) return "—";
  const date = new Date(d);
  if (Number.isNaN(date.getTime())) return d;
  return date.toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" });
};

export const fmtDateTime = (d) => {
  if (!d) return "—";
  const date = new Date(d);
  if (Number.isNaN(date.getTime())) return d;
  return date.toLocaleString("en-US", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
};

export const initials = (name = "") =>
  name
    .split(" ")
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

/* Status → palette token mapping for appointment pills. */
export const STATUS_META = {
  pending: { label: "Pending", cls: "bg-champagne/15 text-gold border-champagne/40" },
  approved: { label: "Approved", cls: "bg-emerald-500/10 text-emerald-700 border-emerald-600/30" },
  completed: { label: "Completed", cls: "bg-espresso/10 text-espresso border-espresso/25" },
  cancelled: { label: "Cancelled", cls: "bg-rose/15 text-rose border-rose/40" },
  rejected: { label: "Rejected", cls: "bg-rose/15 text-rose border-rose/40" },
};
