import { useMemo } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Bell,
  Trash2,
  CheckCheck,
  Trash,
  Calendar,
  ArrowLeft,
} from "lucide-react";
import PageTransition from "../components/PageTransition";
import { useCart, type Notification } from "../context/CartContext";
import { formatPrice } from "../utils/formatPrice";

// Group notifications by date (same pattern as HistoryPage)
function groupByDate(notifications: Notification[]) {
  const groups: Record<string, Notification[]> = {};
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  notifications.forEach((n) => {
    const date = new Date(n.timestamp);
    const entryDay = new Date(
      date.getFullYear(),
      date.getMonth(),
      date.getDate()
    );
    let label: string;

    if (entryDay.getTime() === today.getTime()) label = "Today";
    else if (entryDay.getTime() === yesterday.getTime()) label = "Yesterday";
    else {
      const diff = Math.floor(
        (today.getTime() - entryDay.getTime()) / 86400000
      );
      if (diff < 7) label = "This Week";
      else if (diff < 30) label = "This Month";
      else label = "Older";
    }

    if (!groups[label]) groups[label] = [];
    groups[label].push(n);
  });

  return groups;
}

function formatTime(iso: string) {
  const d = new Date(iso);
  return d.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function NotificationsPage() {
  const {
    notifications,
    unreadCount,
    markAllNotificationsRead,
    clearNotifications,
    dismissNotification,
  } = useCart();

  const grouped = useMemo(() => groupByDate(notifications), [notifications]);

  const handleConfirmClear = () => {
    if (window.confirm("Clear all notifications? This cannot be undone.")) {
      clearNotifications();
    }
  };

  return (
    <PageTransition>
      <div className="min-h-screen bg-background py-6 sm:py-12 pb-28">
        <div className="max-w-3xl mx-auto px-3 sm:px-4">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-6 sm:mb-8"
          >
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-primary/10 text-primary text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-3 sm:mb-4">
              <Bell className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> Activity Alerts
            </div>
            <h1 className="font-serif text-2xl sm:text-4xl font-extrabold text-secondary mb-2">
              Notifications
            </h1>
            <p className="text-gray-600 text-xs sm:text-base max-w-md mx-auto">
              Items removed from your cart are logged here for your review.
            </p>
          </motion.div>

          {/* Stats Cards */}
          {notifications.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="grid grid-cols-2 gap-2.5 sm:gap-4 mb-4 sm:mb-6"
            >
              <div className="bg-white rounded-xl sm:rounded-2xl border border-gray-200 p-3 sm:p-5 shadow-sm">
                <div className="flex items-center gap-2 mb-1.5 sm:mb-2">
                  <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg bg-[#060735]/10 flex items-center justify-center">
                    <Bell className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#060735]" />
                  </div>
                  <span className="text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    Total
                  </span>
                </div>
                <p className="text-xl sm:text-3xl font-extrabold text-secondary">
                  {notifications.length}
                </p>
              </div>

              <div className="bg-white rounded-xl sm:rounded-2xl border border-gray-200 p-3 sm:p-5 shadow-sm">
                <div className="flex items-center gap-2 mb-1.5 sm:mb-2">
                  <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg bg-[#FFB600]/15 flex items-center justify-center">
                    <Bell className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FFB600] fill-[#FFB600]" />
                  </div>
                  <span className="text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    Unread
                  </span>
                </div>
                <p className="text-xl sm:text-3xl font-extrabold text-[#FFB600]">
                  {unreadCount}
                </p>
              </div>
            </motion.div>
          )}

          {/* Action Bar */}
          {notifications.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="flex items-center justify-between gap-2 sm:gap-3 mb-5 sm:mb-6 bg-white rounded-xl border border-gray-200 p-2 sm:p-3 shadow-sm"
            >
              <button
                onClick={markAllNotificationsRead}
                disabled={unreadCount === 0}
                className="flex-1 inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold text-[#060735] hover:bg-gray-50 transition-colors disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap"
              >
                <CheckCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
                Mark all read
              </button>
              <div className="w-px h-6 bg-gray-200 flex-shrink-0" />
              <button
                onClick={handleConfirmClear}
                className="flex-1 inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold text-red-500 hover:bg-red-50 transition-colors whitespace-nowrap"
              >
                <Trash className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
                Clear all
              </button>
            </motion.div>
          )}

          {/* Empty State */}
          {notifications.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12 sm:py-16 bg-white rounded-2xl sm:rounded-3xl border border-gray-200 shadow-sm"
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Bell className="w-7 h-7 sm:w-9 sm:h-9 text-gray-400" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-secondary mb-2">
                No notifications yet
              </h3>
              <p className="text-gray-500 mb-6 max-w-xs mx-auto text-xs sm:text-sm">
                When you remove items from your cart, they'll show up here.
              </p>
              <Link
                to="/"
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#060735] text-[#FFB600] font-bold text-sm hover:bg-[#060735]/90 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" /> Back to Shop
              </Link>
            </motion.div>
          ) : (
            <>
              {/* Grouped Timeline */}
              {Object.entries(grouped).map(([label, entries]) => (
                <div key={label} className="mb-6 sm:mb-8">
                  <div className="flex items-center gap-2 mb-3 sm:mb-4">
                    <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400" />
                    <h2 className="text-xs sm:text-sm font-bold text-gray-500 uppercase tracking-wider">
                      {label}
                    </h2>
                    <span className="text-[10px] sm:text-xs text-gray-400">
                      ({entries.length})
                    </span>
                  </div>

                  <div className="space-y-2.5 sm:space-y-3">
                    {entries.map((notif, i) => (
                      <motion.div
                        key={notif.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.04 }}
                        className={`relative bg-white rounded-xl sm:rounded-2xl border shadow-sm hover:shadow-md transition-shadow group ${
                          notif.read
                            ? "border-gray-200"
                            : "border-[#FFB600]/40 bg-[#FFB600]/[0.03]"
                        }`}
                      >
                        {/* Unread indicator bar */}
                        {!notif.read && (
                          <div className="absolute left-0 top-3 bottom-3 w-1 bg-[#FFB600] rounded-r-full" />
                        )}

                        <div className="flex items-start gap-2.5 sm:gap-4 p-3 sm:p-4 pl-4 sm:pl-5">
                          {/* Icon */}
                          <div className="w-8 h-8 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl bg-red-50 flex items-center justify-center flex-shrink-0">
                            <Trash2 className="w-4 h-4 sm:w-5 sm:h-5 text-red-500" />
                          </div>

                          {/* Content */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <p className="text-[10px] sm:text-xs font-semibold text-gray-500 mb-0.5 whitespace-nowrap">
                                  Removed from cart
                                </p>
                                <h4 className="font-semibold text-xs sm:text-sm text-secondary line-clamp-2">
                                  {notif.product.title}
                                </h4>
                              </div>
                              <span className="text-[10px] sm:text-xs text-gray-400 whitespace-nowrap flex-shrink-0">
                                {formatTime(notif.timestamp)}
                              </span>
                            </div>

                            <div className="flex items-center gap-2 sm:gap-3 mt-1 sm:mt-1.5 flex-wrap">
                              <span className="text-[10px] sm:text-xs bg-gray-100 px-1.5 sm:px-2 py-0.5 rounded-full text-gray-600 font-medium">
                                Qty: {notif.product.quantity}
                              </span>
                              <span className="font-bold text-xs sm:text-sm text-[#FFB600]">
                                {formatPrice(
                                  notif.product.price * notif.product.quantity
                                )}
                              </span>
                            </div>
                          </div>

                          {/* Thumbnail */}
                          {notif.product.image && (
                            <div className="w-9 h-9 sm:w-14 sm:h-14 bg-gray-50 rounded-lg overflow-hidden flex-shrink-0 border border-gray-100">
                              <img
                                src={notif.product.image}
                                alt={notif.product.title}
                                className="w-full h-full object-contain p-0.5 sm:p-1"
                              />
                            </div>
                          )}

                          {/* Dismiss — always visible on touch (no hover on mobile) */}
                          <button
                            onClick={() => dismissNotification(notif.id)}
                            className="p-1.5 sm:p-2 rounded-lg opacity-100 sm:opacity-0 sm:group-hover:opacity-100 hover:bg-red-50 text-gray-400 hover:text-red-500 transition-all flex-shrink-0"
                            aria-label="Dismiss notification"
                          >
                            <Trash className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              ))}
            </>
          )}
        </div>
      </div>
    </PageTransition>
  );
}