import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

import {
  FaDumbbell,
  FaChartLine,
  FaUsers,
  FaUserClock,
  FaUserCheck,
  FaSignOutAlt,
  FaTimes,
  FaSyncAlt,
} from "react-icons/fa";

import { logoutUser } from "../../features/auth/authApi";
import { preloadRoute } from "../../utils/preloadRoutes";

const navigation = [
  {
    label: "Dashboard",
    path: "/admin/dashboard",
    icon: FaChartLine,
  },
  {
    label: "All Members",
    path: "/admin/members",
    icon: FaUsers,
  },
  {
    label: "Pending Applications",
    path: "/admin/pending-members",
    icon: FaUserClock,
  },
  {
    label: "Previous Members",
    path: "/admin/previous-members",
    icon: FaUserCheck,
  },
  {
    label: "Renewal Requests",
    path: "/admin/renewal-requests",
    icon: FaSyncAlt,
  },
];

export default function AdminSidebar({ open = false, onClose = () => {} }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate("/login", { replace: true });
  };

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <button
          type="button"
          aria-label="Close sidebar overlay"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/70 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-white/10 bg-[#111111] p-6 transition-transform duration-300 lg:static lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#FF8A00] p-3 text-black">
              <FaDumbbell size={22} />
            </div>

            <div>
              <h2 className="text-sm font-bold tracking-wide">
                FITNESS FACTORY
              </h2>

              <p className="mt-1 text-[10px] uppercase tracking-[3px] text-white/40">
                Admin Panel
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="text-white/50 hover:text-white lg:hidden"
            aria-label="Close sidebar"
          >
            <FaTimes size={19} />
          </button>
        </div>

        {/* Navigation */}
        <div className="mt-12">
          <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[2px] text-white/30">
            Workspace
          </p>

          <nav className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;

              const handlePreload = () => preloadRoute(item.path);

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end
                  onMouseEnter={handlePreload}
                  onMouseDown={handlePreload}
                  onFocus={handlePreload}
                  onTouchStart={handlePreload}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition duration-200 ${
                      isActive
                        ? "bg-[#FF8A00] text-black shadow-lg shadow-orange-500/10"
                        : "text-white/55 hover:bg-white/5 hover:text-white"
                    }`
                  }
                >
                  <Icon size={17} />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Bottom section */}
        <div className="mt-auto border-t border-white/10 pt-5">
          <div className="mb-5 rounded-xl bg-white/[0.03] p-4">
            <p className="text-xs font-semibold text-white">
              Fitness Factory Gym
            </p>

            <p className="mt-1 text-[11px] text-white/40">
              Management workspace
            </p>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-400 transition hover:bg-red-500/10"
          >
            <FaSignOutAlt size={16} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}
