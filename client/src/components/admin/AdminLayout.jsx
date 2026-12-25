import { useState } from "react";
import { Outlet } from "react-router-dom";
import { FaBars } from "react-icons/fa";
import { useSelector } from "react-redux";

import AdminSidebar from "./AdminSidebar";
import AdminNotifications from "./AdminNotifications";

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const user = useSelector((state) => state.auth.user);

  return (
    <div className="min-h-screen bg-[#080808] text-white lg:flex">
      <AdminSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="min-w-0 flex-1">
        {/* TOP HEADER */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-white/10 bg-[#080808]/95 px-5 backdrop-blur-xl sm:px-8">
          {/* LEFT SECTION */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl border border-white/10 p-3 text-white/70 transition hover:border-[#FF8A00] hover:text-[#FF8A00] lg:hidden"
              aria-label="Open navigation"
            >
              <FaBars />
            </button>

            <div>
              <p className="text-xs text-white/35">FITNESS FACTORY / ADMIN</p>

              <p className="mt-1 text-sm font-semibold">Management Portal</p>
            </div>
          </div>

          {/* RIGHT SECTION */}
          <div className="flex items-center gap-4 sm:gap-6">
            {/* NOTIFICATIONS */}
            <AdminNotifications />

            {/* ADMIN PROFILE */}
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FF8A00]/10 font-bold text-[#FF8A00]">
                {user?.fullName?.charAt(0)?.toUpperCase() || "A"}
              </div>

              <div className="hidden sm:block">
                <p className="text-sm font-semibold">
                  {user?.fullName || "Administrator"}
                </p>

                <p className="text-xs text-white/40">Administrator</p>
              </div>
            </div>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <main className="min-w-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
