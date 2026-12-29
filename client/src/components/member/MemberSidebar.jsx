import { NavLink } from "react-router-dom";

import {
  FaGaugeHigh,
  FaClipboardList,
  FaWeightScale,
  FaChartLine,
  FaUser,
  FaXmark,
  FaCrown,
} from "react-icons/fa6";

import { preloadRoute } from "../../utils/preloadRoutes";

const navigation = [
  {
    name: "Overview",
    path: "/dashboard",
    icon: FaGaugeHigh,
    end: true,
  },
  {
    name: "Fitness Form",
    path: "/dashboard/fitness-form",
    icon: FaClipboardList,
  },
  {
    name: "My Measurements",
    path: "/dashboard/measurements",
    icon: FaWeightScale,
  },
  {
    name: "My Progress",
    path: "/dashboard/progress",
    icon: FaChartLine,
  },
  {
    name: "Renew Membership",
    path: "/member/renew-membership",
    icon: FaCrown,
  },
  {
    name: "My Profile",
    path: "/dashboard/profile",
    icon: FaUser,
  },
];

export default function MemberSidebar({ isOpen, onClose }) {
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-white/10 bg-[#101010] transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand */}
        <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
          <div>
            <h2 className="font-heading text-2xl font-bold tracking-wide text-white">
              FITNESS <span className="text-energy">FACTORY</span>
            </h2>

            <p className="text-[10px] font-semibold uppercase tracking-[3px] text-white/40">
              Member Portal
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="text-white/60 hover:text-energy lg:hidden"
            aria-label="Close menu"
          >
            <FaXmark size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-2 overflow-y-auto px-4 py-7">
          <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[2px] text-white/30">
            Member Menu
          </p>

          {navigation.map((item) => {
            const Icon = item.icon;

            const handlePreload = () => preloadRoute(item.path);

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                onMouseEnter={handlePreload}
                onFocus={handlePreload}
                onTouchStart={handlePreload}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-4 rounded-xl px-4 py-3.5 text-sm font-semibold transition-all duration-300 ${
                    isActive
                      ? "bg-energy text-black shadow-[0_5px_20px_rgba(255,138,0,0.15)]"
                      : "text-white/55 hover:bg-white/[0.05] hover:text-white"
                  }`
                }
              >
                <Icon className="text-base" />
                {item.name}
              </NavLink>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="border-t border-white/10 p-5">
          <div className="rounded-xl border border-cyan/10 bg-cyan/[0.04] p-4">
            <p className="text-xs font-bold text-cyan">STAY CONSISTENT</p>

            <p className="mt-1 text-xs leading-5 text-white/45">
              Every workout takes you one step closer to your goals.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
