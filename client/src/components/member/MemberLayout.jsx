
import { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  FaBars,
  FaBell,
  FaRightFromBracket,
} from "react-icons/fa6";

import MemberSidebar from "./MemberSidebar";
import { logoutUser } from "../../features/auth/authApi";

export default function MemberLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const user = useSelector((state) => state.auth.user);

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-[#080808] text-white">
      <MemberSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="min-h-screen lg:pl-72">
        {/* Header */}
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-white/10 bg-[#080808]/90 px-4 backdrop-blur-xl sm:px-7 lg:px-10">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg border border-white/10 p-2.5 text-white hover:border-energy hover:text-energy lg:hidden"
              aria-label="Open navigation menu"
            >
              <FaBars />
            </button>

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[2px] text-white/40">
                Fitness Factory
              </p>
              <h1 className="text-sm font-bold sm:text-base">
                Member Dashboard
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            <button
              type="button"
              aria-label="Notifications"
              className="relative rounded-full border border-white/10 p-3 text-white/60 transition hover:text-cyan"
            >
              <FaBell size={15} />
            </button>

            <div className="hidden text-right sm:block">
              <p className="text-sm font-bold">
                {user?.fullName || "Member"}
              </p>
              <p className="text-[10px] uppercase tracking-wider text-energy">
                Member Account
              </p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-energy/30 bg-energy/10 font-bold text-energy">
              {user?.fullName?.charAt(0)?.toUpperCase() || "M"}
            </div>

            <button
              type="button"
              onClick={handleLogout}
              title="Logout"
              aria-label="Logout"
              className="rounded-lg border border-white/10 p-3 text-white/50 transition hover:border-red-500/30 hover:text-red-400"
            >
              <FaRightFromBracket size={15} />
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="mx-auto w-full max-w-[1600px] p-5 sm:p-7 lg:p-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
