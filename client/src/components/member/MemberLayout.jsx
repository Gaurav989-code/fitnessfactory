import { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import {
  FaBars,
  FaBell,
  FaTimes,
  FaCheck,
  FaCheckDouble,
  FaCalendarAlt,
} from "react-icons/fa";

import { FaRightFromBracket } from "react-icons/fa6";


import { AnimatePresence, motion } from "framer-motion";

import MemberSidebar from "./MemberSidebar";
import { logoutUser } from "../../features/auth/authApi";

import {
  useGetMyNotificationsQuery,
  useMarkMyNotificationReadMutation,
  useMarkAllMyNotificationsReadMutation,
} from "../../features/admin/adminApi";

export default function MemberLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const user = useSelector((state) => state.auth.user);

  const { data, isLoading, isFetching } = useGetMyNotificationsQuery(
    { page: 1, limit: 20 },
    { pollingInterval: 30000 },
  );

  const [markRead, { isLoading: marking }] =
    useMarkMyNotificationReadMutation();

  const [markAllRead, { isLoading: markingAll }] =
    useMarkAllMyNotificationsReadMutation();

  const notifications = data?.notifications ?? [];
  const unreadCount = data?.unreadCount ?? 0;

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate("/login", { replace: true });
  };

  const handleMarkRead = async (id) => {
    try {
      await markRead(id).unwrap();
    } catch (error) {
      console.error("Member notification read error:", error);
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await markAllRead().unwrap();
    } catch (error) {
      console.error("Mark all member notifications error:", error);
    }
  };

  const formatDate = (date) => {
    if (!date) return "--";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-[#080808] text-white">
      <MemberSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="min-h-screen lg:pl-72">
        {/* HEADER */}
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
            {/* NOTIFICATION BUTTON AND DROPDOWN */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setNotificationsOpen((previous) => !previous)}
                aria-label="Notifications"
                aria-expanded={notificationsOpen}
                className="relative rounded-full border border-white/10 p-3 text-white/60 transition hover:border-cyan hover:text-cyan"
              >
                <FaBell size={17} />

                {unreadCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#FF8A00] px-1 text-[10px] font-bold text-black">
                    {unreadCount > 99 ? "99+" : unreadCount}
                  </span>
                )}
              </button>

              <AnimatePresence>
                {notificationsOpen && (
                  <>
                    <button
                      type="button"
                      aria-label="Close notifications"
                      onClick={() => setNotificationsOpen(false)}
                      className="fixed inset-0 z-40 cursor-default"
                    />

                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.97 }}
                      className="absolute right-0 top-14 z-50 w-[min(92vw,400px)] overflow-hidden rounded-2xl border border-white/10 bg-[#151515] shadow-2xl"
                    >
                      {/* DROPDOWN HEADER */}
                      <div className="flex items-center justify-between border-b border-white/10 p-5">
                        <div>
                          <h3 className="font-bold text-white">
                            Notifications
                          </h3>

                          <p className="mt-1 text-xs text-white/40">
                            {unreadCount} unread notifications
                          </p>
                        </div>

                        <div className="flex items-center gap-3">
                          {unreadCount > 0 && (
                            <button
                              type="button"
                              onClick={handleMarkAllRead}
                              disabled={markingAll}
                              className="text-xs font-semibold text-[#FF8A00] hover:text-white disabled:opacity-40"
                            >
                              <FaCheckDouble className="mr-1 inline" />
                              Mark all read
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => setNotificationsOpen(false)}
                            className="text-white/40 hover:text-white"
                            aria-label="Close"
                          >
                            <FaTimes />
                          </button>
                        </div>
                      </div>

                      {/* NOTIFICATION LIST */}
                      <div className="max-h-[420px] overflow-y-auto">
                        {isLoading ? (
                          <p className="p-8 text-center text-sm text-white/40">
                            Loading notifications...
                          </p>
                        ) : notifications.length === 0 ? (
                          <div className="p-10 text-center">
                            <FaBell className="mx-auto mb-3 text-3xl text-white/20" />

                            <p className="font-semibold text-white/70">
                              You're all caught up!
                            </p>

                            <p className="mt-1 text-xs text-white/40">
                              No notifications available.
                            </p>
                          </div>
                        ) : (
                          notifications.map((notification) => (
                            <div
                              key={notification._id}
                              className={`border-b border-white/5 p-5 ${
                                !notification.isRead
                                  ? "bg-orange-500/[0.04]"
                                  : ""
                              }`}
                            >
                              <div className="flex items-start justify-between gap-3">
                                <div className="min-w-0">
                                  <div className="flex items-center gap-2">
                                    <span
                                      className={`h-2 w-2 shrink-0 rounded-full ${
                                        notification.isRead
                                          ? "bg-white/20"
                                          : "bg-[#FF8A00]"
                                      }`}
                                    />

                                    <h4 className="font-semibold text-white">
                                      {notification.title}
                                    </h4>
                                  </div>

                                  <p className="mt-2 text-sm leading-relaxed text-white/50">
                                    {notification.message}
                                  </p>
                                </div>

                                {!notification.isRead && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleMarkRead(notification._id)
                                    }
                                    disabled={marking}
                                    title="Mark as read"
                                    className="shrink-0 rounded-lg bg-green-500/10 p-2 text-green-400 hover:bg-green-500 hover:text-black disabled:opacity-40"
                                  >
                                    <FaCheck size={12} />
                                  </button>
                                )}
                              </div>

                              {notification.membershipEndDate && (
                                <div className="mt-3 flex items-center gap-2 text-xs text-white/40">
                                  <FaCalendarAlt />
                                  Membership expiry:{" "}
                                  {formatDate(notification.membershipEndDate)}
                                </div>
                              )}

                              <p className="mt-3 text-[10px] text-white/25">
                                {formatDate(notification.createdAt)}
                              </p>
                            </div>
                          ))
                        )}
                      </div>

                      {isFetching && !isLoading && (
                        <p className="border-t border-white/5 px-4 py-2 text-center text-[10px] text-white/30">
                          Updating notifications...
                        </p>
                      )}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* MEMBER NAME */}
            <div className="hidden text-right sm:block">
              <p className="text-sm font-bold">{user?.fullName || "Member"}</p>

              <p className="text-[10px] uppercase tracking-wider text-energy">
                Member Account
              </p>
            </div>

            {/* PROFILE INITIAL */}
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-energy/30 bg-energy/10 font-bold text-energy">
              {user?.fullName?.charAt(0)?.toUpperCase() || "M"}
            </div>

            {/* LOGOUT */}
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

        {/* PAGE CONTENT */}
        <main className="mx-auto w-full max-w-[1600px] p-5 sm:p-7 lg:p-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
