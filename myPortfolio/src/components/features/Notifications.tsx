import { motion, AnimatePresence } from "framer-motion";
import { Bell, X, Trash2, Check } from "lucide-react";
import { useUI } from "../../contexts/UIContext";
import { useToast } from "../../contexts/ToastContext";
import { useState, useEffect } from "react";
import { notifications } from "../../data/notifications";
import type { Notification } from "../../data/notifications";
import { cn } from "../../utils/cn";

export function NotificationsPanel() {
  const { isNotificationsOpen, closeNotifications } = useUI();
  const { addToast } = useToast();
  const [notifs, setNotifs] = useState<Notification[]>(notifications);

  useEffect(() => {
    if (isNotificationsOpen) {
      setNotifs((prev) =>
        prev.map((n) => ({ ...n, read: true }))
      );
    }
  }, [isNotificationsOpen]);

  const unreadCount = notifs.filter((n) => !n.read).length;

  const handleMarkAllRead = () => {
    setNotifs((prev) => prev.map((n) => ({ ...n, read: true })));
    addToast({ message: "All notifications marked as read", type: "success" });
  };

  const handleClearAll = () => {
    setNotifs([]);
    addToast({ message: "All notifications cleared", type: "info" });
  };

  const handleDelete = (id: string) => {
    setNotifs((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <AnimatePresence>
      {isNotificationsOpen && (
        <motion.div
          initial={{ opacity: 0, x: "100%" }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: "100%" }}
          transition={{ type: "tween", duration: 0.3 }}
          className="fixed inset-y-0 right-0 z-[100] w-full max-w-md border-l border-base-border bg-base-surface/95 shadow-2xl backdrop-blur-xl"
        >
          <div className="border-b border-base-border p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell size={20} />
                <h3 className="font-display text-lg font-semibold text-ink">
                  Notifications
                </h3>
                {unreadCount > 0 && (
                  <span className="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-ruby px-1.5 font-mono text-xs font-medium text-white">
                    {unreadCount}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                {unreadCount > 0 && (
                  <button
                    onClick={handleMarkAllRead}
                    className="rounded-md p-1.5 text-ink-muted hover:bg-base-raised hover:text-ink"
                    aria-label="Mark all as read"
                  >
                    <Check size={16} />
                  </button>
                )}
                <button
                  onClick={closeNotifications}
                  className="rounded-md p-1.5 text-ink-muted hover:bg-base-raised hover:text-ink"
                  aria-label="Close"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
          </div>

          <div className="max-h-[calc(100vh-120px)] overflow-y-auto">
            {notifs.length === 0 ? (
              <div className="p-8 text-center text-ink-muted">
                <Bell size={40} className="mx-auto mb-3 opacity-20" />
                <p className="text-sm">No notifications</p>
                <p className="mt-1 text-xs">
                  You're all caught up!
                </p>
              </div>
            ) : (
              <div className="p-2">
                {notifs.map((notif) => (
                  <motion.div
                    key={notif.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className={cn(
                      "mb-2 rounded-xl border p-4 transition-all duration-200",
                      notif.read
                        ? "border-base-border bg-base-raised/30"
                        : "border-signal-indigo/30 bg-signal-indigo/5"
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-base-border">
                        <notif.icon size={14} className="text-signal-indigo" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-display text-sm font-semibold text-ink">
                          {notif.title}
                        </h4>
                        <p className="mt-1 text-sm text-ink-muted">
                          {notif.description}
                        </p>
                        <div className="mt-2 flex items-center gap-4">
                          <span className="font-mono text-xs text-ink-faint">
                            {notif.time}
                          </span>
                          {notif.action && notif.href && (
                            <a
                              href={notif.href}
                              onClick={closeNotifications}
                              className="font-mono text-xs text-signal-amber transition-colors hover:text-signal-indigo"
                            >
                              {notif.action}
                            </a>
                          )}
                        </div>
                      </div>

                      <div className="flex items-start gap-1">
                        {!notif.read && (
                          <span className="h-2 w-2 shrink-0 rounded-full bg-signal-indigo" />
                        )}
                        <button
                          onClick={() => handleDelete(notif.id)}
                          className="rounded p-1 text-ink-faint opacity-0 transition-opacity duration-200 hover:text-ruby group-hover:opacity-100"
                          aria-label="Delete notification"
                        >
                          <X size={12} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>

          {notifs.length > 0 && (
            <div className="border-t border-base-border p-3">
              <button
                onClick={handleClearAll}
                className="flex w-full items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm text-ink-muted transition-colors hover:bg-base-raised hover:text-ink"
              >
                <Trash2 size={14} />
                Clear all
              </button>
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function NotificationButton() {
  const { toggleNotifications } = useUI();
  const [count] = useState(3); // Static unread count for demo

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
      onClick={toggleNotifications}
      className="relative rounded-lg border border-base-border bg-base-raised/60 p-2.5 text-ink-muted transition-all duration-200 hover:border-signal-amber/50 hover:text-signal-amber"
      aria-label="Notifications"
    >
      <Bell size={18} />
      {count > 0 && (
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-ruby text-[9px] font-bold text-white"
        >
          {count}
        </motion.span>
      )}
    </motion.button>
  );
}
