import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Trash2, CheckCheck, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/formatPrice';

interface NotificationsPanelProps {
  open: boolean;
  onClose: () => void;
}

function formatRelativeTime(iso: string) {
  const now = new Date();
  const date = new Date(iso);
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export default function NotificationsPanel({ open, onClose }: NotificationsPanelProps) {
  const {
    notifications,
    unreadCount,
    markAllNotificationsRead,
    clearNotifications,
    dismissNotification,
  } = useCart();

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40"
          />

          {/* Panel */}
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="absolute right-0 top-full mt-2 w-[360px] max-w-[90vw] bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden z-50"
            style={{ maxHeight: '70vh' }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 bg-gray-50/50">
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-[#060735]" />
                <h3 className="font-bold text-[#060735] text-sm">Notifications</h3>
                {unreadCount > 0 && (
                  <span className="bg-[#FFB600] text-[#060735] text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                    {unreadCount}
                  </span>
                )}
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-full hover:bg-gray-200 text-gray-500 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Actions */}
            {notifications.length > 0 && (
              <div className="flex items-center gap-2 px-5 py-2 border-b border-gray-100 bg-white">
                <button
                  onClick={markAllNotificationsRead}
                  className="text-xs font-semibold text-[#060735] hover:text-[#FFB600] transition-colors flex items-center gap-1"
                >
                  <CheckCheck className="w-3 h-3" /> Mark all read
                </button>
                <span className="text-gray-300">•</span>
                <button
                  onClick={clearNotifications}
                  className="text-xs font-semibold text-red-500 hover:text-red-600 transition-colors"
                >
                  Clear all
                </button>
              </div>
            )}

            {/* List */}
            <div className="overflow-y-auto" style={{ maxHeight: 'calc(70vh - 110px)' }}>
              {notifications.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 px-6 text-center">
                  <div className="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center mb-3">
                    <Bell className="w-6 h-6 text-gray-400" />
                  </div>
                  <p className="text-sm font-semibold text-gray-700 mb-1">No notifications</p>
                  <p className="text-xs text-gray-500">
                    Items removed from your cart will appear here.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-gray-100">
                  {notifications.map((notif) => (
                    <motion.div
                      key={notif.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={`relative flex items-start gap-3 px-5 py-3.5 hover:bg-gray-50 transition-colors group ${
                        !notif.read ? 'bg-[#FFB600]/5' : ''
                      }`}
                    >
                      {/* Unread dot */}
                      {!notif.read && (
                        <span className="absolute top-4 left-2 w-1.5 h-1.5 bg-[#FFB600] rounded-full" />
                      )}

                      {/* Icon */}
                      <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        notif.type === 'item_removed' ? 'bg-red-50' : 'bg-gray-100'
                      }`}>
                        <Trash2 className={`w-4 h-4 ${
                          notif.type === 'item_removed' ? 'text-red-500' : 'text-gray-500'
                        }`} />
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-gray-500 mb-0.5">
                          Removed from cart
                        </p>
                        <h4 className="text-sm font-semibold text-[#060735] line-clamp-1">
                          {notif.product.title}
                        </h4>
                        <div className="flex items-center gap-2 mt-1 flex-wrap">
                          <span className="text-[10px] bg-gray-100 px-1.5 py-0.5 rounded text-gray-600 font-medium">
                            Qty: {notif.product.quantity}
                          </span>
                          <span className="text-xs font-bold text-[#FFB600]">
                            {formatPrice(notif.product.price * notif.product.quantity)}
                          </span>
                        </div>
                        <p className="text-[10px] text-gray-400 mt-1">
                          {formatRelativeTime(notif.timestamp)}
                        </p>
                      </div>

                      {/* Thumbnail */}
                      {notif.product.image && (
                        <div className="w-12 h-12 bg-gray-50 rounded-lg overflow-hidden flex-shrink-0 border border-gray-100">
                          <img
                            src={notif.product.image}
                            alt={notif.product.title}
                            className="w-full h-full object-contain p-1"
                          />
                        </div>
                      )}

                      {/* Dismiss */}
                      <button
                        onClick={() => dismissNotification(notif.id)}
                        className="absolute top-2 right-2 p-1 rounded-full opacity-0 group-hover:opacity-100 hover:bg-gray-200 text-gray-400 transition-all"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}