import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingCart,
  Trash2,
  CheckCircle2,
  Eye,
  Clock,
  Calendar,
  Package,
  AlertTriangle,
} from "lucide-react";
import PageTransition from "../components/PageTransition";
import { useCart, type HistoryEntry } from "../context/CartContext";
import { formatPrice } from "../utils/formatPrice";

//  Group entries by date
function groupByDate(entries: HistoryEntry[]) {
  const groups: Record<string, HistoryEntry[]> = {};
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  entries.forEach((entry) => {
    const date = new Date(entry.timestamp);
    const entryDay = new Date(
      date.getFullYear(),
      date.getMonth(),
      date.getDate(),
    );
    let label: string;

    if (entryDay.getTime() === today.getTime()) label = "Today";
    else if (entryDay.getTime() === yesterday.getTime()) label = "Yesterday";
    else {
      const diff = Math.floor(
        (today.getTime() - entryDay.getTime()) / 86400000,
      );
      if (diff < 7) label = "This Week";
      else if (diff < 30) label = "This Month";
      else label = "Older";
    }

    if (!groups[label]) groups[label] = [];
    groups[label].push(entry);
  });

  return groups;
}

const actionConfig: Record<
  HistoryEntry["action"],
  { icon: typeof ShoppingCart; label: string; color: string; bg: string }
> = {
  added_to_cart: {
    icon: ShoppingCart,
    label: "Added to cart",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  removed_from_cart: {
    icon: Trash2,
    label: "Removed from cart",
    color: "text-red-600",
    bg: "bg-red-50",
  },
  checkout: {
    icon: CheckCircle2,
    label: "Order completed",
    color: "text-[#060735]",
    bg: "bg-[#060735]/10",
  },
  viewed_product: {
    icon: Eye,
    label: "Viewed product",
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
};

function formatTime(iso: string) {
  const d = new Date(iso);
  return d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
}

export default function HistoryPage() {
  const { history, clearHistory, cart, totalItems, totalPrice } = useCart();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const grouped = useMemo(() => groupByDate(history), [history]);

  const hasHistory = history.length > 0;

  return (
    <PageTransition>
      <div className="min-h-screen bg-background py-8 sm:py-12 pb-28">
        <div className="max-w-3xl mx-auto px-4">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-4">
              <Clock className="w-4 h-4" /> Activity Log
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-extrabold text-secondary mb-2">
              Your History
            </h1>
            <p className="text-gray-600 text-sm sm:text-base max-w-md mx-auto">
              Everything you've done on ShopHub — saved locally on this device.
            </p>
          </motion.div>

          {/* Current Cart Summary */}
          {cart.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-gradient-to-br from-[#060735] to-[#1a1b4b] rounded-2xl p-5 sm:p-6 mb-6 text-white shadow-lg"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                  <ShoppingCart className="w-5 h-5 text-[#FFB600]" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Current Cart</h3>
                  <p className="text-white/60 text-xs">
                    {totalItems} items saved
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <span className="text-white/70 text-sm">Estimated total</span>
                <span className="text-2xl font-bold text-[#FFB600]">
                  {formatPrice(totalPrice)}
                </span>
              </div>
              <Link
                to="/cart"
                className="mt-4 w-full flex items-center justify-center gap-2 bg-[#FFB600] text-[#060735] py-3 rounded-xl font-bold text-sm hover:bg-[#FFB600]/90 transition-colors"
              >
                Go to Cart <Package className="w-4 h-4" />
              </Link>
            </motion.div>
          )}

          {/* Empty State */}
          {!hasHistory ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16 bg-white rounded-3xl border border-gray-200 shadow-sm"
            >
              <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-9 h-9 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold text-secondary mb-2">
                No activity yet
              </h3>
              <p className="text-gray-500 mb-6 max-w-xs mx-auto text-sm">
                Start shopping and your actions will appear here.
              </p>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#060735] text-[#FFB600] font-bold hover:bg-[#060735]/90 transition-colors"
              >
                Start Shopping
              </Link>
            </motion.div>
          ) : (
            <>
              {/* Timeline */}
              {Object.entries(grouped).map(([label, entries]) => (
                <div key={label} className="mb-8">
                  <div className="flex items-center gap-2 mb-4">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <h2 className="text-sm font-bold text-gray-500 uppercase tracking-wider">
                      {label}
                    </h2>
                    <span className="text-xs text-gray-400">
                      ({entries.length})
                    </span>
                  </div>

                  <div className="space-y-3">
                    {entries.map((entry, i) => {
                      const config = actionConfig[entry.action];
                      const Icon = config.icon;
                      return (
                        <motion.div
                          key={entry.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.04 }}
                          className="bg-white rounded-2xl border border-gray-200 p-4 flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow"
                        >
                          {/* Icon */}
                          <div
                            className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${config.bg}`}
                          >
                            <Icon className={`w-5 h-5 ${config.color}`} />
                          </div>

                          {/* Content */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <p className="text-xs font-semibold text-gray-500 mb-0.5">
                                  {config.label}
                                </p>
                                {entry.product ? (
                                  <h4 className="font-semibold text-sm text-secondary line-clamp-1">
                                    {entry.product.title}
                                  </h4>
                                ) : (
                                  <h4 className="font-semibold text-sm text-secondary">
                                    {entry.action === "checkout"
                                      ? "Order completed"
                                      : "Activity"}
                                  </h4>
                                )}
                              </div>
                              <span className="text-xs text-gray-400 whitespace-nowrap">
                                {formatTime(entry.timestamp)}
                              </span>
                            </div>

                            {/* Meta row */}
                            <div className="flex items-center gap-3 mt-1.5 flex-wrap">
                              {entry.product && (
                                <>
                                  <span className="text-xs bg-gray-100 px-2 py-0.5 rounded-full text-gray-600 font-medium">
                                    Qty: {entry.product.quantity || 1}
                                  </span>
                                  <span className="font-bold text-sm text-primary">
                                    {formatPrice(
                                      entry.product.price *
                                        (entry.product.quantity || 1),
                                    )}
                                  </span>
                                </>
                              )}
                              {entry.total !== undefined && (
                                <span className="font-bold text-sm text-emerald-600">
                                  Total: {formatPrice(entry.total)}
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Thumbnail */}
                          {entry.product?.image && (
                            <div className="w-14 h-14 bg-gray-50 rounded-lg overflow-hidden flex-shrink-0 border border-gray-100">
                              <img
                                src={entry.product.image}
                                alt={entry.product.title}
                                className="w-full h-full object-contain p-1"
                              />
                            </div>
                          )}
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              ))}

              <div className="flex justify-center pt-4 pb-8">
                <button
                  onClick={() => setConfirmOpen(true)}
                  className="text-sm text-red-500 cursor-pointer hover:text-red-600 font-semibold underline underline-offset-4 transition-colors"
                >
                  Clear All History
                </button>
              </div>
            </>
          )}
        </div>
      </div>
      <AnimatePresence>
        {confirmOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setConfirmOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-[90%] max-w-sm bg-white rounded-2xl shadow-2xl p-6 text-center"
            >
              <div className="w-14 h-14 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertTriangle className="w-7 h-7 text-red-500" />
              </div>
              <h3 className="font-serif text-lg font-bold text-secondary mb-1">
                Clear all history?
              </h3>
              <p className="text-gray-500 text-sm mb-6">
                This will permanently delete your activity log. Your cart will
                stay intact.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setConfirmOpen(false)}
                  className="flex-1 py-2.5 rounded-full border border-gray-300 text-gray-700 font-semibold text-sm hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    clearHistory();
                    setConfirmOpen(false);
                  }}
                  className="flex-1 py-2.5 rounded-full bg-red-500 text-white font-bold text-sm hover:bg-red-600 transition-colors"
                >
                  Yes, clear it
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
