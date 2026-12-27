import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaBell,
  FaTimes,
  FaCheck,
  FaPhone,
  FaWhatsapp,
  FaCalendarAlt,
  FaCheckDouble,
  FaExternalLinkAlt,
  FaClipboardCheck,
  FaSyncAlt,
} from "react-icons/fa";

import {
  useGetAdminNotificationsQuery,
  useMarkNotificationReadMutation,
  useMarkAllNotificationsReadMutation,
} from "../../features/admin/adminApi";

export default function AdminNotifications() {
  const [open, setOpen] = useState(false);

  const { data, isLoading, isFetching, refetch } =
    useGetAdminNotificationsQuery(
      { page: 1, limit: 20 },
      {
        pollingInterval: 10000,
        refetchOnMountOrArgChange: true,
      },
    );

  const [markRead, { isLoading: marking }] = useMarkNotificationReadMutation();

  const [markAllRead, { isLoading: markingAll }] =
    useMarkAllNotificationsReadMutation();

  const notifications = data?.notifications ?? [];
  const unreadCount = data?.unreadCount ?? 0;

  const handleMarkRead = async (id) => {
    try {
      await markRead(id).unwrap();
    } catch (error) {
      console.error("Mark notification read error:", error);
      alert(error?.data?.message || "Unable to update notification.");
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await markAllRead().unwrap();
    } catch (error) {
      console.error("Mark all notifications error:", error);
      alert(error?.data?.message || "Unable to update notifications.");
    }
  };

  const getWhatsAppLink = (notification) => {
    const phone = notification.memberPhone?.replace(/\D/g, "");

    if (!phone) return "#";

    const formattedPhone = phone.length === 10 ? `91${phone}` : phone;

    const message = `Hello ${notification.memberName},

Your Fitness Factory Gym membership has expired.

We would love to have you continue your fitness journey with us.

Please contact us to renew your membership.

Thank you,
Fitness Factory Gym`;

    return `https://wa.me/${formattedPhone}?text=${encodeURIComponent(message)}`;
  };

  const formatDate = (date) => {
    if (!date) return "--";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const isRenewalNotification = (notification) =>
    notification.type === "renewal_requested";

  const isExpiryNotification = (notification) =>
    notification.type === "membership_expired";

  return (
    <div className="relative">
      {/* NOTIFICATION BELL */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white/70 transition hover:border-[#FF8A00]/50 hover:text-[#FF8A00]"
        aria-label="Notifications"
        aria-expanded={open}
      >
        <FaBell size={18} />

        {unreadCount > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#FF8A00] px-1 text-[10px] font-bold text-black">
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
      </button>

      {/* NOTIFICATION PANEL */}
      <AnimatePresence>
        {open && (
          <>
            {/* MOBILE / DESKTOP OVERLAY */}
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 cursor-default"
              aria-label="Close notifications"
            />

            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.97 }}
              transition={{ duration: 0.18 }}
              className="
                fixed z-50
                right-2 top-[76px]
                w-[calc(100vw-16px)]
                max-w-[420px]
                overflow-hidden
                rounded-2xl border border-white/10
                bg-[#151515] shadow-2xl
                sm:absolute sm:right-0 sm:top-14
                sm:w-[min(420px,calc(100vw-32px))]
              "
            >
              {/* HEADER */}
              <div className="flex items-center justify-between gap-2 border-b border-white/10 p-3 sm:p-5">
                <div className="min-w-0">
                  <h3 className="font-bold text-white">Notifications</h3>

                  <p className="mt-1 text-xs text-white/40">
                    {unreadCount} unread notifications
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={handleMarkAllRead}
                      disabled={markingAll}
                      className="text-[10px] font-semibold text-[#FF8A00] hover:text-white disabled:opacity-40 sm:text-xs"
                    >
                      <FaCheckDouble className="mr-1 inline" />
                      {markingAll ? "Updating..." : "Mark all read"}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="rounded-lg p-2 text-white/40 hover:bg-white/5 hover:text-white"
                    aria-label="Close"
                  >
                    <FaTimes />
                  </button>
                </div>
              </div>

              {/* NOTIFICATION LIST */}
              <div className="max-h-[calc(100dvh-190px)] overflow-y-auto overscroll-contain sm:max-h-[480px]">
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
                      No membership notifications.
                    </p>
                  </div>
                ) : (
                  <div>
                    {notifications.map((notification) => {
                      const renewal = isRenewalNotification(notification);
                      const expiry = isExpiryNotification(notification);

                      return (
                        <div
                          key={notification._id}
                          className={`border-b border-white/5 p-3 transition hover:bg-white/[0.03] sm:p-5 ${
                            !notification.isRead ? "bg-orange-500/[0.04]" : ""
                          }`}
                        >
                          {/* TITLE AND MESSAGE */}
                          <div className="flex min-w-0 items-start justify-between gap-3">
                            <div className="min-w-0 flex-1">
                              <div className="flex min-w-0 items-start gap-2">
                                <span
                                  className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                                    renewal ? "bg-[#00C8FF]" : "bg-red-400"
                                  }`}
                                />

                                <h4 className="break-words text-sm font-semibold text-white">
                                  {notification.title}
                                </h4>
                              </div>

                              <p className="mt-2 break-words text-xs leading-relaxed text-white/50 sm:text-sm">
                                {notification.message}
                              </p>

                              {renewal && (
                                <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-cyan-400/10 px-3 py-1 text-[10px] font-bold text-cyan-400">
                                  <FaClipboardCheck />
                                  Renewal request
                                </span>
                              )}
                            </div>

                            {!notification.isRead && (
                              <button
                                type="button"
                                onClick={() => handleMarkRead(notification._id)}
                                disabled={marking}
                                title="Mark as read"
                                className="shrink-0 rounded-lg bg-green-500/10 p-2 text-green-400 hover:bg-green-500 hover:text-black disabled:opacity-40"
                              >
                                <FaCheck size={12} />
                              </button>
                            )}
                          </div>

                          {/* MEMBER DETAILS */}
                          <div className="mt-4 min-w-0 rounded-xl border border-white/5 bg-black/30 p-3">
                            <p className="break-words text-sm font-semibold text-white">
                              {notification.memberName}
                            </p>

                            <div className="mt-2 flex min-w-0 items-center gap-2 text-xs text-white/40">
                              <FaPhone className="shrink-0" />
                              <span className="break-all">
                                {notification.memberPhone || "--"}
                              </span>
                            </div>

                            {expiry && (
                              <div className="mt-2 flex items-center gap-2 text-xs text-white/40">
                                <FaCalendarAlt className="shrink-0" />
                                Expired:{" "}
                                {formatDate(notification.membershipEndDate)}
                              </div>
                            )}

                            {renewal && (
                              <div className="mt-2 text-xs text-white/40">
                                Submitted: {formatDate(notification.createdAt)}
                              </div>
                            )}
                          </div>

                          {/* ACTIONS */}
                          <div className="mt-4 flex min-w-0 flex-wrap gap-2">
                            {renewal && (
                              <Link
                                to="/admin/renewal-requests"
                                onClick={() => setOpen(false)}
                                className="flex w-full min-w-0 items-center justify-center gap-2 rounded-lg bg-[#00C8FF]/10 px-3 py-2.5 text-center text-xs font-bold text-[#00C8FF] transition hover:bg-[#00C8FF] hover:text-black"
                              >
                                <FaClipboardCheck size={14} />
                                Review Renewal Request
                              </Link>
                            )}

                            {expiry && (
                              <>
                                <a
                                  href={getWhatsAppLink(notification)}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="flex min-w-0 flex-1 items-center justify-center gap-2 rounded-lg bg-green-500/10 px-2 py-2 text-xs font-bold text-green-400 transition hover:bg-green-500 hover:text-black"
                                >
                                  <FaWhatsapp size={15} />
                                  WhatsApp
                                  <FaExternalLinkAlt size={9} />
                                </a>

                                <a
                                  href={`tel:${notification.memberPhone}`}
                                  className="flex shrink-0 items-center justify-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs font-semibold text-white/60 transition hover:border-[#FF8A00] hover:text-[#FF8A00]"
                                >
                                  <FaPhone size={12} />
                                  Call
                                </a>
                              </>
                            )}
                          </div>

                          <p className="mt-3 text-[10px] text-white/25">
                            {formatDate(notification.createdAt)}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* FOOTER */}
              <div className="flex items-center justify-between gap-3 border-t border-white/10 p-3 sm:p-4">
                <Link
                  to="/admin/members"
                  onClick={() => setOpen(false)}
                  className="text-xs font-semibold text-[#FF8A00] transition hover:text-white"
                >
                  View all members
                </Link>

                <button
                  type="button"
                  onClick={() => refetch()}
                  disabled={isFetching}
                  className="flex shrink-0 items-center gap-2 text-xs font-semibold text-white/40 transition hover:text-[#FF8A00] disabled:opacity-40"
                >
                  <FaSyncAlt className={isFetching ? "animate-spin" : ""} />
                  Refresh
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
