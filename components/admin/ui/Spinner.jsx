"use client";

export default function Spinner({ label = "Loading", className = "" }) {
  return (
    <div className={`flex items-center justify-center gap-3 py-16 text-muted ${className}`}>
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-clay border-t-gold" />
      <span className="font-sans text-sm">{label}…</span>
    </div>
  );
}
