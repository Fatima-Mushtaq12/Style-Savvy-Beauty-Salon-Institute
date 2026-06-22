"use client";

/* Minimal line-icon set for the admin nav (1.5px stroke, currentColor). */
const P = {
  dashboard: "M4 13h7V4H4v9zm0 7h7v-5H4v5zm9 0h7v-9h-7v9zm0-16v5h7V4h-7z",
  calendar: "M7 3v3M17 3v3M4 8h16M5 6h14a1 1 0 011 1v12a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1z",
  users: "M16 18v-1a4 4 0 00-8 0v1M12 11a3 3 0 100-6 3 3 0 000 6zM2 19v-1a4 4 0 013-3.87M22 19v-1a4 4 0 00-3-3.87",
  sparkle: "M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8L12 3z",
  image: "M4 5h16v14H4zM4 15l4-4 4 4 3-3 5 5M9 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z",
  play: "M5 4h14a1 1 0 011 1v14a1 1 0 01-1 1H5a1 1 0 01-1-1V5a1 1 0 011-1zM10 9l5 3-5 3V9z",
  quote: "M7 7h4v6a4 4 0 01-4 4M13 7h4v6a4 4 0 01-4 4",
  team: "M9 11a3 3 0 100-6 3 3 0 000 6zM3 20v-1a5 5 0 0110 0v1M16 11a3 3 0 100-6M21 20v-1a5 5 0 00-4-4.9",
  tag: "M3 12l9-9 9 9-9 9-9-9zM12 7h.01",
  chart: "M4 19h16M7 16V9M12 16V5M17 16v-4",
  settings: "M12 9a3 3 0 100 6 3 3 0 000-6zM4 12a8 8 0 01.2-1.8L2.5 8.9l2-3.5 2 .9a8 8 0 011.6-.9l.3-2.2h4l.3 2.2c.6.2 1.1.5 1.6.9l2-.9 2 3.5-1.7 1.3c.1.6.2 1.2.2 1.8s-.1 1.2-.2 1.8l1.7 1.3-2 3.5-2-.9c-.5.4-1 .7-1.6.9l-.3 2.2h-4l-.3-2.2a8 8 0 01-1.6-.9l-2 .9-2-3.5 1.7-1.3A8 8 0 014 12z",
  logout: "M16 17l5-5-5-5M21 12H9M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4",
  search: "M11 19a8 8 0 100-16 8 8 0 000 16zM21 21l-4.3-4.3",
  bell: "M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 01-3.4 0",
};

export default function Icon({ name, className = "h-5 w-5" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d={P[name] || P.dashboard} />
    </svg>
  );
}
