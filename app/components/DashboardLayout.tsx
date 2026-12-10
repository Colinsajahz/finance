
"use client";

import { useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

type DashboardLayoutProps = {
  children: React.ReactNode;
};

export default function DashboardLayout({
  children,
}: DashboardLayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <main className="flex min-h-screen bg-gray-50">

      {/* Desktop Sidebar */}
      <div className="hidden md:block sticky top-0 h-screen self-start shrink-0">
        <Sidebar />
      </div>

      {/* Mobile Sidebar */}
      {mobileOpen && (
        <>
          <div
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
          />

          <div className="fixed inset-y-0 left-0 z-50 md:hidden">
            <Sidebar />
          </div>
        </>
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0">
        <Navbar onMenuClick={() => setMobileOpen(true)} />

        <div className="p-4 sm:p-6 lg:p-8 min-w-0">
          {children}
        </div>
      </div>

    </main>
  );
}
