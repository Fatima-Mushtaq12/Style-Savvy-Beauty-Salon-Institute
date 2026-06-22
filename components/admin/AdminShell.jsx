"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function AdminShell({ children }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  // The login screen renders without the dashboard chrome.
  if (pathname === "/admin/login") {
    return <div className="min-h-screen bg-bone">{children}</div>;
  }

  return (
    <div className="flex min-h-screen bg-bg-alt">
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar onMenu={() => setMobileOpen(true)} />
        <main className="flex-1 px-4 py-6 md:px-7 md:py-8">{children}</main>
      </div>
    </div>
  );
}
